import { describe, expect, it } from "vitest";

import { MultimodalService } from "../multimodal/multimodal.service";
import { RiskService } from "../risk/risk.service";
import { OrchestratorService } from "./orchestrator.service";

describe("OrchestratorService", () => {
  it("supports normalized input with knowledge hits for refund disputes", () => {
    const service = new OrchestratorService(
      new MultimodalService(),
      new RiskService(),
    );

    const result = service.orchestrate({
      actor: "support",
      normalizedText:
        "The customer says the rental account was banned immediately and wants a refund.",
      evidence: ["image:image/png:https://cdn.example.com/evidence/ban.png"],
      knowledgeHits: [
        {
          id: "rule-1",
          type: "rule",
          content: "Refund disputes require manual confirmation.",
        },
      ],
    });

    expect(result.mode).toBe("handoff");

    if (result.mode !== "handoff") {
      throw new Error("expected handoff result");
    }

    expect(result.handoff.scenario).toBe("dispute");
    expect(result.handoff.reasonCodes).toContain("refund");
    expect(result.handoff.evidence).toContain(
      "image:image/png:https://cdn.example.com/evidence/ban.png",
    );
  });

  it("hands off a dispute screenshot flow with a refund-related reason code", () => {
    const service = new OrchestratorService(
      new MultimodalService(),
      new RiskService(),
    );

    const result = service.orchestrate([
      {
        type: "text",
        text: "I paid for this rental, the account was banned right away, and I want a refund.",
      },
      {
        type: "image",
        fileUrl: "https://cdn.example.com/evidence/ban-screenshot.png",
        mimeType: "image/png",
      },
    ]);

    expect(result.mode).toBe("handoff");

    if (result.mode !== "handoff") {
      throw new Error("expected handoff result");
    }

    expect(result.handoff.scenario).toBe("dispute");
    expect(result.handoff.reasonCodes).toContain("refund");
    expect(result.handoff.summary).toContain("refund");
    expect(result.handoff.evidence).toContain(
      "image:image/png:https://cdn.example.com/evidence/ban-screenshot.png",
    );
  });
});
