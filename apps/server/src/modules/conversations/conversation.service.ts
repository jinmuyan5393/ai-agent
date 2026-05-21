import { Inject, Injectable } from "@nestjs/common";

import { ConversationRepository, type ConversationMessageRecord } from "./conversation.repository";

@Injectable()
export class ConversationService {
  constructor(
    @Inject(ConversationRepository)
    private readonly conversationRepository: ConversationRepository,
  ) {}

  appendMessage(input: {
    conversationId: string;
    actor: "user" | "support";
    body: string;
  }): ConversationMessageRecord {
    return this.conversationRepository.appendMessage(input);
  }
}
