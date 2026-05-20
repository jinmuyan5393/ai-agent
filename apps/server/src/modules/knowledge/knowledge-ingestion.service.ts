import { Injectable } from "@nestjs/common";

import {
  isKnowledgeDocumentKind,
  KNOWLEDGE_KIND_PRIORITY,
  type IngestKnowledgeDocumentInput,
  type KnowledgeDocumentKind,
} from "./knowledge.types";

export interface IngestedKnowledgeChunk {
  title: string;
  kind: KnowledgeDocumentKind;
  category: KnowledgeDocumentKind;
  content: string;
  scenario?: IngestKnowledgeDocumentInput["scenario"];
  metadata?: Record<string, unknown>;
}

const knowledgeKinds = new Set<KnowledgeDocumentKind>(KNOWLEDGE_KIND_PRIORITY);

@Injectable()
export class KnowledgeIngestionService {
  ingest(input: IngestKnowledgeDocumentInput): IngestedKnowledgeChunk[] {
    if (!knowledgeKinds.has(input.kind) || !isKnowledgeDocumentKind(input.kind)) {
      throw new Error(`Unsupported knowledge kind: ${input.kind}`);
    }

    const paragraphs = input.content
      .split(/\r?\n\s*\r?\n/g)
      .map((paragraph) => paragraph.trim())
      .filter((paragraph) => paragraph.length > 0);

    return paragraphs.map((paragraph, index) => ({
      title: input.title,
      kind: input.kind,
      category: input.kind,
      content: paragraph,
      scenario: input.scenario,
      metadata: {
        ...(input.metadata ?? {}),
        chunkCount: paragraphs.length,
        chunkIndex: index,
      },
    }));
  }
}
