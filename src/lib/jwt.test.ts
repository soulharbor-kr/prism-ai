import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { signResultToken, verifyResultToken } from "./jwt";

const ORIG_ENV = { ...process.env };

beforeAll(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon_____________";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "service__________";
  process.env.JWT_SECRET = "a".repeat(48);
  process.env.IP_HASH_SALT = "salt_________________";
});

afterAll(() => {
  process.env = { ...ORIG_ENV };
});

describe("result token (JWT)", () => {
  it("sign → verify 라운드트립", async () => {
    const id = "11111111-1111-1111-1111-111111111111";
    const token = await signResultToken(id);
    const claims = await verifyResultToken(token, id);
    expect(claims.jti).toBe(id);
    expect(claims.exp).toBeGreaterThan(claims.iat);
  });

  it("잘못된 id로 검증하면 실패", async () => {
    const id = "11111111-1111-1111-1111-111111111111";
    const token = await signResultToken(id);
    await expect(
      verifyResultToken(token, "22222222-2222-2222-2222-222222222222"),
    ).rejects.toThrow();
  });

  it("만료된 토큰은 검증 실패", async () => {
    const id = "33333333-3333-3333-3333-333333333333";
    const token = await signResultToken(id, -10);
    await expect(verifyResultToken(token, id)).rejects.toThrow();
  });
});
