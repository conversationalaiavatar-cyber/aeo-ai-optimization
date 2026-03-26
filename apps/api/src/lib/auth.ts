import jwt from "jsonwebtoken";
import { UserRole } from "@aeo/shared";

export interface AuthPayload {
  sub: string;
  email: string;
  role: UserRole;
  tenantId: string;
}

const DEFAULT_SECRET = "replace-with-a-long-random-secret";

export function getJwtSecret() {
  return process.env.JWT_SECRET ?? DEFAULT_SECRET;
}

export function signToken(payload: AuthPayload) {
  return jwt.sign(payload, getJwtSecret(), {
    algorithm: "HS256",
    expiresIn: "12h"
  });
}

export function verifyToken(token: string) {
  return jwt.verify(token, getJwtSecret()) as AuthPayload;
}

