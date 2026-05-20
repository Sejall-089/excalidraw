import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
import { authMiddleware } from "./middleware.js";
import prisma from "@repo/db/prisma";
import cors from "cors";
import {
  signupSchema,
  signinSchema,
  createRoomSchema,
} from "@repo/common/zodSchema";

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());

app.post("/signup", async (req, res) => {
  const parsedData = signupSchema.safeParse(req.body);

  if (!parsedData.success) {
    res.status(411).json({ message: "Incorrect inputs" });
    return;
  }

  try {
    const existing = await prisma.user.findFirst({
      where: { email: parsedData.data.email },
    });
    if (existing) {
      res.status(411).json({ error: "email already in use" });
      return;
    }

    const passwordHash = await bcrypt.hash(parsedData.data.password, 10);

    const user = await prisma.user.create({
      data: {
        email: parsedData.data.email,
        password: passwordHash,
        name: parsedData.data.name,
      },
    });

    res.status(201).json({
      message: "user created successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/signin", async (req, res) => {
  const parsedData = signinSchema.safeParse(req.body);

  if (!parsedData.success) {
    res.status(400).json({ message: "Incorrect inputs" });
    return;
  }

  const user = await prisma.user.findFirst({
    where: { email: parsedData.data.email },
  });
  if (!user) {
    res.status(401).json({ error: "invalid email or password" });
    return;
  }

  try {
    const valid = await bcrypt.compare(parsedData.data.password, user.password);
    if (!valid) {
      res.status(401).json({ error: "Incorrect password" });
      return;
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);

    res.json({
      token,
      message: "user signed in successfully",
    });
  } catch (error) {
    res.status(500).json({ error: "something went wrong" });
  }
});

app.post("/create-room/:roomName", authMiddleware, async (req, res) => {
  const parsedData = createRoomSchema.safeParse({
    slug: req.params.roomName,
  });

  if (!parsedData.success) {
    res.status(400).json({ message: "Incorrect inputs" });
    return;
  }

  try {
    const existing = await prisma.room.findFirst({
      where: { slug: parsedData.data.slug },
    });
    if (existing) {
      res.status(200).json({ message: "room already exists" });
      return;
    }

    const room = await prisma.room.create({
      data: {
        slug: parsedData.data.slug,
        adminId: Number(req.userId),
      },
    });

    return res.status(201).json({ message: "room created successfully" });
  } catch (error) {
    res.status(500).json({ message: "something went wrong" });
  }
});

app.get("/get-roomId/:slug", async (req, res) => {
  const parsedData = createRoomSchema.safeParse({
    slug: req.params.slug,
  });

  if (!parsedData.success) {
    res.status(400).json({ message: "Incorrect inputs" });
    return;
  }

  console.log("helloooooo" + parsedData.data.slug);
  try {
    const existing = await prisma.room.findFirst({
      where: { slug: parsedData.data.slug },
    });
    console.log(existing);
    if (!existing) {
      res.status(404).json({ message: "room not found" });
      return;
    }

    return res.status(200).json({ roomId: existing.id });
  } catch (error) {
    console.log("start here babe" + error);
    res.status(500).json({ message: "something went wrong" });
  }
});

app.get("/get-chats/:roomId", async (req, res) => {
  const roomId = Number(req.params.roomId);

  try {
    const chats = await prisma.chat.findMany({
      where: { roomId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return res.status(200).json({ chats });
  } catch (error) {
    res.status(500).json({ message: "something went wrong" });
  }
});

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
