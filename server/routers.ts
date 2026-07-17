import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Accounts router
  accounts: router({
    list: protectedProcedure.query(({ ctx }) => db.getUserAccounts(ctx.user.id)),
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        type: z.enum(["checking", "savings", "wallet", "credit_card", "other"]),
        balance: z.string().optional(),
        currency: z.string().default("BRL"),
        color: z.string().default("#3b82f6"),
        icon: z.string().default("wallet"),
      }))
      .mutation(({ ctx, input }) => db.createAccount({
        userId: ctx.user.id,
        ...input,
      })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        balance: z.string().optional(),
        color: z.string().optional(),
        icon: z.string().optional(),
      }))
      .mutation(({ input }) => db.updateAccount(input.id, input)),
  }),

  // Categories router
  categories: router({
    list: protectedProcedure.query(({ ctx }) => db.getUserCategories(ctx.user.id)),
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        type: z.enum(["income", "expense"]),
        color: z.string().default("#3b82f6"),
        icon: z.string().default("tag"),
      }))
      .mutation(({ ctx, input }) => db.createCategory({
        userId: ctx.user.id,
        ...input,
      })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        color: z.string().optional(),
        icon: z.string().optional(),
      }))
      .mutation(({ input }) => db.updateCategory(input.id, input)),
  }),

  // Transactions router
  transactions: router({
    list: protectedProcedure
      .input(z.object({
        startDate: z.date().optional(),
        endDate: z.date().optional(),
        categoryId: z.number().optional(),
        accountId: z.number().optional(),
        type: z.enum(["income", "expense"]).optional(),
      }).optional())
      .query(({ ctx, input }) => db.getUserTransactions(ctx.user.id, input)),
    create: protectedProcedure
      .input(z.object({
        accountId: z.number(),
        categoryId: z.number(),
        type: z.enum(["income", "expense"]),
        amount: z.string(),
        description: z.string().optional(),
        date: z.date(),
        status: z.enum(["pending", "completed", "cancelled"]).default("completed"),
        paymentMethod: z.enum(["cash", "debit_card", "credit_card", "pix", "transfer", "other"]).default("cash"),
      }))
      .mutation(({ ctx, input }) => db.createTransaction({
        userId: ctx.user.id,
        ...input,
      })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        amount: z.string().optional(),
        description: z.string().optional(),
        status: z.enum(["pending", "completed", "cancelled"]).optional(),
      }))
      .mutation(({ input }) => db.updateTransaction(input.id, input)),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => db.deleteTransaction(input.id)),
  }),

  // Dashboard router
  dashboard: router({
    metrics: protectedProcedure
      .input(z.object({
        startDate: z.date(),
        endDate: z.date(),
      }))
      .query(({ ctx, input }) => db.getDashboardMetrics(ctx.user.id, input.startDate, input.endDate)),
  }),
});

export type AppRouter = typeof appRouter;
