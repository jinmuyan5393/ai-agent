import { Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";

export interface ConversationMessageRecord {
  id: string;
  conversationId: string;
  actor: "user" | "support";
  body: string;
}

@Injectable()
export class ConversationRepository {
  /**
   * MVP storage note:
   * messages live in process memory until the MySQL-backed repository replaces this stub.
   */
  private readonly messages: ConversationMessageRecord[] = [];

  appendMessage(input: {
    conversationId: string;
    actor: "user" | "support";
    body: string;
  }): ConversationMessageRecord {
    const record: ConversationMessageRecord = {
      id: randomUUID(),
      ...input,
    };

    this.messages.push(record);

    return record;
  }
}
