import { Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";

import type { Scenario } from "@agent/domain";

export interface HandoffRecord {
  id: string;
  conversationId: string;
  scenario: Scenario;
  reasonCodes: string[];
  summary: string;
  evidence: string[];
}

@Injectable()
export class HandoffService {
  /**
   * MVP storage note:
   * handoff summaries stay in process memory for local verification only.
   * The next production step is moving these records into MySQL.
   */
  private readonly items: HandoffRecord[] = [];

  createRecord(input: Omit<HandoffRecord, "id">): HandoffRecord {
    const record: HandoffRecord = {
      id: randomUUID(),
      ...input,
    };

    this.items.push(record);

    return record;
  }

  list(): HandoffRecord[] {
    return [...this.items];
  }
}
