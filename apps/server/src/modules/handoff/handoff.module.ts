import { Module } from "@nestjs/common";

import { DatabaseModule } from "../../database/database.module";
import { HandoffController } from "./handoff.controller";
import { HandoffService } from "./handoff.service";

@Module({
  imports: [DatabaseModule],
  controllers: [HandoffController],
  providers: [HandoffService],
  exports: [HandoffService],
})
export class HandoffModule {}
