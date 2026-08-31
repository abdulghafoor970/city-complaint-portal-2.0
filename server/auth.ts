import { Router } from "express";

export const authRouter = Router();

authRouter.post("/login", (_req, res) => {
  res.json({ message: "Login endpoint" });
});

authRouter.post("/signup", (_req, res) => {
  res.json({ message: "Signup endpoint" });
});

authRouter.post("/logout", (_req, res) => {
  res.json({ message: "Logout endpoint" });
});
