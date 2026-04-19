import { describe, expect, it } from "vitest";
import { hashIp, sha256 } from "./hash";

describe("sha256 해시", () => {
  it("같은 입력·솔트면 같은 결과", () => {
    expect(sha256("hello", "salt123456789012345")).toBe(
      sha256("hello", "salt123456789012345"),
    );
  });

  it("솔트가 다르면 다른 결과", () => {
    expect(sha256("hello", "salt_a___________")).not.toBe(
      sha256("hello", "salt_b___________"),
    );
  });

  it("64자 hex 출력", () => {
    expect(sha256("x", "salt1234567890123456")).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe("hashIp", () => {
  it("대소문자·공백 차이를 정규화한다", () => {
    const salt = "saltsaltsaltsalt1234";
    expect(hashIp("  127.0.0.1 ", salt)).toBe(hashIp("127.0.0.1", salt));
  });
});
