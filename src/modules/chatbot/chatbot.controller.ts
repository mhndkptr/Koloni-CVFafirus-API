import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ChatbotService } from './chatbot.service';
import { ChatbotRequestDto, ChatbotResponseDto } from './dto';

@Controller('chatbot')
export class ChatbotController {
  constructor(private readonly chatbotService: ChatbotService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  chat(@Body() body: ChatbotRequestDto): Promise<ChatbotResponseDto> {
    return this.chatbotService.chat(body);
  }
}
