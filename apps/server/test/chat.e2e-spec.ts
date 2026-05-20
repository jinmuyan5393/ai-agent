import "reflect-metadata";

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { NestFactory } from "@nestjs/core";
import type { INestApplication } from "@nestjs/common";

import { ChatModule } from "../src/modules/chat/chat.module";

describe("POST /chat/messages", () => {
  let app: INestApplication;
  let baseUrl: string;

  beforeAll(async () => {
    app = await NestFactory.create(ChatModule, {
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

  it("returns a handoff for a refund dispute with screenshot evidence", async () => {
    const response = await fetch(`${baseUrl}/chat/messages`, {
      body: JSON.stringify({
        actor: "user",
        parts: [
          {
            type: "text",
            text: "The rented account was banned immediately after payment. Please refund me.",
          },
          {
            type: "image",
            fileUrl: "https://cdn.example.com/evidence/ban-screenshot.png",
            mimeType: "image/png",
          },
        ],
      }),
      headers: {
        "content-type": "application/json",
      },
      method: "POST",
    });

    if (response.status !== 200) {
      const errorBody = await response.text();
      throw new Error(
        `expected 200 response but received ${response.status}: ${errorBody}`,
      );
    }

    const payload = await response.json();

    expect(payload.mode).toBe("handoff");
    expect(payload.handoff.reasonCodes).toContain("refund");
    expect(payload.handoff.scenario).toBe("dispute");
  });

  it("returns a normal answer for a low-risk presale question", async () => {
    const response = await fetch(`${baseUrl}/chat/messages`, {
      body: JSON.stringify({
        actor: "user",
        conversationId: "conv-123",
        parts: [
          {
            type: "text",
            text: "How do I rent a game account on this platform?",
          },
        ],
      }),
      headers: {
        "content-type": "application/json",
      },
      method: "POST",
    });

    if (response.status !== 200) {
      const errorBody = await response.text();
      throw new Error(
        `expected 200 response but received ${response.status}: ${errorBody}`,
      );
    }

    const payload = await response.json();

    expect(payload.mode).toBe("answer");
    expect(payload.answer).toContain("knowledge context");
  });

  it("rejects invalid chat payloads", async () => {
    const response = await fetch(`${baseUrl}/chat/messages`, {
      body: JSON.stringify({
        parts: [],
      }),
      headers: {
        "content-type": "application/json",
      },
      method: "POST",
    });

    expect(response.status).toBe(400);
  });
});
