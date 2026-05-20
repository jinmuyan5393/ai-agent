import { Module } from "@nestjs/common";

import { MultimodalService } from "../multimodal/multimodal.service";
import { RiskService } from "../risk/risk.service";
import { OrchestratorService } from "./orchestrator.service";

/**
 * Future seam:
 * Keep orchestration behind one service boundary so it can later move into an external AI service
 * without changing controller contracts.
 */
@Module({
  providers: [MultimodalService, RiskService, OrchestratorService],
  exports: [OrchestratorService],
})
export class OrchestratorModule {}
