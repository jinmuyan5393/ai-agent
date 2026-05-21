import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  Inject,
  Post,
} from "@nestjs/common";

import { chatRequestSchema } from "@agent/contracts/chat";

import { ChatService } from "../chat/chat.service";

@Controller("support")
export class SupportController {
  constructor(
    @Inject(ChatService)
    private readonly chatService: ChatService,
  ) {}

  @Post("messages")
  @HttpCode(200)
  createSupportMessage(@Body() body: unknown) {
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten());
    }

    return {
      ...this.chatService.handleSupportMessage(parsed.data),
      operatorNotes:
        "Start with the relevant policy, then add a calm response and a clear escalation path.",
    };
  }
}
