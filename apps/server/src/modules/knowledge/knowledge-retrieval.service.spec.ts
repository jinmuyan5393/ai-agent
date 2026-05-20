import { describe, expect, it } from "vitest";

import {
  KnowledgeRetrievalService,
  type RankedKnowledgeHit,
} from "./knowledge-retrieval.service";

describe("KnowledgeRetrievalService", () => {
  it("ranks hits by kind priority before score", () => {
    const service = new KnowledgeRetrievalService();
    const hits: RankedKnowledgeHit[] = [
      { id: "material-1", kind: "material", score: 0.99 },
      { id: "script-1", kind: "script", score: 0.98 },
      { id: "case-1", kind: "case", score: 0.5 },
      { id: "rule-1", kind: "rule", score: 0.2 },
      { id: "rule-2", kind: "rule", score: 0.1 },
      { id: "case-2", kind: "case", score: 0.9 },
    ];

    expect(service.rankHits(hits)).toEqual([
      { id: "rule-1", kind: "rule", score: 0.2 },
      { id: "rule-2", kind: "rule", score: 0.1 },
      { id: "case-2", kind: "case", score: 0.9 },
      { id: "case-1", kind: "case", score: 0.5 },
      { id: "script-1", kind: "script", score: 0.98 },
      { id: "material-1", kind: "material", score: 0.99 },
    ]);
  });
});
