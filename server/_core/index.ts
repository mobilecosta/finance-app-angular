import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import financeRouter from "../routes/finance";
import authRouter from "../routes/auth";
import "express-async-errors";

const app = express();

// Configure body parser
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

registerStorageProxy(app);
registerOAuthRoutes(app);

// Auth routes
app.use("/api", authRouter);

// Finance REST API with context middleware
app.use("/api", async (req, res, next) => {
  const ctx = await createContext({
    req,
    res,
    info: { path: "", type: "unknown" },
  } as any);
  (req as any).ctx = ctx;
  next();
});
app.use("/api", financeRouter);

// tRPC API
app.use(
  "/api/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);

// In Vercel, static files are handled by vercel.json routes, 
// but we keep this for local development and other environments
if (process.env.NODE_ENV === "development") {
  // We'll handle this inside startServer for local dev
} else if (process.env.VERCEL !== "1") {
  serveStatic(app);
}

async function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const server = createServer(app);
  
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

// Only start the server if not running on Vercel
if (process.env.VERCEL !== "1" && process.env.NODE_ENV !== "test") {
  startServer().catch(console.error);
}

export default app;
