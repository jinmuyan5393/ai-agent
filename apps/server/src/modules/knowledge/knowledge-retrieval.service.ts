import { Injectable } from "@nestjs/common";

import {
  KNOWLEDGE_KIND_PRIORITY,
  type KnowledgeDocumentKind,
  type RankedKnowledgeHit,
} from "./knowledge.types";

export { KNOWLEDGE_KIND_PRIORITY } from "./knowledge.types";
export type { KnowledgeDocumentKind, RankedKnowledgeHit } from "./knowledge.types";

const knowledgeKindPriorityOrder = new Map<KnowledgeDocumentKind, number>(
  KNOWLEDGE_KIND_PRIORITY.map((kind, index) => [kind, index]),
);

@Injectable()
export class KnowledgeRetrievalService {
  rankHits(hits: RankedKnowledgeHit[]): RankedKnowledgeHit[] {
    return [...hits].sort((left, right) => {
      const priorityDifference =
        knowledgeKindPriorityOrder.get(left.kind)! -
        knowledgeKindPriorityOrder.get(right.kind)!;

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return right.score - left.score;
    });
  }
}
