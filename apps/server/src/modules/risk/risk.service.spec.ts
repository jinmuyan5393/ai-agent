import { describe, expect, it } from "vitest";

import { RiskService } from "./risk.service";

describe("RiskService", () => {
  it("forces human handoff for dispute refund requests", () => {
    const service = new RiskService();

    expect(
      service.classify({
        scenario: "dispute",
        message: "I want a refund because this rental broke after payment.",
      }),
    ).toEqual({
      handoffRequired: true,
      matchedKeywords: ["refund"],
      scenario: "dispute",
    });
  });

  it("forces human handoff for presale refund requests", () => {
    const service = new RiskService();

    expect(
      service.classify({
        scenario: "presale",
        message: "I need a refund before moving forward.",
      }),
    ).toEqual({
      handoffRequired: true,
      matchedKeywords: ["refund"],
      scenario: "presale",
    });
  });

  it("does not match unrelated substrings like bank as a ban signal", () => {
    const service = new RiskService();

    expect(
      service.classify({
        scenario: "presale",
        message: "My bank card is fine, I just have a normal question.",
      }),
    ).toEqual({
      handoffRequired: false,
      matchedKeywords: [],
      scenario: "presale",
    });
  });
});
