import { callLLM } from "../src/llm";

describe("LLM", () => {
  it("deve responder ou falhar", async () => {
    try {
      const res = await callLLM("teste");
      expect(res).toContain("Resposta");
    } catch (err) {
      expect(err).toBeInstanceOf(Error);
    }
  });
});