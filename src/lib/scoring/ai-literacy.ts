import aiData from "@/data/ai-literacy.ko.json";
import {
  AI_DOMAINS,
  AiDomainSchema,
  type AiDomain,
  type AiResponses,
  type AiScores,
} from "./types";

export interface AiItem {
  code: string;
  domain: AiDomain;
  facet: string;
  reverse: boolean;
  text: string;
}

export const AI_ITEMS: readonly AiItem[] = (aiData.items as AiItem[]).map((i) => ({
  ...i,
  domain: AiDomainSchema.parse(i.domain),
}));

export const AI_META = {
  version: aiData.version as string,
  scaleLabels: aiData.scaleLabels as readonly string[],
  domains: aiData.domains as Record<AiDomain, string>,
};

/**
 * 1~5 Likert → 차원별 0~100 점수.
 * - reverse=true 문항은 6 - value로 역채점.
 * - 차원 점수 = 해당 문항 평균 → ((mean - 1) / 4) * 100.
 * 누락 문항은 무시(부분 응답 허용). 전부 누락이면 0.
 */
export function scoreAiLiteracy(responses: AiResponses): AiScores {
  const result = {} as AiScores;

  for (const domain of AI_DOMAINS) {
    const items = AI_ITEMS.filter((i) => i.domain === domain);
    const values: number[] = [];
    for (const item of items) {
      const raw = responses[item.code];
      if (raw == null) continue;
      if (raw < 1 || raw > 5) throw new Error(`invalid_likert:${item.code}=${raw}`);
      values.push(item.reverse ? 6 - raw : raw);
    }
    if (values.length === 0) {
      result[domain] = 0;
      continue;
    }
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    result[domain] = Math.round(((mean - 1) / 4) * 100 * 10) / 10;
  }

  return result;
}

export function missingItems(responses: AiResponses): string[] {
  return AI_ITEMS.filter((i) => responses[i.code] == null).map((i) => i.code);
}

export function overallScore(scores: AiScores): number {
  const vals = AI_DOMAINS.map((d) => scores[d]);
  return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
}
