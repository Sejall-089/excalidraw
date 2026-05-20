"use client";
import { useEffect, useState, useRef } from "react";
import { Game } from "./Game";

export type Tool = "rect" | "circle";

export function Canvas({
  socket,
  roomId,
}: {
  socket: WebSocket;
  roomId: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [game, setGame] = useState<Game | null>(null);
  const [selectedTool, setSelectedTool] = useState<Tool>("circle");

  useEffect(() => {
    if (canvasRef.current) {
      const currentGame = new Game(canvasRef.current, socket, roomId);
      setGame(currentGame);

      return () => {
        currentGame.destroy();
      };
    }
  }, [socket, roomId]);

  useEffect(() => {
    if (game) {
      game.setSelectedTool(selectedTool);
    }
  }, [selectedTool]);

  return (
    <div
      style={{
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        width={window.innerWidth}
        height={window.innerHeight}
      ></canvas>
    </div>
  );
}
