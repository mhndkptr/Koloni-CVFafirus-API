import { ChatbotMessageDto } from './chatbot-message.dto';

export class ChatbotRequestDto {
  message!: string;
  history?: ChatbotMessageDto[];
}
