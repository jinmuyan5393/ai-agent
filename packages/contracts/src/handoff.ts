import { z } from "zod";

import { SCENARIOS } from "@agent/domain";

export const handoffSummarySchema = z.object({
  scenario: z.enum(SCENARIOS),
  reasonCodes: z.array(z.string().min(1)).min(1),
  summary: z.string().min(1),
  evidence: z.array(z.string().min(1)).default([]),
});

export type HandoffSummary = z.infer<typeof handoffSummarySchema>;
