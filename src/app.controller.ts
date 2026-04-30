import { Controller, Get, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { AppGateway } from './app.gateway';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly appGateway: AppGateway,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('chat')
  getChat(@Query('msg') message?: string): string {
    const result = this.appService.getChatMessage(message);
    if (message) {
      this.appGateway.broadcastApiMessage(message);
    }
    return result;
  }

  @Get('chat/lastest')
  getLastChatPage(): string {
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Chat Last Message</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 24px; }
      .label { color: #666; font-size: 12px; text-transform: uppercase; }
      .message { font-size: 20px; margin-top: 8px; }
      .meta { color: #888; margin-top: 4px; font-size: 12px; }
    </style>
  </head>
  <body>
    <div class="label">Last message</div>
    <div id="message" class="message">(waiting...)</div>
    <div id="meta" class="meta"></div>
    <br/>
    <div class="label">Message from API</div>
    <div id="api-message" class="message">(waiting...)</div>

    <script src="https://cdn.socket.io/4.8.1/socket.io.min.js"></script>
    <script>
      const messageEl = document.getElementById('message');
      const metaEl = document.getElementById('meta');
      const apiMessageEl = document.getElementById('api-message');
      
      function render(payload) {
        if (!payload) {
          messageEl.textContent = '(no messages yet)';
          metaEl.textContent = '';
          return;
        }
        messageEl.textContent = payload.message;
        metaEl.textContent = 'client: ' + payload.clientId;
      }

      const socket = io('/chat');
      socket.on('lastest', (payload) => {
        render(payload);
      });

      socket.on('api', (payload) => {
        apiMessageEl.textContent = payload;
      });

      
    </script>
  </body>
</html>`;
  }

  @Get('chat/last.json')
  getLastChat(): { clientId: string; message: string } | null {
    const lastChat = this.appService.getLastChatMessage();
    return lastChat;
  }
}
