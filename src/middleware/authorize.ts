import { NextFunction, Request, Response } from "express";
import { Role } from "../types";

export function allowRoles(roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.currentUser) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!roles.includes(req.currentUser.role)) {
      return res.status(403).json({ message: "Forbidden: insufficient role permissions" });
    }

    next();
  };
}
