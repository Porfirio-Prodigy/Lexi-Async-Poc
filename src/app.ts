import express from "express";
import { enqueueMessage } from "./queue";

const app = express();
app.use(express.json());

app.post("/webhook", (req, res) => {
  const payload = req.body;

  console.log("[WEBHOOK] recebido:", {
    userId: payload.userId,
    messageId: payload.messageId,
  });

  enqueueMessage(payload);

  return res.status(200).json({ status: "accepted" });
});

export default app;