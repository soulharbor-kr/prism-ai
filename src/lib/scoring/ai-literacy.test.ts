import { describe, expect, it } from "vitest";
import { AI_ITEMS, scoreAiLiteracy, missingItems, overallScore } from "./ai-literacy";
import { AI_DOMAINS, type AiResponses } from "./types";
import { assignPersona, PERSONAS, nextStepFor } from "./personas";

describe("AI literacy item bank", () => {
  it("총 36개 문항이고 차원당 6개씩 균형", () => {
    expect(AI_ITEMS).toHaveLength(36);
    for (const d of AI_DOMAINS) {
      const count = AI_ITEMS.filter((i) => i.domain === d).length;
      expect(count, `domain ${d}`).toBe(6);
    }
  });

  it("모든 코드는 고유하다", () => {
    const codes = AI_ITEMS.map((i) => i.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("차원당 역채점 문항이 최소 1개 있다 (응답 일관성 체크용)", () => {
    for (const d of AI_DOMAINS) {
      const reverseCount = AI_ITEMS.filter((i) => i.domain === d && i.reverse).length;
      expect(reverseCount, `domain ${d} reverse`).toBeGreaterThanOrEqual(1);
    }
  });
});

describe("scoreAiLiteracy", () => {
  function allFives(): AiResponses {
    return Object.fromEntries(AI_ITEMS.map((i) => [i.code, 5]));
  }
  function allOnes(): AiResponses {
    return Object.fromEntries(AI_ITEMS.map((i) => [i.code, 1]));
  }
  function allThrees(): AiResponses {
    return Object.fromEntries(AI_ITEMS.map((i) => [i.code, 3]));
  }

  it("모두 5점이면 정방향 문항만 100, 역방향만 0 → 차원 점수는 그 평균", () => {
    const s = scoreAiLiteracy(allFives());
    for (const d of AI_DOMAINS) {
      const items = AI_ITEMS.filter((i) => i.domain === d);
      const expected =
        items.reduce((acc, i) => acc + (i.reverse ? 0 : 100), 0) / items.length;
      expect(s[d]).toBeCloseTo(Math.round(expected * 10) / 10, 1);
    }
  });

  it("모두 1점이면 정방향 0, 역방향 100 → 차원 점수는 그 평균", () => {
    const s = scoreAiLiteracy(allOnes());
    for (const d of AI_DOMAINS) {
      const items = AI_ITEMS.filter((i) => i.domain === d);
      const expected =
        items.reduce((acc, i) => acc + (i.reverse ? 100 : 0), 0) / items.length;
      expect(s[d]).toBeCloseTo(Math.round(expected * 10) / 10, 1);
    }
  });

  it("모두 3점(중립)이면 모든 차원이 50", () => {
    const s = scoreAiLiteracy(allThrees());
    for (const d of AI_DOMAINS) expect(s[d]).toBe(50);
  });

  it("범위 밖 값은 던진다", () => {
    expect(() => scoreAiLiteracy({ AI_U1: 0 })).toThrow();
    expect(() => scoreAiLiteracy({ AI_U1: 6 })).toThrow();
  });

  it("missingItems는 비응답 코드를 모두 돌려준다", () => {
    expect(missingItems({})).toHaveLength(36);
    expect(missingItems(allFives())).toHaveLength(0);
  });
});

describe("페르소나 매핑", () => {
  it("전체 평균이 매우 낮으면 탐험 시작자", () => {
    const scores = { U: 20, P: 20, V: 20, E: 20, X: 20, L: 20 };
    expect(assignPersona(scores)).toBe("beginning_explorer");
  });

  it("학습의지만 높으면 호기심 학습자", () => {
    const scores = { U: 50, P: 50, V: 50, E: 50, X: 50, L: 80 };
    expect(assignPersona(scores)).toBe("curious_learner");
  });

  it("V·E 높고 X 낮으면 신중한 관망자", () => {
    const scores = { U: 60, P: 60, V: 80, E: 80, X: 40, L: 60 };
    expect(assignPersona(scores)).toBe("thoughtful_observer");
  });

  it("P·U 모두 최상이면 프롬프트 장인", () => {
    const scores = { U: 80, P: 85, V: 60, E: 60, X: 60, L: 60 };
    expect(assignPersona(scores)).toBe("prompt_craftsman");
  });

  it("X·P 높으면 실전 적용가", () => {
    const scores = { U: 60, P: 75, V: 60, E: 60, X: 80, L: 60 };
    expect(assignPersona(scores)).toBe("practical_applier");
  });

  it("페르소나 카피에 금지 어휘가 없다 (성장 가이드 톤)", () => {
    const banned = ["부족", "낮다", "미흡"];
    for (const persona of Object.values(PERSONAS)) {
      const text = `${persona.tagline} ${persona.strength} ${persona.nextStep} ${persona.cheer}`;
      for (const word of banned) {
        expect(text, `${persona.id} contains "${word}"`).not.toContain(word);
      }
    }
  });
});

describe("축별 다음 한 걸음", () => {
  it("점수 구간별로 다른 가이드를 돌려준다", () => {
    const lowU = nextStepFor("U", 20);
    const midU = nextStepFor("U", 55);
    const highU = nextStepFor("U", 85);
    expect(lowU).not.toBe(midU);
    expect(midU).not.toBe(highU);
  });
});

describe("overallScore", () => {
  it("6개 차원의 평균이다", () => {
    expect(overallScore({ U: 60, P: 60, V: 60, E: 60, X: 60, L: 60 })).toBe(60);
    expect(overallScore({ U: 0, P: 100, V: 0, E: 100, X: 0, L: 100 })).toBe(50);
  });
});
