import { Controller, Get, Inject } from "@nestjs/common";

import { HandoffService } from "./handoff.service";

@Controller("handoffs")
export class HandoffController {
  constructor(
    @Inject(HandoffService)
    private readonly handoffService: HandoffService,
  ) {}

  @Get()
  list() {
    return {
      items: this.handoffService.list(),
    };
  }
}
