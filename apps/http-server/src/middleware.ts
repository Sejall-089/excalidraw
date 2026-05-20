import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
import { Request, Response, NextFunction } from "express";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.header("Authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice("Bearer ".length)
    : authHeader;

  if (!token) {
    console.log("No token found before");
    res.status(401).json({ message: "Unauthorized token not found" });
    return;
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET!) as { userId: string };
    req.userId = decoded.userId;
    next();
  } catch (err) {
    console.log("No token found after");
    res.status(401).json({ message: "Unauthorized" });
  }
}
