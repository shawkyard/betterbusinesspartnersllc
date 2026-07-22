import { NOT_ADMIN_ERR_MSG, UNAUTHED_ERR_MSG } from '@shared/const';
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { TrpcContext } from "./context";

const t = initTRPC.context<TrpcContext>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

const requireUser = t.middleware(async opts => {
  const { ctx, next } = opts;

  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const protectedProcedure = t.procedure.use(requireUser);

/**
 * The set of team openIds permitted to EDIT master pricing. Scott is the owner.
 * Everyone else (admins) can read pricing but not change it.
 */
export const PRICING_OWNER_OPEN_IDS = ["team:scott"];

/** Returns true if the user is allowed to edit master pricing. */
export function canEditPricing(user: { openId?: string | null } | null | undefined): boolean {
  if (!user?.openId) return false;
  return PRICING_OWNER_OPEN_IDS.includes(user.openId);
}

/**
 * ownerProcedure — only the pricing owner (Scott) may run these.
 * Used for all master-pricing WRITE operations.
 */
export const ownerProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;

    if (!ctx.user) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
    }
    if (!canEditPricing(ctx.user)) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Only the pricing owner (Scott) can change pricing. (10003)",
      });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  }),
);

export const adminProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;

    if (!ctx.user || ctx.user.role !== 'admin') {
      throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  }),
);
