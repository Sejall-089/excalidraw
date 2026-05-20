import { WebSocketServer } from "ws";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
import { wsManager } from "./ws/WsManager";
import { handleMessage, handleClose } from "./ws/wsHandlers";

const wss = new WebSocketServer({ port: 8080 });

function getUserIdFromURL(url: string) {
  const queryParams = new URLSearchParams(url?.split("?")[1]);
  const token = queryParams.get("token") as unknown as string;
  const decoded = jwt.verify(token, JWT_SECRET!) as {
    userId: number;
  };

  if (!decoded || !decoded.userId) {
    return null;
  }

  return decoded.userId;
}

wss.on("connection", (ws, request) => {
  const url = request.url;

  if (!url) {
    ws.close(4001, "Unauthorized");
  }

  const userId = getUserIdFromURL(url as unknown as string);

  if (!userId) {
    ws.close(4001, "Unauthorized");
    return;
  }

  wsManager.addUser(userId, ws);

  ws.on("message", (msg) => handleMessage(userId, ws, msg.toString()));
  ws.on("close", () => handleClose(ws));
});
