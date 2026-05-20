import { wsManager } from "./WsManager";
import { WebSocket } from "ws";

type MessagePayload = {
  type: "join" | "leave" | "chat";
  roomId: number;
  message?: string;
};

export function handleMessage(userId: number, ws: WebSocket, raw: string) {
  const { type, roomId, message }: MessagePayload = JSON.parse(raw);

  if (type === "join") {
    wsManager.joinRoom(ws, roomId);
  }

  if (type === "leave") {
    wsManager.leaveRoom(ws, roomId);
  }

  if (type === "chat") {
    wsManager.broadcast(roomId, message as unknown as string, userId);
  }
}

export function handleClose(ws: WebSocket) {
  wsManager.removeUser(ws);
}
