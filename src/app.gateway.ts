import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import { AppService } from './app.service';

@WebSocketGateway({
  namespace: '/chat',
  cors: {
    origin: '*',
  },
})
export class AppGateway {
  @WebSocketServer()
    server!: Server;

  constructor(private readonly appService: AppService) {}

  @SubscribeMessage('chat')
  handleEcho(
    @MessageBody() message: string,
    @ConnectedSocket() client: Socket,
  ): void {
    const result = this.appService.handleChat(message, client.id);
    client.emit('chat', result);
    this.server.emit('lastest', { clientId: client.id, message: result });
  }

  broadcastApiMessage(message: string): void {
    this.server.emit('api', message);
  }
}
