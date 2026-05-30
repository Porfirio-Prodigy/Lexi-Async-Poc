import request from "supertest";
import app from "../src/app";

describe("POST /webhook", () => {
  it("deve aceitar requisição", async () => {
    const res = await request(app)
      .post("/webhook")
      .send({
        userId: "1",
        messageId: "abc",
        content: "Oi",
      });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("accepted");
  });
});