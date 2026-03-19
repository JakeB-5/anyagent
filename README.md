# AnyAgent - AI Agent Cost Control & Guardrails Gateway

AnyAgent는 LLM 프록시 게이트웨이로, AI 에이전트의 API 호출을 중간에서 가로채어 비용 추적, 예산 관리, 실시간 가드레일을 제공합니다. 기존 OpenAI SDK와 완전히 호환되며, `baseURL`만 변경하면 즉시 적용 가능합니다.

---

## 주요 기능

- **실시간 비용 추적**: 토큰 사용량을 기반으로 모델별 비용을 자동 계산하고 기록
- **예산 관리**: 에이전트별 예산 한도 설정 및 초과 시 자동 차단
- **2단계 예산 집행**: 요청 전 예산 예약(reserve) 후 실제 사용량으로 정산(reconcile)
- **실시간 가드레일**: 예산 초과, 이상 요청, 정책 위반 감지 및 차단
- **대시보드**: 에이전트별 사용량, 비용 추이, 예산 현황을 시각적으로 제공
- **OpenAI 호환 프록시**: 기존 OpenAI SDK를 수정 없이 그대로 사용 가능

---

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| 프론트엔드 | Next.js 15, TypeScript, Tailwind CSS |
| 차트 | Recharts |
| ORM | Prisma |
| 데이터베이스 | SQLite |

---

## 빠른 시작

```bash
git clone https://github.com/anylabs/any25.git
cd any25
npm install
npx prisma generate
npm run dev
```

개발 서버가 실행되면 [http://localhost:3000](http://localhost:3000)에서 대시보드에 접속할 수 있습니다.

---

## 아키텍처

```
Frontend (Next.js App Router)
  └── UI Pages & Components (대시보드, 에이전트 관리, 로그 뷰어)
        |
API Routes (Next.js Route Handlers)
  └── /api/v1/chat/completions  — OpenAI 호환 프록시 엔드포인트
  └── /api/agents               — 에이전트 CRUD
  └── /api/usage                — 사용량 조회
        |
Core Services
  └── 비용 계산 (pricing.ts)
  └── 예산 예약 & 정산 (두 단계 집행)
  └── 가드레일 평가
        |
Data Layer (Prisma + SQLite)
  └── Agent, UsageLog, BudgetReservation 테이블
```

---

## API 사용 예시

기존 OpenAI SDK에서 `baseURL`과 헤더만 변경하면 됩니다.

```typescript
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "http://localhost:3000/api/v1",
  apiKey: "your-anyagent-key",
  defaultHeaders: { "x-provider-key": "sk-your-openai-key" }
});

const response = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: "Hello!" }]
});
```

---

## 프로젝트 구조

```
any25/
├── src/
│   ├── app/
│   │   ├── api/v1/          # OpenAI 호환 프록시 라우트
│   │   ├── agents/          # 에이전트 관리 페이지
│   │   └── dashboard/       # 사용량 대시보드
│   ├── lib/
│   │   ├── pricing.ts       # 모델별 단가 설정
│   │   └── mock-data.ts     # 대시보드 데모 데이터
│   └── components/          # 공유 UI 컴포넌트
├── prisma/
│   └── schema.prisma        # DB 스키마
└── package.json
```

---

## 라이선스

MIT
