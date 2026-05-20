import { BadRequestException, Body, Controller, Post } from "@nestjs/common";

import { KnowledgeIngestionService } from "./knowledge-ingestion.service";
import { parseIngestKnowledgeDocumentInput } from "./knowledge.types";

@Controller("knowledge/documents")
export class KnowledgeController {
  constructor(
    private readonly knowledgeIngestionService: KnowledgeIngestionService,
  ) {}

  @Post()
  ingest(@Body() input: unknown) {
    try {
      return this.knowledgeIngestionService.ingest(
        parseIngestKnowledgeDocumentInput(input),
      );
    } catch (error) {
      throw new BadRequestException(
        error instanceof Error ? error.message : "Invalid knowledge document payload.",
      );
    }
  }
}
