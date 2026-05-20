"use client";
import { useEffect, useState } from "react";
import { WS_URL } from "@/config";
import { Canvas } from "./Canvas";

export function RoomClient({ roomId }: { roomId: number }) {
  const [socket, setSocket] = useState<WebSocket>();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const ws = new WebSocket(`${WS_URL}?token=${token}`);

    setSocket(ws);
    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: "join",
          roomId,
        }),
      );
    };

    return () => {
      ws.close();
    };
  }, [roomId]);

  if (!socket) {
    return <div>Loading...</div>;
  }

  return <Canvas socket={socket} roomId={roomId} />;
}
