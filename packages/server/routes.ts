import express, { Router } from "express";
import type { Request, Response } from "express";
import { chatController } from "./controllers/chat.controller";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send({ messages: "Server setup is ready" });
});

// let lastResponseId: string | null;
// conv1 -> 100
// conv2 -> 200

router.post("/api/chat", chatController.sendMessage);

export default router;
