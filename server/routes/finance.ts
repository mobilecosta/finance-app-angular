import { Router, Request, Response } from "express";
import * as accountsService from "../services/accounts.service";
import * as categoriesService from "../services/categories.service";
import * as transactionsService from "../services/transactions.service";
import type { TrpcContext } from "../_core/context";

interface AuthRequest extends Request {
  ctx?: TrpcContext;
}

const router = Router();

// Middleware to check authentication
const requireAuth = (req: AuthRequest, res: Response, next: Function) => {
  if (!req.ctx?.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};

// ============ ACCOUNTS ENDPOINTS ============

// GET /api/accounts - List all accounts for current user
router.get("/accounts", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const result = await accountsService.getUserAccounts(userId);
    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/accounts - Create new account
router.post("/accounts", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { name, type, balance, currency, color, icon } = req.body;

    if (!name || !type) {
      return res.status(400).json({ error: "Name and type are required" });
    }

    const result = await accountsService.createAccount({
      userId,
      name,
      type,
      balance,
      currency,
      color,
      icon,
    });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.status(201).json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/accounts/:id - Update account
router.put("/accounts/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { id } = req.params;
    const { name, balance, color, icon } = req.body;

    const result = await accountsService.updateAccount(id, userId, {
      name,
      balance,
      color,
      icon,
    });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/accounts/:id - Delete account
router.delete("/accounts/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { id } = req.params;

    const result = await accountsService.deleteAccount(id, userId);

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============ CATEGORIES ENDPOINTS ============

// GET /api/categories - List all categories for current user
router.get("/categories", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const result = await categoriesService.getUserCategories(userId);
    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/categories - Create new category
router.post("/categories", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { name, type, color, icon } = req.body;

    if (!name || !type) {
      return res.status(400).json({ error: "Name and type are required" });
    }

    const result = await categoriesService.createCategory({
      userId,
      name,
      type,
      color,
      icon,
    });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.status(201).json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/categories/:id - Update category
router.put("/categories/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { id } = req.params;
    const { name, color, icon } = req.body;

    const result = await categoriesService.updateCategory(id, userId, {
      name,
      color,
      icon,
    });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/categories/:id - Delete category
router.delete("/categories/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { id } = req.params;

    const result = await categoriesService.deleteCategory(id, userId);

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============ TRANSACTIONS ENDPOINTS ============

// GET /api/transactions - List transactions with optional filters
router.get("/transactions", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { startDate, endDate, categoryId, accountId, type, status } = req.query;

    const result = await transactionsService.getUserTransactions(userId, {
      startDate: startDate as string,
      endDate: endDate as string,
      categoryId: categoryId as string,
      accountId: accountId as string,
      type: type as "income" | "expense",
      status: status as string,
    });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/transactions - Create new transaction
router.post("/transactions", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { accountId, categoryId, type, amount, description, date, status, paymentMethod } =
      req.body;

    if (!accountId || !categoryId || !type || !amount || !date) {
      return res
        .status(400)
        .json({ error: "accountId, categoryId, type, amount, and date are required" });
    }

    const result = await transactionsService.createTransaction({
      userId,
      accountId: accountId.toString(),
      categoryId: categoryId.toString(),
      type,
      amount: amount.toString(),
      description,
      date,
      status,
      paymentMethod,
    });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.status(201).json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/transactions/:id - Update transaction
router.put("/transactions/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { id } = req.params;
    const { amount, description, status, date } = req.body;

    const result = await transactionsService.updateTransaction(id, userId, {
      amount: amount?.toString(),
      description,
      status,
      date,
    });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/transactions/:id - Delete transaction
router.delete("/transactions/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { id } = req.params;

    const result = await transactionsService.deleteTransaction(id, userId);

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============ DASHBOARD ENDPOINTS ============

// GET /api/dashboard/metrics - Get dashboard metrics for period
router.get("/dashboard/metrics", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ error: "startDate and endDate are required" });
    }

    const result = await transactionsService.getTransactionsSummary(
      userId,
      startDate as string,
      endDate as string
    );

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/dashboard/monthly - Get monthly cash flow data
router.get("/dashboard/monthly", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ error: "startDate and endDate are required" });
    }

    const result = await transactionsService.getMonthlyData(
      userId,
      startDate as string,
      endDate as string
    );

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/dashboard/by-category - Get transactions grouped by category
router.get("/dashboard/by-category", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.ctx?.user?.id?.toString();
    if (!userId) {
      return res.status(401).json({ error: "User ID not found" });
    }

    const { startDate, endDate, type } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ error: "startDate and endDate are required" });
    }

    const result = await transactionsService.getTransactionsByCategory(
      userId,
      startDate as string,
      endDate as string,
      type as "income" | "expense"
    );

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
