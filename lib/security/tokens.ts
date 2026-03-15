import { createHash, randomBytes } from "crypto";

export function generateSessionToken(size = 24) {
  return randomBytes(size).toString("hex");
}

export function hashToken(value: string) {
  return createHash("sha256").update(value).digest("hex");
}
