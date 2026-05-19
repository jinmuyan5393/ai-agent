export const SCENARIOS = ["presale", "after_sales", "dispute"] as const;

export type Scenario = (typeof SCENARIOS)[number];

export function isScenario(value: string): value is Scenario {
  return SCENARIOS.includes(value as Scenario);
}
