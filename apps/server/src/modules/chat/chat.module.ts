import { Module } from "@nestjs/common";

import { ConversationModule } from "../conversations/conversation.module";
import { HandoffModule } from "../handoff/handoff.module";
import { OrchestratorModule } from "../orchestrator/orchestrator.module";
import { ChatController } from "./chat.controller";
import { ChatService } from "./chat.service";

@Module({
  imports: [OrchestratorModule, ConversationModule, HandoffModule],
  controllers: [ChatController],
  providers: [ChatService],
  exports: [ChatService],
})
export class ChatModule {}
