import { WebSocket } from "ws";
import prisma from "@repo/db/prisma";

type ClientData = {
  userId: number;
  ws: WebSocket;
  rooms: Set<number>;
};

class WsManager {
  private static instance: WsManager;

  private clients: Map<WebSocket, ClientData>;

  private constructor() {
    this.clients = new Map();
  }

  static getInstance() {
    if (!WsManager.instance) {
      WsManager.instance = new WsManager();
    }

    return WsManager.instance;
  }

  addUser(userId: number, ws: WebSocket) {
    this.clients.set(ws, {
      userId,
      ws,
      rooms: new Set(),
    });
  }

  joinRoom(ws: WebSocket, roomId: number) {
    this.clients.get(ws)?.rooms.add(roomId);
  }

  leaveRoom(ws: WebSocket, roomId: number) {
    this.clients.get(ws)?.rooms.delete(roomId);
  }

  async broadcast(roomId: number, message: string, userId: number) {
    await prisma.chat.create({
      data: {
        roomId: Number(roomId),
        message,
        userId,
      },
    });

    for (const { ws, rooms, userId } of this.clients.values()) {
      console.log("message sent to userId", userId);
      if (rooms.has(roomId)) {
        ws.send(
          JSON.stringify({
            type: "chat",
            message: message,
            roomId,
          }),
        );
      }
    }
  }

  removeUser(ws: WebSocket) {
    this.clients.delete(ws);
  }

  getUsersInRoom(roomId: number) {
    const users: {
      userId: number;
      ws: WebSocket;
    }[] = [];

    for (const { userId, ws, rooms } of this.clients.values()) {
      if (rooms.has(roomId)) {
        users.push({
          userId,
          ws,
        });
      }
    }

    return users;
  }
}

export const wsManager = WsManager.getInstance();
