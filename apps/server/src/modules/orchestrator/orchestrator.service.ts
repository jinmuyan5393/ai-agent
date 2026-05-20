import { Inject, Injectable } from "@nestjs/common";

import type { InputPart } from "@agent/contracts/chat";
import type { Scenario } from "@agent/domain";

import { MultimodalService } from "../multimodal/multimodal.service";
import { RiskService } from "../risk/risk.service";

export interface KnowledgeHit {
  id: string;
  type: string;
  content: string;
}

export interface NormalizedOrchestratorInput {
  actor: "user" | "support";
  conversationId?: string;
  normalizedText: string;
  evidence: string[];
  knowledgeHits?: KnowledgeHit[];
}

export interface RawOrchestratorInput {
  actor?: "user" | "support";
  conversationId?: string;
  parts: InputPart[];
  knowledgeHits?: KnowledgeHit[];
}

export interface HandoffResult {
  mode: "handoff";
  handoff: {
    scenario: Scenario;
    reasonCodes: string[];
    summary: string;
    evidence: string[];
  };
}

export interface AnswerResult {
  mode: "answer";
  answer: string;
}

export type OrchestratorResult = HandoffResult | AnswerResult;

@Injectable()
export class OrchestratorService {
  constructor(
    @Inject(MultimodalService)
    private readonly multimodalService: MultimodalService,
    @Inject(RiskService)
    private readonly riskService: RiskService,
  ) {}

  orchestrate(
    input:
      | InputPart[]
      | RawOrchestratorInput
      | NormalizedOrchestratorInput,
  ): OrchestratorResult {
    const normalizedInput = this.normalizeInput(input);
    const scenario = this.detectScenario(normalizedInput.normalizedText);
    const risk = this.riskService.classify({
      scenario,
      message: normalizedInput.normalizedText,
      knowledgeHitTypes: normalizedInput.knowledgeHits?.map((hit) => hit.type),
    });

    if (risk.handoffRequired) {
      return {
        mode: "handoff",
        handoff: {
          scenario,
          reasonCodes: risk.matchedKeywords,
          summary: normalizedInput.normalizedText,
          evidence: normalizedInput.evidence,
        },
      };
    }

    return {
      mode: "answer",
      answer: "Answer generated from the current knowledge context.",
    };
  }

  private normalizeInput(
    input:
      | InputPart[]
      | RawOrchestratorInput
      | NormalizedOrchestratorInput,
  ): NormalizedOrchestratorInput {
    if (Array.isArray(input)) {
      const normalized = this.multimodalService.normalizeParts(input);

      return {
        actor: "user",
        normalizedText: normalized.normalizedText,
        evidence: normalized.evidence,
      };
    }

    if ("parts" in input) {
      const normalized = this.multimodalService.normalizeParts(input.parts);

      return {
        actor: input.actor ?? "user",
        conversationId: input.conversationId,
        normalizedText: normalized.normalizedText,
        evidence: normalized.evidence,
        knowledgeHits: input.knowledgeHits,
      };
    }

    return input;
  }

  private detectScenario(normalizedText: string): Scenario {
    const text = normalizedText.toLowerCase();

    if (
      text.includes("refund") ||
      text.includes("compensation") ||
      text.includes("赔付") ||
      text.includes("退款")
    ) {
      return "dispute";
    }

    if (
      text.includes("login") ||
      text.includes("logged in") ||
      text.includes("banned") ||
      text.includes("ban") ||
      text.includes("封号") ||
      text.includes("登录")
    ) {
      return "after_sales";
    }

    return "presale";
  }
}
