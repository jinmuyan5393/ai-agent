import { Module } from "@nestjs/common";

import { ChatModule } from "../chat/chat.module";
import { SupportController } from "./support.controller";

@Module({
  imports: [ChatModule],
  controllers: [SupportController],
})
export class SupportModule {}
