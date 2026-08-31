import { Router } from "express";

export const complaintsRouter = Router();

complaintsRouter.get("/", (_req, res) => {
  res.json({ complaints: [] });
});

complaintsRouter.post("/", (_req, res) => {
  res.json({ message: "Complaint created" });
});

complaintsRouter.get("/:id", (_req, res) => {
  res.json({ message: "Complaint detail" });
});

complaintsRouter.put("/:id", (_req, res) => {
  res.json({ message: "Complaint updated" });
});

complaintsRouter.delete("/:id", (_req, res) => {
  res.json({ message: "Complaint deleted" });
});
