import { z } from "zod";

export const LikertSchema = z.number().int().min(1).max(5);
export type Likert = z.infer<typeof LikertSchema>;

export const ResponseInputSchema = z.object({
  itemCode: z.string().min(1),
  value: LikertSchema,
});
export type ResponseInput = z.infer<typeof ResponseInputSchema>;

export const AiDomainSchema = z.enum(["U", "P", "V", "E", "X", "L"]);
export type AiDomain = z.infer<typeof AiDomainSchema>;

export const AI_DOMAINS: readonly AiDomain[] = ["U", "P", "V", "E", "X", "L"];

export const AiScoresSchema = z.object({
  U: z.number().min(0).max(100),
  P: z.number().min(0).max(100),
  V: z.number().min(0).max(100),
  E: z.number().min(0).max(100),
  X: z.number().min(0).max(100),
  L: z.number().min(0).max(100),
});
export type AiScores = z.infer<typeof AiScoresSchema>;

export type AiResponses = Record<string, number>;

export const AI_DOMAIN_LABELS: Record<AiDomain, string> = {
  U: "AI 이해도",
  P: "프롬프팅 역량",
  V: "비판적 검증",
  E: "윤리·책임 사용",
  X: "실전 적용 경험",
  L: "학습 의지",
};
