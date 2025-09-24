import { Controller, Post, Body } from '@nestjs/common';
import { CoachService } from './coach.service';

@Controller('chat')
export class CoachController {
  constructor(private readonly coachService: CoachService) {}

  @Post()
  async handleChatMessage(@Body() chatData: { sessionId: string; message: string }) {
    return this.coachService.getRagResponse(chatData.sessionId, chatData.message);
  }
}
