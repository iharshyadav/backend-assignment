import { NextFunction, Request, Response } from "express";
import { getUserById } from "../data/store";

export async function mockAuth(req: Request, res: Response, next: NextFunction) {
  const userId = req.header("x-user-id");

  if (!userId) {
    return res.status(401).json({ message: "Missing x-user-id header for mock authentication" });
  }

  const user = await getUserById(userId);

  if (!user) {
    return res.status(401).json({ message: "Invalid user id" });
  }

  if (user.status !== "active") {
    return res.status(403).json({ message: "Inactive user cannot access this API" });
  }

  req.currentUser = user;
  next();
}
