import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private lastChatMessage: { clientId: string; message: string } | null = null;
  private apiMessage: string = 'This is a message from API';

  getHello(): string {
    return 'Hello World! This is a NestJS application.';
  }

  handleChat(message: string, clientId: string): string {
    console.log(`service received from ${clientId}: ${message}`);
    this.lastChatMessage = { clientId, message };
    return message;
  }

  getChatMessage(message?: string): string {
    if (!message) {
      return 'Chat endpoint is alive';
    }
    console.log(`Received chat message via HTTP: ${message}`);
    this.apiMessage = message;
    return `Chat endpoint received: ${message}`;
  }

  getApiMessage(): string {
    return this.apiMessage;
  }

  getLastChatMessage(): { clientId: string; message: string } | null {
    return this.lastChatMessage;
  }
}
