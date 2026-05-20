import { isScenario, type Scenario } from "@agent/domain";

export const KNOWLEDGE_KIND_PRIORITY = [
  "rule",
  "case",
  "script",
  "material",
] as const;

export type KnowledgeDocumentKind = (typeof KNOWLEDGE_KIND_PRIORITY)[number];

export interface RankedKnowledgeHit {
  id: string;
  kind: KnowledgeDocumentKind;
  score: number;
}

export interface IngestKnowledgeDocumentInput {
  title: string;
  kind: KnowledgeDocumentKind;
  content: string;
  scenario?: Scenario;
  metadata?: Record<string, unknown>;
}

const knowledgeKindSet = new Set<KnowledgeDocumentKind>(KNOWLEDGE_KIND_PRIORITY);

export function isKnowledgeDocumentKind(
  value: unknown,
): value is KnowledgeDocumentKind {
  return typeof value === "string" && knowledgeKindSet.has(value as KnowledgeDocumentKind);
}

export function parseIngestKnowledgeDocumentInput(
  value: unknown,
): IngestKnowledgeDocumentInput {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Request body must be an object.");
  }

  const input = value as Record<string, unknown>;

  if (typeof input.title !== "string" || input.title.trim().length === 0) {
    throw new Error("title must be a non-empty string.");
  }

  if (!isKnowledgeDocumentKind(input.kind)) {
    throw new Error("kind must be one of: rule, case, script, material.");
  }

  if (typeof input.content !== "string" || input.content.trim().length === 0) {
    throw new Error("content must be a non-empty string.");
  }

  if (input.scenario !== undefined && !isScenario(String(input.scenario))) {
    throw new Error("scenario must be one of: presale, after_sales, dispute.");
  }

  if (
    input.metadata !== undefined &&
    (typeof input.metadata !== "object" ||
      input.metadata === null ||
      Array.isArray(input.metadata))
  ) {
    throw new Error("metadata must be an object when provided.");
  }

  return {
    title: input.title.trim(),
    kind: input.kind,
    content: input.content,
    scenario: input.scenario as Scenario | undefined,
    metadata: input.metadata as Record<string, unknown> | undefined,
  };
}
