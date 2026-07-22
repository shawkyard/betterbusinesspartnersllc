/**
 * Team Login — simple username/password login for the internal BBP team.
 *
 * Posts to /api/team/login which sets the standard session cookie, then we
 * redirect into the admin area. This is separate from Manus OAuth and is meant
 * for the small fixed team (Scott, Jeff, Tom, Alma, Brad, Avery).
 */
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Lock } from "lucide-react";

export default function TeamLogin() {
  const [, navigate] = useLocation();
  const { user, loading, refresh } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in → bounce to portal.
  useEffect(() => {
    if (!loading && user) {
      navigate("/portal");
    }
  }, [loading, user, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/team/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Login failed. Check your username and password.");
        setSubmitting(false);
        return;
      }
      // Refresh auth state, then go to portal.
      await refresh();
      navigate("/portal");
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080810] px-6 py-10 text-white">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold">Team Login</h1>
          <p className="mt-2 text-sm text-white/50">
  Better Business Partners LLC — People Portal
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <div className="mb-4">
            <Label htmlFor="username" className="text-white/70">
              Username
            </Label>
            <Input
              id="username"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. scott"
              className="mt-1.5 border-white/15 bg-[#0d0d1a] text-white"
              required
            />
          </div>
          <div className="mb-5">
            <Label htmlFor="password" className="text-white/70">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 border-white/15 bg-[#0d0d1a] text-white"
              required
            />
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-orange-500 hover:bg-orange-600"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in…
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-white/30">
          Forgot your password? Ask Scott to reset it from the admin panel.
        </p>
      </div>
    </div>
  );
}
