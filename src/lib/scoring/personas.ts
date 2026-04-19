import { AI_DOMAINS, type AiDomain, type AiScores } from "./types";
import { overallScore } from "./ai-literacy";

export type PersonaId =
  | "beginning_explorer"
  | "curious_learner"
  | "prompt_craftsman"
  | "critical_user"
  | "practical_applier"
  | "thoughtful_observer"
  | "balanced_grower";

export interface Persona {
  id: PersonaId;
  name: string;
  tagline: string;
  strength: string;
  nextStep: string;
  cheer: string;
}

export const PERSONAS: Record<PersonaId, Persona> = {
  beginning_explorer: {
    id: "beginning_explorer",
    name: "탐험 시작자",
    tagline: "이제 막 AI 여행의 출발선에 선 탐험가",
    strength: "호기심 하나로 이 자리까지 온 것만으로 이미 절반은 시작했습니다.",
    nextStep: "오늘 딱 하나, 평소 하던 일 중 5분짜리 작업을 AI에게 한 번 맡겨 보세요.",
    cheer: "출발선에 선 당신이 6개월 뒤 가장 많이 성장해 있을 사람입니다.",
  },
  curious_learner: {
    id: "curious_learner",
    name: "호기심 학습자",
    tagline: "배움의 엔진이 달려 있는 성장형 사용자",
    strength: "새로운 걸 두려워하지 않는 태도가 가장 큰 자산이에요.",
    nextStep: "이번 주 안에 프롬프트 하나를 3번 이상 다듬으며 결과가 어떻게 바뀌는지 관찰해 보세요.",
    cheer: "배우려는 사람이 결국 가장 멀리 갑니다. 지금 페이스 그대로.",
  },
  prompt_craftsman: {
    id: "prompt_craftsman",
    name: "프롬프트 장인",
    tagline: "원하는 것을 정확히 이끌어내는 지시의 예술가",
    strength: "맥락·형식·역할을 자유롭게 다루는 프롬프트 감각이 뛰어납니다.",
    nextStep: "다음 한 걸음은 '검증 습관'. AI가 낸 사실·수치를 다른 출처로 한 번씩 확인해 보세요.",
    cheer: "기술은 이미 있습니다. 이제 이 힘을 책임 있게 쓰는 리더가 되어 보세요.",
  },
  critical_user: {
    id: "critical_user",
    name: "비판적 사용자",
    tagline: "결과를 한 번 더 의심할 줄 아는 신중한 사용자",
    strength: "검증과 윤리를 챙기는 태도는 AI 시대에 가장 귀한 자질입니다.",
    nextStep: "신중함은 유지하되, 이번 달 안에 AI를 실제 업무에 한 번 정식으로 적용해 보세요.",
    cheer: "원칙이 있는 사람의 영향력은 시간이 갈수록 커집니다.",
  },
  practical_applier: {
    id: "practical_applier",
    name: "실전 적용가",
    tagline: "AI를 일상과 일에 녹여낸 현장형 사용자",
    strength: "이론보다 현장에서 먼저 배우는 감각, 그리고 도구 선택력이 뛰어납니다.",
    nextStep: "이제 '검증'과 '윤리' 한 축만 더 끌어올리면 동료에게 기준이 되는 사용자가 됩니다.",
    cheer: "당신의 사용 방식이 누군가에게는 가장 좋은 교재예요.",
  },
  thoughtful_observer: {
    id: "thoughtful_observer",
    name: "신중한 관망자",
    tagline: "원칙을 먼저 세우고 움직이는 사려 깊은 사용자",
    strength: "윤리·검증에 대한 감각이 이미 단단하게 잡혀 있어요.",
    nextStep: "이번 주에 아주 작은 실험 하나 — 회의록 요약, 이메일 초안 등 저위험 작업에 써 보세요.",
    cheer: "신중함 + 작은 실험 = 가장 믿을 수 있는 사용자가 되는 공식이에요.",
  },
  balanced_grower: {
    id: "balanced_grower",
    name: "균형 성장자",
    tagline: "모든 축이 고르게 자라고 있는 안정형 성장자",
    strength: "어떤 상황에도 과하거나 모자라지 않은 균형감이 돋보입니다.",
    nextStep: "강점 축 하나를 골라 최상 수준까지 끌어올려 나만의 시그니처를 만들어 보세요.",
    cheer: "균형 위에 특화를 얹으면, 당신만의 AI 활용 스타일이 완성됩니다.",
  },
};

/**
 * 성장 가이드 톤의 페르소나 결정.
 * 우선순위 규칙 (위에서부터 매칭):
 *  1) 전체 평균 < 35 → 탐험 시작자
 *  2) L ≥ 70 & U < 65 & P < 65 → 호기심 학습자 (배우려는 에너지가 실력보다 앞섬)
 *  3) V ≥ 70 & E ≥ 70 & X < 55 → 신중한 관망자 (원칙은 있지만 경험이 아직)
 *  4) P ≥ 75 & U ≥ 70 → 프롬프트 장인
 *  5) V ≥ 75 & E ≥ 70 → 비판적 사용자
 *  6) X ≥ 75 & P ≥ 65 → 실전 적용가
 *  7) 그 외 → 균형 성장자
 */
export function assignPersona(scores: AiScores): PersonaId {
  const avg = overallScore(scores);
  const { U, P, V, E, X, L } = scores;

  if (avg < 35) return "beginning_explorer";
  if (L >= 70 && U < 65 && P < 65) return "curious_learner";
  if (V >= 70 && E >= 70 && X < 55) return "thoughtful_observer";
  if (P >= 75 && U >= 70) return "prompt_craftsman";
  if (V >= 75 && E >= 70) return "critical_user";
  if (X >= 75 && P >= 65) return "practical_applier";
  return "balanced_grower";
}

export function getPersona(scores: AiScores): Persona {
  return PERSONAS[assignPersona(scores)];
}

/**
 * 축별 "다음 한 걸음" 가이드. 점수 구간 (0~39 / 40~69 / 70~100) 별로 1개씩.
 * 성장 가이드 톤: 판단 없이 구체적 행동 제안.
 */
export const DOMAIN_NEXT_STEPS: Record<AiDomain, Record<"low" | "mid" | "high", string>> = {
  U: {
    low: "오늘 5분만 '환각(hallucination)'이 뭔지 찾아 읽어 보세요. AI와의 관계가 달라집니다.",
    mid: "AI가 틀릴 수 있는 상황 3가지를 스스로 말로 정리해 보세요. 이해가 한 단계 깊어집니다.",
    high: "주변 사람에게 AI 원리를 1분 안에 설명해 보세요. 가르칠 때 가장 많이 배웁니다.",
  },
  P: {
    low: "다음 대화에서 '배경 한 줄 + 원하는 형식 한 줄'을 앞에 붙여 보세요.",
    mid: "같은 요청을 역할 지정(예: '시니어 편집자처럼')으로 바꿔 차이를 관찰해 보세요.",
    high: "자주 쓰는 프롬프트 3개를 템플릿으로 저장하면, 작업 속도가 한 단계 더 올라갑니다.",
  },
  V: {
    low: "AI가 준 숫자·날짜 하나만 골라 검색 한 번으로 맞는지 확인해 보세요.",
    mid: "AI 출력 옆에 '이 중 어디가 틀릴 수 있을까?' 한 줄을 메모하는 습관을 붙여 보세요.",
    high: "중요한 문서는 AI에게 '반론과 약점'을 따로 요청해 교차 검증하는 루틴을 만들어 보세요.",
  },
  E: {
    low: "AI에 입력하기 전 '이 정보가 회사 밖에 나가도 되는가?' 한 번만 자문해 보세요.",
    mid: "AI로 만든 결과물에 사용 사실을 한 줄 덧붙이는 루틴을 만들어 보세요.",
    high: "팀의 AI 사용 가이드를 한 장 분량으로 정리해 공유해 보세요. 당신이 기준이 됩니다.",
  },
  X: {
    low: "오늘 하던 일 중 5분짜리 반복 작업 하나를 AI에게 맡겨 보세요. 그게 출발점이에요.",
    mid: "주 1회 이상 쓰는 AI 활용 케이스를 3가지로 늘려 보세요. 워크플로가 달라집니다.",
    high: "새로 나온 AI 도구 1개를 2주 안에 실제 업무에 한 번 써 보세요. 감을 계속 유지하는 법입니다.",
  },
  L: {
    low: "이번 주 10분만 AI 관련 뉴스레터 하나를 구독해 첫 호를 읽어 보세요.",
    mid: "한 달에 한 번, 새 AI 기능을 시도하고 느낀 점을 3줄로 기록해 보세요.",
    high: "배운 걸 동료와 공유하는 자리를 만들어 보세요. 가르칠 때 배움이 가장 오래 남습니다.",
  },
};

export function nextStepFor(domain: AiDomain, score: number): string {
  const bucket = score < 40 ? "low" : score < 70 ? "mid" : "high";
  return DOMAIN_NEXT_STEPS[domain][bucket];
}
