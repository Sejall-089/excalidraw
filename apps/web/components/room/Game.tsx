import { getExistingData } from "./http";
import { Tool } from "./Canvas";

type RectShape = {
  type: "rect";
  x: number;
  y: number;
  width: number;
  height: number;
};

type CircleShape = {
  type: "circle";
  centerX: number;
  centerY: number;
  radiusX: number;
  radiusY: number;
};

type Shape = RectShape | CircleShape;

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private startX = 0;
  private startY = 0;
  private socket: WebSocket;
  private roomId: number;
  private existingData: Shape[] = [];
  private isClicked = false;
  private selectedTool: Tool = "circle";

  constructor(canvas: HTMLCanvasElement, socket: WebSocket, roomId: number) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.socket = socket;
    this.roomId = roomId;
    this.init();
    this.initHandlers();
    this.initMouseHandlers();
  }

  setSelectedTool(tool: Tool) {
    this.selectedTool = tool;
  }

  destroy() {
    this.canvas.removeEventListener("mousedown", this.handleMouseDown);
    this.canvas.removeEventListener("mousemove", this.handleMouseMove);
    this.canvas.removeEventListener("mouseup", this.handleMouseUp);
  }

  async init() {
    this.existingData = await getExistingData(this.roomId)!;
    this.clearCanvas();
  }

  initHandlers() {
    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "chat") {
        const message = JSON.parse(data.message);
        this.existingData.push(message);
        this.clearCanvas();
        console.log("message received " + data.userId);
      }
    };
  }

  clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.existingData.forEach((shape) => {
      if (shape.type === "rect") {
        this.ctx.strokeStyle = "white";
        this.ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
      } else if (shape.type === "circle") {
        const centerX = shape.centerX;
        const centerY = shape.centerY;
        this.ctx.beginPath();
        this.ctx.strokeStyle = "white";
        this.ctx.ellipse(
          centerX,
          centerY,
          Math.abs(shape.radiusX),
          Math.abs(shape.radiusY),
          0,
          0,
          Math.PI * 2,
        );
        this.ctx.stroke();
        this.ctx.closePath();
      }
    });
  }

  initMouseHandlers() {
    this.canvas.addEventListener("mousedown", this.handleMouseDown);
    this.canvas.addEventListener("mousemove", this.handleMouseMove);
    this.canvas.addEventListener("mouseup", this.handleMouseUp);
  }

  handleMouseDown = (e: MouseEvent) => {
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.isClicked = true;
  };

  handleMouseMove = (e: MouseEvent) => {
    if (this.isClicked) {
      this.clearCanvas();
      const x = e.clientX;
      const y = e.clientY;
      const width = x - this.startX;
      const height = y - this.startY;

      if (this.selectedTool === "rect") {
        this.ctx.strokeStyle = "white";
        this.ctx.strokeRect(this.startX, this.startY, width, height);
      } else if (this.selectedTool === "circle") {
        const centerX = this.startX + width / 2;
        const centerY = this.startY + height / 2;
        this.ctx.beginPath();
        this.ctx.strokeStyle = "white";
        this.ctx.ellipse(
          centerX,
          centerY,
          Math.abs(width / 2),
          Math.abs(height / 2),
          0,
          0,
          Math.PI * 2,
        );
        this.ctx.stroke();
        this.ctx.closePath();
      }
    }
  };

  handleMouseUp = (e: MouseEvent) => {
    this.isClicked = false;
    const x = e.clientX;
    const y = e.clientY;
    const width = x - this.startX;
    const height = y - this.startY;
    let shapeData: Shape | null = null;

    if (this.selectedTool === "rect") {
      shapeData = {
        type: "rect",
        x: this.startX,
        y: this.startY,
        width,
        height,
      };
    } else if (this.selectedTool === "circle") {
      shapeData = {
        type: "circle",
        centerX: this.startX + width / 2,
        centerY: this.startY + height / 2,
        radiusX: width / 2,
        radiusY: height / 2,
      };
    }

    if (!shapeData) {
      return;
    }

    this.existingData.push(shapeData);
    this.clearCanvas();

    this.socket.send(
      JSON.stringify({
        type: "chat",
        roomId: this.roomId,
        message: JSON.stringify(shapeData),
      }),
    );
  };
}
