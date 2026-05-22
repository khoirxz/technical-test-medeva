import type { JwtPayload } from "jsonwebtoken";
import type { IJwtPayload } from "@medeva/shared";

export type AuthenticatedUser = IJwtPayload;

export interface JwtAuthPayload extends JwtPayload, IJwtPayload {}

export function isJwtAuthPayload(payload: string | JwtPayload): payload is JwtAuthPayload {
  if (typeof payload === "string") {
    return false;
  }

  return (
    typeof payload.userId === "string" &&
    typeof payload.klinikId === "string" &&
    typeof payload.namaLengkap === "string" &&
    typeof payload.isAdmin === "boolean"
  );
}
