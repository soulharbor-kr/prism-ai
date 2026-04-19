import { createHash } from "node:crypto";

export function sha256(value: string, salt: string): string {
  return createHash("sha256").update(`${salt}:${value}`).digest("hex");
}

export function hashIp(ip: string, salt: string): string {
  return sha256(ip.trim().toLowerCase(), salt);
}

export function hashUserAgent(ua: string, salt: string): string {
  return sha256(ua.trim(), salt);
}
