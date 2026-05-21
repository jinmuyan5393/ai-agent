import "reflect-metadata";

import type { INestApplication } from "@nestjs/common";
import { Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { ChatModule } from "../src/modules/chat/chat.module";
import { HandoffModule } from "../src/modules/handoff/handoff.module";

@Module({
  imports: [ChatModule, HandoffModule],
})
class TestAppModule {}

describe("GET /handoffs", () => {
  let app: INestApplication;
  let baseUrl: string;

  beforeAll(async () => {
    app = await NestFactory.create(TestAppModule, {
      logger: false,
    });
    await app.listen(0);

    const address = app.getHttpServer().address();

    if (!address || typeof address === "string") {
      throw new Error("failed to resolve listening address");
    }

    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    await app.close();
  });

  it("persists dispute handoff summaries for listing", async () => {
    const chatResponse = await fetch(`${baseUrl}/chat/messages`, {
      body: JSON.stringify({
        actor: "user",
        parts: [
          {
            type: "text",
            text: "The account was banned immediately and I need a refund.",
          },
        ],
      }),
      headers: {
        "content-type": "application/json",
      },
      method: "POST",
    });

    expect(chatResponse.status).toBe(200);

    const chatPayload = await chatResponse.json();

    expect(chatPayload.handoff.summary).toContain("refund");

    const handoffResponse = await fetch(`${baseUrl}/handoffs`);

    expect(handoffResponse.status).toBe(200);

    const payload = await handoffResponse.json();

    expect(payload.items).toHaveLength(1);
    expect(payload.items[0].summary).toContain("refund");
    expect(payload.items[0].reasonCodes).toContain("refund");
  });
});
