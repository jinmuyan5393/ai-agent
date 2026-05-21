import "reflect-metadata";

import type { INestApplication } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { SupportModule } from "../src/modules/support/support.module";

describe("POST /support/messages", () => {
  let app: INestApplication;
  let baseUrl: string;

  beforeAll(async () => {
    app = await NestFactory.create(SupportModule, {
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

  it("returns operator notes for support-side dispute review", async () => {
    const response = await fetch(`${baseUrl}/support/messages`, {
      body: JSON.stringify({
        actor: "support",
        parts: [
          {
            type: "text",
            text: "The customer wants a refund after a ban. What should I do next?",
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
    expect(payload.operatorNotes).toContain("policy");
    expect(payload.handoff.reasonCodes).toContain("refund");
  });
});
