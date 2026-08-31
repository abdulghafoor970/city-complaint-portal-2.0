import { Router } from "express";

export const aiRouter = Router();

aiRouter.post("/analyze", (_req, res) => {
  res.json({ message: "AI analysis endpoint" });
});

aiRouter.post("/categorize", (_req, res) => {
  res.json({ message: "AI categorization endpoint" });
});
