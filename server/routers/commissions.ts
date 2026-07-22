import { z } from "zod";
import { eq, and, inArray } from "drizzle-orm";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { salespeople, sales, commissions } from "../../drizzle/schema";
import {
  calculateSetupCommission,
  calculateRecurringCommission,
} from "../commissions";

export const commissionsRouter = router({
  // Create a new salesperson
  createSalesperson: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const result = await db.insert(salespeople).values({
        name: input.name,
        email: input.email,
        phone: input.phone || null,
      });

      return { id: result[0].insertId };
    }),

  // List all active salespeople
  listSalespeople: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];

    return await db.select().from(salespeople).where(eq(salespeople.active, "true"));
  }),

  // Create a new sale with auto-calculated commissions
  createSale: protectedProcedure
    .input(
      z.object({
        salespersonId: z.number(),
        customerName: z.string().min(1),
        setupAmount: z.number().int().min(0),
        monthlyRecurring: z.number().int().min(0),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const saleResult = await db.insert(sales).values({
        salespersonId: input.salespersonId,
        customerName: input.customerName,
        setupAmount: input.setupAmount,
        monthlyRecurring: input.monthlyRecurring,
        startDate: new Date(),
        notes: input.notes || null,
      });

      const saleId = saleResult[0].insertId;

      if (input.setupAmount > 0) {
        const setupComm = calculateSetupCommission(input.setupAmount);
        await db.insert(commissions).values({
          saleId,
          commissionType: "setup",
          grossAmount: input.setupAmount,
          supportCost: 0,
          salesCommission: setupComm.salesCommission,
          bbpCommission: setupComm.bbpCommission,
        });
      }

      if (input.monthlyRecurring > 0) {
        const recurringComm = calculateRecurringCommission(input.monthlyRecurring);
        await db.insert(commissions).values({
          saleId,
          commissionType: "recurring",
          grossAmount: input.monthlyRecurring,
          supportCost: recurringComm.supportCost,
          salesCommission: recurringComm.salesCommission,
          bbpCommission: recurringComm.bbpCommission,
        });
      }

      return { saleId };
    }),

  // List sales with optional filtering
  listSales: publicProcedure
    .input(
      z.object({
        salespersonId: z.number().optional(),
        limit: z.number().int().min(1).max(100).default(50),
        offset: z.number().int().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      if (input.salespersonId) {
        return await db
          .select()
          .from(sales)
          .where(eq(sales.salespersonId, input.salespersonId))
          .limit(input.limit)
          .offset(input.offset);
      }

      return await db.select().from(sales).limit(input.limit).offset(input.offset);
    }),

  // Get a single sale with all its commissions
  getSaleWithCommissions: publicProcedure
    .input(z.object({ saleId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const saleList = await db
        .select()
        .from(sales)
        .where(eq(sales.id, input.saleId))
        .limit(1);

      if (!saleList.length) return null;

      const commList = await db
        .select()
        .from(commissions)
        .where(eq(commissions.saleId, input.saleId));

      return {
        ...saleList[0],
        commissions: commList,
      };
    }),

  // Mark a commission as paid
  markCommissionAsPaid: protectedProcedure
    .input(
      z.object({
        commissionId: z.number(),
        paidDate: z.date().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(commissions)
        .set({
          status: "paid",
          paidDate: input.paidDate || new Date(),
        })
        .where(eq(commissions.id, input.commissionId));

      return { success: true };
    }),

  // Get summary for a specific salesperson
  getSalespersonSummary: publicProcedure
    .input(z.object({ salespersonId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const spList = await db
        .select()
        .from(salespeople)
        .where(eq(salespeople.id, input.salespersonId))
        .limit(1);

      if (!spList.length) return null;

      const saleList = await db
        .select()
        .from(sales)
        .where(eq(sales.salespersonId, input.salespersonId));

      const saleIds = saleList.map((s) => s.id);
      const commList =
        saleIds.length > 0
          ? await db
              .select()
              .from(commissions)
              .where(inArray(commissions.saleId, saleIds))
          : [];

      let totalEarned = 0;
      let totalPending = 0;
      let totalPaid = 0;

      commList.forEach((comm) => {
        totalEarned += comm.salesCommission;
        if (comm.status === "pending") {
          totalPending += comm.salesCommission;
        } else if (comm.status === "paid") {
          totalPaid += comm.salesCommission;
        }
      });

      return {
        salesperson: spList[0],
        totalEarned,
        totalPending,
        totalPaid,
        salesCount: saleList.length,
      };
    }),

  // Get full dashboard data
  getDashboardData: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return null;

    const spList = await db.select().from(salespeople);
    const saleList = await db.select().from(sales);
    const commList = await db.select().from(commissions);

    const summaryBySalesperson = spList.map((sp) => {
      const spSales = saleList.filter((s) => s.salespersonId === sp.id);
      const spComms = commList.filter((c) =>
        spSales.some((s) => s.id === c.saleId)
      );

      let totalEarned = 0;
      let totalPending = 0;
      let totalPaid = 0;

      spComms.forEach((comm) => {
        totalEarned += comm.salesCommission;
        if (comm.status === "pending") {
          totalPending += comm.salesCommission;
        } else if (comm.status === "paid") {
          totalPaid += comm.salesCommission;
        }
      });

      return {
        salesperson: sp,
        salesCount: spSales.length,
        totalEarned,
        totalPending,
        totalPaid,
      };
    });

    const totalMrr = saleList.reduce((sum, s) => sum + s.monthlyRecurring, 0);

    return {
      salespeople: spList,
      sales: saleList,
      commissions: commList,
      summaryBySalesperson,
      totalMrr,
    };
  }),
});
