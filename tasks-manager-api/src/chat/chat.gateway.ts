import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { UseGuards } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { JwtService } from '@nestjs/jwt';
import { WsJwtGuard } from '../auth/guards/ws-jwt.guard';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
  ) {}

  async handleConnection(client: Socket) {
    const token = this.extractToken(client);

    if (!token) {
      client.disconnect();
      return;
    }

    try {
      const payload = await this.jwtService.verifyAsync(token);
      client.data.user = payload;
      client.join(`user_${payload.id}`);
    } catch (e) {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {}

  private extractToken(client: Socket): string | undefined {
    if (client.handshake.auth && client.handshake.auth.token) {
      return client.handshake.auth.token;
    }
    const [type, token] =
      client.handshake.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody('chatId') chatId: number | string,
    @ConnectedSocket() client: Socket,
  ) {
    const id = Number(chatId);
    if (!isNaN(id)) {
      client.join(`chat_${id}`);
    }
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @MessageBody()
    payload: {
      chatId: number;
      content: string;
    },
    @ConnectedSocket() client: Socket,
  ) {
    const senderId = client.data.user.id;
    const chatId = Number(payload.chatId);

    const { message, recipientId } = await this.chatService.sendMessage(
      chatId,
      senderId,
      payload.content,
    );

    this.server.to(`chat_${chatId}`).emit('newMessage', message);

    const { count } = await this.chatService.getUnreadCount(recipientId);
    this.server.to(`user_${recipientId}`).emit('unreadCountUpdate', count);
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('markRead')
  async handleMarkRead(
    @MessageBody() payload: { chatId: number | string },
    @ConnectedSocket() client: Socket,
  ) {
    const userId = client.data.user.id;
    const chatId = Number(payload.chatId);

    await this.chatService.markAsRead(chatId, userId);

    const { count } = await this.chatService.getUnreadCount(userId);

    this.server.to(`user_${userId}`).emit('unreadCountUpdate', count);

    client.emit('unreadCountUpdate', count);

    this.server.to(`chat_${chatId}`).emit('messagesRead', {
      readByUserId: userId,
    });
  }
}
