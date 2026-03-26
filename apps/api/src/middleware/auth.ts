import { NextFunction, Request, Response } from "express";
import { UserRole } from "@aeo/shared";
import { verifyToken } from "../lib/auth.js";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        sub: string;
        email: string;
        role: UserRole;
        tenantId: string;
      };
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing bearer token." });
  }

  try {
    req.auth = verifyToken(header.slice(7));
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

export function requireRole(roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.auth) {
      return res.status(401).json({ message: "Authentication required." });
    }

    if (!roles.includes(req.auth.role)) {
      return res.status(403).json({ message: "Insufficient permissions." });
    }

    return next();
  };
}

