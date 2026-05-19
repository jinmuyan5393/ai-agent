import type { Scenario } from "./scenarios.ts";

export const HIGH_RISK_KEYWORDS = [
  {
    code: "refund",
    terms: ["refund", "money back", "return payment"],
  },
  {
    code: "compensation",
    terms: ["compensation", "reimburse", "damages"],
  },
  {
    code: "ban",
    terms: ["ban", "banned", "suspension", "suspended"],
  },
  {
    code: "payment_security",
    terms: ["payment security", "payment issue", "payment fraud", "stolen card"],
  },
] as const;

export type RiskKeywordCode = (typeof HIGH_RISK_KEYWORDS)[number]["code"];

function escapeRegExp(term: string): string {
  return term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildTermMatcher(term: string): RegExp {
  const phrasePattern = term
    .trim()
    .split(/\s+/)
    .map(escapeRegExp)
    .join("\\s+");

  return new RegExp(`(?:^|[^a-z0-9])${phrasePattern}(?=$|[^a-z0-9])`);
}

export function findRiskKeywordCodes(message: string): RiskKeywordCode[] {
  const normalizedMessage = message.toLowerCase();

  return HIGH_RISK_KEYWORDS.filter(({ terms }) =>
    terms.some((term) => buildTermMatcher(term).test(normalizedMessage)),
  ).map(({ code }) => code);
}

export function shouldRequireHumanHandoff(
  scenario: Scenario,
  matchedKeywords: readonly RiskKeywordCode[],
): boolean {
  return scenario === "dispute" || matchedKeywords.length > 0;
}
