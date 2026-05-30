import { dequeueMessage } from "./queue";
import { callLLM } from "./llm";

async function processQueue() {
  while (true) {
    const message = dequeueMessage();

    if (!message) {
      await sleep(500);
      continue;
    }

    try {
      console.log("[WORKER] processando:", message.messageId);

      const response = await callLLM(message.content);

      console.log("[RESPONSE] enviada:", {
        userId: message.userId,
        messageId: message.messageId,
        response,
      });

    } catch (error) {
      console.error("[ERROR] falha no LLM:", {
        messageId: message.messageId,
      });
    }
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

processQueue();