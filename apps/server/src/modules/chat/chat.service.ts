import { Inject, Injectable } from "@nestjs/common";

import type { ChatRequest } from "@agent/contracts/chat";

import { OrchestratorService, type OrchestratorResult } from "../orchestrator/orchestrator.service";

@Injectable()
export class ChatService {
  constructor(
    @Inject(OrchestratorService)
    private readonly orchestratorService: OrchestratorService,
  ) {}

  handleMessage(input: ChatRequest): OrchestratorResult {
    return this.orchestratorService.orchestrate({
      actor: input.actor,
      conversationId: input.conversationId,
      parts: input.parts,
    });
  }

  handleSupportMessage(input: ChatRequest): OrchestratorResult {
    return this.orchestratorService.orchestrate({
      actor: "support",
      conversationId: input.conversationId,
      parts: input.parts,
    });
  }
}
