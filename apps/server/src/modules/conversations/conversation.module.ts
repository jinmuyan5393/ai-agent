import { Module } from "@nestjs/common";

import { DatabaseModule } from "../../database/database.module";
import { ConversationRepository } from "./conversation.repository";
import { ConversationService } from "./conversation.service";

@Module({
  imports: [DatabaseModule],
  providers: [ConversationRepository, ConversationService],
  exports: [ConversationService],
})
export class ConversationModule {}
