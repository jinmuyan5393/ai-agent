import { z } from "zod";

export const inputPartSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("text"),
    text: z.string().min(1),
  }),
  z.object({
    type: z.literal("image"),
    fileUrl: z.string().min(1),
    mimeType: z.string().min(1).optional(),
  }),
  z.object({
    type: z.literal("audio"),
    fileUrl: z.string().min(1),
    mimeType: z.string().min(1).optional(),
    transcript: z.string().min(1).optional(),
  }),
]);

export const chatRequestSchema = z.object({
  actor: z.enum(["user", "support"]),
  conversationId: z.string().min(1).optional(),
  parts: z.array(inputPartSchema).min(1),
});

export type InputPart = z.infer<typeof inputPartSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
