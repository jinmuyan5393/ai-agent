import { BadRequestException, Body, Controller, HttpCode, Inject, Post } from "@nestjs/common";

import { chatRequestSchema } from "@agent/contracts/chat";

import { ChatService } from "./chat.service";

@Controller("chat")
export class ChatController {
  constructor(
    @Inject(ChatService)
    private readonly chatService: ChatService,
  ) {}

  @Post("messages")
  @HttpCode(200)
  createMessage(@Body() body: unknown) {
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten());
    }

    return this.chatService.handleMessage(parsed.data);
  }
}
