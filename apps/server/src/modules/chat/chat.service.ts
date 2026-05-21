import { Inject, Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";

import type { ChatRequest } from "@agent/contracts/chat";
import type { InputPart } from "@agent/contracts/chat";

import { ConversationService } from "../conversations/conversation.service";
import { HandoffService } from "../handoff/handoff.service";
import { OrchestratorService, type OrchestratorResult } from "../orchestrator/orchestrator.service";

@Injectable()
export class ChatService {
  constructor(
    @Inject(OrchestratorService)
    private readonly orchestratorService: OrchestratorService,
    @Inject(ConversationService)
    private readonly conversationService: ConversationService,
    @Inject(HandoffService)
    private readonly handoffService: HandoffService,
  ) {}

  handleMessage(input: ChatRequest): OrchestratorResult {
    return this.processMessage(input.actor, input);
  }

  handleSupportMessage(input: ChatRequest): OrchestratorResult {
    return this.processMessage("support", input);
  }

  private processMessage(
    actor: "user" | "support",
    input: ChatRequest,
  ): OrchestratorResult {
    const conversationId = input.conversationId ?? randomUUID();

    this.conversationService.appendMessage({
      conversationId,
      actor,
      body: serializeParts(input.parts),
    });

    const result = this.orchestratorService.orchestrate({
      actor,
      conversationId,
      parts: input.parts,
    });

    if (result.mode === "handoff") {
      this.handoffService.createRecord({
        conversationId,
        scenario: result.handoff.scenario,
        reasonCodes: result.handoff.reasonCodes,
        summary: result.handoff.summary,
        evidence: result.handoff.evidence,
      });
    }

    return result;
  }
}

function serializeParts(parts: InputPart[]): string {
  return parts
    .map((part) => {
      if (part.type === "text") {
        return part.text;
      }

      return part.fileUrl;
    })
    .join("\n");
}
