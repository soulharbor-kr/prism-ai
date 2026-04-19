# PRISM-AI

내 AI 활용력을 비추는 프리즘 — 익명·무료·오픈소스 AI 리터러시 진단.

> "당신은 AI를 얼마나 알고, 얼마나 잘 쓰고 있나요?"
> 판정이 아니라 **성장 경로**를 보여주는 진단 도구.

## 무엇을 재는가 (6개 차원)

| 코드  | 차원                          | 다루는 것                                               |
| ----- | ----------------------------- | ------------------------------------------------------- |
| **U** | AI 이해도 (Understanding)     | LLM 원리·한계, 환각, 편향, 학습 컷오프, 문맥창          |
| **P** | 프롬프팅 역량 (Prompting)     | 맥락·형식·역할 지시, 분해, 반복 개선, 예시 활용         |
| **V** | 비판적 검증 (Verification)    | 출처 교차확인, 코드 검증, 불확실성 감지                 |
| **E** | 윤리·책임 사용 (Ethics)       | 개인정보, 저작권, 사용 고지, 편향 고려                  |
| **X** | 실전 적용 경험 (eXperience)   | 실제 업무 활용, 워크플로 통합, 도구 선택력              |
| **L** | 학습 의지 (Learning)          | 새 도구 시도, 업데이트 팔로우, 배움 투자                |

총 36문항 (차원당 6문항), 5점 Likert, 약 10분 소요.

## 결과가 주는 것

- **6축 레이더 차트** — 내 강점·성장 영역 한눈에
- **AI 활용 페르소나** — 7가지 성장 캐릭터 중 하나 (예: 프롬프트 장인, 호기심 학습자)
- **다음 한 걸음** — 각 축별 구체적 성장 팁 (판단 아닌 제안)

## 결과 톤 원칙 (성장 가이드)

- 낮은 점수도 "부족"이 아니라 **"성장 가능성이 큰 영역"**
- 판단 어휘 금지 (낮다·부족하다·미흡하다 → 출발점·여정 중·다음 단계)
- 모든 페르소나는 긍정 프레임, "그래서 어떻게 성장하는가"를 함께 제시

## 스택

Next.js 15 (App Router) · TypeScript strict · Tailwind · Supabase(RLS) · jose(JWT) · Node 20+
배포: **Railway** + GitHub 연동, DB·Auth: **Supabase**

## 진행 현황

### M1 — "끝까지 진단 가능" (진행 중)

- [x] 기획 — 6차원·문항지·채점·페르소나 초안
- [x] 인프라 — Next.js 15, Tailwind, TS strict, Vitest
- [x] UI — 랜딩 → `/assess` 36문항 → `/result/[id]?t=JWT` (레이더 + 페르소나 + 축별 팁 + PDF)
- [x] `/privacy`, `/terms` 정적 페이지
- [x] 채점·해시·페르소나 단위 테스트 (성장 가이드 톤 어휘 검증 포함)
- [x] **Supabase 스키마** — `assessments` 테이블, RLS 활성, 7일 자동 만료
- [x] **API** — `POST /api/assess` 저장·JWT 발급, `GET /api/result/[id]` 토큰 검증 조회, `GET /api/health`
- [x] **IP SHA-256 해싱**, User-Agent 해싱
- [x] **Railway 설정** — `railway.json`, healthcheck `/api/health`
- [ ] Supabase 프로젝트 생성 + 마이그레이션 실행
- [ ] GitHub 푸시 + Railway 연결
- [ ] 환경변수 주입 + 프로덕션 동작 검증

### M2 — 깊이 (예정)

- [ ] LLM 맞춤 코칭 멘트 (축별)
- [ ] 업종·연차별 비교
- [ ] 3개월 후 재검사 알림

## 배포 체크리스트

1. **Supabase 프로젝트 생성** → Settings > API에서 URL·anon·service role 키 복사
2. **마이그레이션 실행** — Supabase SQL Editor에서 `supabase/migrations/0001_init.sql` 붙여넣고 실행
3. **GitHub 저장소 생성** 후 이 폴더 push (`git init && git remote add origin ...`)
4. **Railway**에서 "New Project > Deploy from GitHub" → 이 저장소 선택
5. **환경변수 주입** (`.env.example` 참고, 특히 `JWT_SECRET`, `IP_HASH_SALT`는 새로 생성):
   - `openssl rand -base64 48` → `JWT_SECRET`
   - `openssl rand -hex 16` → `IP_HASH_SALT`
6. Railway가 자동으로 `npm run build` → `npm run start` 실행, `/api/health` 체크
7. (선택) Supabase `pg_cron`으로 `purge_expired_assessments()` 매일 03:00 실행 등록

## 라이선스

MIT © 2026 홍성완
