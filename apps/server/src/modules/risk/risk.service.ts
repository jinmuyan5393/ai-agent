import { Injectable } from "@nestjs/common";
import {
  findRiskKeywordCodes,
  shouldRequireHumanHandoff,
  type RiskKeywordCode,
  type Scenario,
} from "@agent/domain";

export interface RiskClassificationInput {
  scenario: Scenario;
  message: string;
  knowledgeHitTypes?: string[];
}

export interface RiskClassificationResult {
  scenario: Scenario;
  matchedKeywords: RiskKeywordCode[];
  handoffRequired: boolean;
}

@Injectable()
export class RiskService {
  classify(input: RiskClassificationInput): RiskClassificationResult {
    const matchedKeywords = findRiskKeywordCodes(input.message);

    return {
      scenario: input.scenario,
      matchedKeywords,
      handoffRequired: shouldRequireHumanHandoff(
        input.scenario,
        matchedKeywords,
      ),
    };
  }
}
