import { SignJWT, jwtVerify } from "jose";
import { serverEnv } from "./env";

const ALG = "HS256";
const DEFAULT_TTL_SEC = 60 * 60 * 24 * 7;

function secretKey(): Uint8Array {
  return new TextEncoder().encode(serverEnv().JWT_SECRET);
}

/**
 * 결과 재조회용 단기 JWT. jti=assessmentId, 7일 만료.
 * HS256. 추후 RLS 정책에서 검증에 재사용 가능.
 */
export async function signResultToken(
  assessmentId: string,
  ttlSec = DEFAULT_TTL_SEC,
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  return await new SignJWT({})
    .setProtectedHeader({ alg: ALG, typ: "JWT" })
    .setJti(assessmentId)
    .setIssuedAt(now)
    .setExpirationTime(now + ttlSec)
    .sign(secretKey());
}

export interface ResultTokenClaims {
  jti: string;
  exp: number;
  iat: number;
}

export async function verifyResultToken(
  token: string,
  expectedAssessmentId: string,
): Promise<ResultTokenClaims> {
  const { payload } = await jwtVerify(token, secretKey(), {
    algorithms: [ALG],
  });
  if (payload.jti !== expectedAssessmentId) {
    throw new Error("jti_mismatch");
  }
  if (typeof payload.exp !== "number" || typeof payload.iat !== "number") {
    throw new Error("invalid_claims");
  }
  return { jti: payload.jti, exp: payload.exp, iat: payload.iat };
}
