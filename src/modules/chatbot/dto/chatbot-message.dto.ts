export type ChatRole = 'user' | 'model';

export class ChatbotMessageDto {
  role!: ChatRole;
  text!: string;
}
