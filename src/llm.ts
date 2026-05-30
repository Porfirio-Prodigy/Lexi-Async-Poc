export async function callLLM(input: string): Promise<string> {
  const delay = Math.random() * 4000;

  await new Promise((r) => setTimeout(r, delay));

  if (Math.random() < 0.2) {
    throw new Error("LLM timeout");
  }

  return `Resposta para: ${input}`;
}