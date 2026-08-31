import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { authRouter } from "./server/auth";
import { complaintsRouter } from "./server/complaints";
import { aiRouter } from "./server/ai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Body parser for JSON & base64 image uploads
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ extended: true, limit: "15mb" }));

  // API Routes
  app.use("/api/auth", authRouter);
  app.use("/api/complaints", complaintsRouter);
  app.use("/api/ai", aiRouter);

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "Citizen Complaint Portal Backend",
      timestamp: new Date().toISOString(),
    });
  });

  // Vite middleware for development / SPA static files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(
      `Citizen Complaint Portal Server listening on http://localhost:${PORT}`,
    );
  });
}

startServer().catch((err) => {
  console.error("Server startup error:", err);
  process.exit(1);
});
