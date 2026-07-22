import type { Express, Request, Response } from "express";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "./cookies";
import { sdk } from "./sdk";
import * as db from "../db";
import {
  authenticateTeamUser,
  touchTeamUserLogin,
} from "../db/teamUsers";

/** Maps a team username to the canonical platform user openId. */
export function teamOpenId(username: string): string {
  return `team:${username.trim().toLowerCase()}`;
}

/**
 * Registers the team username/password login endpoints.
 *
 * POST /api/team/login   { username, password }
 *   - verifies the credential against the teamUsers table
 *   - upserts a matching `users` row (openId = team:{username}, role = admin)
 *   - mints the standard session JWT and sets the session cookie
 *
 * POST /api/team/logout  → clears the session cookie
 */
export function registerTeamAuth(app: Express) {
  app.post("/api/team/login", async (req: Request, res: Response) => {
    try {
      const username = String(req.body?.username ?? "").trim();
      const password = String(req.body?.password ?? "");

      if (!username || !password) {
        res.status(400).json({ error: "Username and password are required." });
        return;
      }

      const teamUser = await authenticateTeamUser(username, password);
      if (!teamUser) {
        res.status(401).json({ error: "Invalid username or password." });
        return;
      }

      const openId = teamOpenId(teamUser.username);

      // Ensure a matching platform user exists with admin role.
      await db.upsertUser({
        openId,
        name: teamUser.name,
        email: null,
        loginMethod: "team",
        role: teamUser.role,
        lastSignedIn: new Date(),
      });
      await touchTeamUserLogin(teamUser.id);

      const sessionToken = await sdk.createSessionToken(openId, {
        name: teamUser.name,
        expiresInMs: ONE_YEAR_MS,
      });

      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, {
        ...cookieOptions,
        maxAge: ONE_YEAR_MS,
      });

      res.json({
        success: true,
        user: { name: teamUser.name, username: teamUser.username, role: teamUser.role },
      });
    } catch (error) {
      console.error("[TeamAuth] Login failed:", error);
      res.status(500).json({ error: "Login failed. Please try again." });
    }
  });

  app.post("/api/team/logout", (req: Request, res: Response) => {
    const cookieOptions = getSessionCookieOptions(req);
    res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
    res.json({ success: true });
  });
}
