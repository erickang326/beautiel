# Researcher-Judge-Writer 파이프라인 기술 보고서

> **작성일**: 2025-01-08
> **프로젝트**: solzigi-total
> **목적**: Google ADK Multi-Agent 패턴을 Vercel AI SDK로 구현한 경험 공유

---

## 1. 개요

### 1.1 배경

AI 사주 상담 서비스에서 웹 검색 기능이 비활성화되어 있었습니다. 그 이유는:

- **불필요한 검색**: AI가 사주 분석만으로 충분한 질문에도 검색 실행
- **잘못된 검색어**: 질문과 무관한 키워드로 검색
- **노이즈 추가**: 관련 없는 검색 결과가 답변 품질 저하

이 문제를 해결하기 위해 YouTube에서 소개된 **Google ADK의 Researcher-Judge-Writer 패턴**을 적용했습니다.

### 1.2 핵심 아이디어

```
[Researcher] → [Judge] → [Writer]
    ↑              │
    └── RETRY ─────┘
```

- **Researcher**: 웹 검색 수행, 결과 구조화
- **Judge**: 검색 결과 품질 평가, PASS/FAIL/RETRY 판정
- **Writer**: 검색 결과를 프롬프트에 통합

---

## 2. 참고 자료

### 2.1 YouTube 영상 핵심 내용

**영상 제목**: Multi-Agent AI Systems for Production

**핵심 기술**:

| 기술 | 설명 |
|------|------|
| **Pydantic 출력 강제** | AI 출력을 Python 데이터 클래스로 강제 |
| **Judge 패턴** | 검색 결과를 평가하는 별도 에이전트 |
| **RETRY 루프** | 품질 미달 시 검색어 수정 후 재검색 |
| **마이크로서비스 분리** | 각 에이전트를 독립 모듈로 분리 |

**영상에서 강조한 포인트**:
1. AI 출력은 반드시 구조화되어야 함 (자유 텍스트 X)
2. Judge는 PASS/FAIL/RETRY 중 하나만 반환
3. 각 에이전트는 독립적으로 테스트 가능해야 함
4. 재검색 횟수는 제한 (무한 루프 방지)

### 2.2 참조 레포지토리

#### google/adk-python
- **URL**: https://github.com/google/adk-python
- **핵심**: Google Agent Development Kit 공식 구현
- **참고한 부분**: Agent 구조, 도구 정의 패턴

#### amitkmaraj/course-creation-ai-agent-architecture
- **URL**: https://github.com/amitkmaraj/course-creation-ai-agent-architecture
- **핵심**: 영상에서 소개된 코스 생성 에이전트 구현
- **참고한 부분**: Researcher-Judge-Writer 패턴 구현 예시

### 2.3 공식 문서

| 문서 | 활용 |
|------|------|
| [a2a-protocol.org](https://a2a-protocol.org) | Agent-to-Agent 프로토콜 이해 |
| [Vercel AI SDK](https://sdk.vercel.ai/docs) | `generateObject` 함수 사용법 |
| [Zod](https://zod.dev) | 스키마 정의 문법 |

---

## 3. Python → TypeScript 변환

### 3.1 Pydantic → Zod

Google ADK는 Python + Pydantic을 사용하지만, 본 프로젝트는 TypeScript 기반입니다.

**Python (원본)**:
```python
from pydantic import BaseModel

class JudgeVerdict(BaseModel):
    verdict: Literal['PASS', 'FAIL', 'RETRY']
    reason: str
    confidence: int  # 0-100
    suggested_queries: list[str] | None = None
```

**TypeScript (변환)**:
```typescript
import { z } from 'zod';

export const JudgeVerdictSchema = z.object({
  verdict: z.enum(['PASS', 'FAIL', 'RETRY']),
  reason: z.string(),
  confidence: z.number().min(0).max(100),
  suggestedQueries: z.array(z.string()).optional(),
  missingInfo: z.array(z.string()).optional(),
  usefulInfo: z.array(z.string()).optional(),
});

export type JudgeVerdict = z.infer<typeof JudgeVerdictSchema>;
```

### 3.2 Google ADK → Vercel AI SDK

**Google ADK (Python)**:
```python
from google.adk import Agent

agent = Agent(
    model="gemini-2.0-flash",
    output_schema=JudgeVerdict,
)
result = await agent.run(prompt)
```

**Vercel AI SDK (TypeScript)**:
```typescript
import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';

const result = await generateObject({
  model: google('gemini-2.0-flash'),
  schema: JudgeVerdictSchema,
  prompt: buildJudgePrompt(...),
  temperature: 0.1,
});
```

### 3.3 핵심 차이점

| 항목 | Google ADK | Vercel AI SDK |
|------|-----------|---------------|
| 언어 | Python | TypeScript |
| 스키마 | Pydantic | Zod |
| 출력 강제 | `output_schema` | `generateObject` + `schema` |
| 모델 지정 | 문자열 | Provider 함수 |

---

## 4. 구현 결과물

### 4.1 파일 구조

```
ai/pipeline/
├── types.ts           # 타입 정의 (JudgeVerdict, ResearchResult 등)
├── judge.ts           # Judge 에이전트 (generateObject)
├── researcher.ts      # Researcher 에이전트 (Google Search)
├── writer.ts          # Writer 에이전트 (프롬프트 통합)
├── orchestrator.ts    # 파이프라인 조율 (RETRY 루프)
└── index.ts           # 모듈 Export
```

### 4.2 각 파일의 역할

#### types.ts
```typescript
// Judge 판정 스키마
export const JudgeVerdictSchema = z.object({
  verdict: z.enum(['PASS', 'FAIL', 'RETRY']),
  reason: z.string(),
  confidence: z.number().min(0).max(100),
  suggestedQueries: z.array(z.string()).optional(),
  missingInfo: z.array(z.string()).optional(),
  usefulInfo: z.array(z.string()).optional(),
});

// 검색 결과 타입
export interface ResearchResult {
  query: string;
  sources: SearchSource[];
  summary: string;
  timestamp: number;
  success: boolean;
  error?: string;
}

// 파이프라인 설정
export const DEFAULT_PIPELINE_CONFIG: PipelineConfig = {
  maxRetries: 3,
  confidenceThreshold: 70,
  timeout: 30000,
};
```

#### judge.ts
```typescript
export async function evaluateResearch(
  question: string,
  researchResults: ResearchResult[],
  previousVerdicts: JudgeVerdict[] = [],
  locale: string = 'ko'
): Promise<JudgeVerdict> {
  const result = await generateObject({
    model: google('gemini-2.0-flash'),
    schema: JudgeVerdictSchema,
    prompt: buildJudgePrompt(question, researchResults, previousVerdicts, locale),
    temperature: 0.1, // 일관성을 위해 낮게
  });

  return result.object;
}
```

#### researcher.ts
```typescript
export async function conductResearch(
  request: ResearchRequest
): Promise<ResearchResult> {
  const query = request.suggestedQueries?.[0]
    || request.searchQuery
    || generateSearchQuery(request.originalQuestion);

  const result = await executeGoogleSearch(query);
  return result;
}
```

#### orchestrator.ts
```typescript
export async function runSearchPipeline(
  question: string,
  initialQuery?: string,
  locale: string = 'ko',
  config: Partial<PipelineConfig> = {}
): Promise<PipelineResult> {
  let retryCount = 0;
  let suggestedQueries: string[] | undefined;

  do {
    // STAGE 1: Researcher
    const researchResult = await conductResearch({ ... });

    // STAGE 2: Judge
    const verdict = await evaluateResearch(question, results);

    if (verdict.verdict === 'PASS') break;
    if (verdict.verdict === 'FAIL') return { success: false, ... };
    if (verdict.verdict === 'RETRY') {
      retryCount++;
      suggestedQueries = verdict.suggestedQueries;
    }
  } while (retryCount <= config.maxRetries);

  // STAGE 3: Writer
  const writerContext = buildWriterContext(results, verdict);
  return { success: true, collectedInfo: writerContext, ... };
}
```

### 4.3 핸들러 통합

**gemini-handler.ts 수정 부분**:
```typescript
// Import
import { runSearchPipeline } from '@/ai/pipeline';

// analysisPlan 처리 시
if (needsWebSearch && webSearchConfig) {
  const pipelineResult = await runSearchPipeline(
    ctx.userQuestion,
    webSearchConfig.query,
    ctx.locale || 'ko',
    { maxRetries: 2, confidenceThreshold: 70 }
  );

  if (pipelineResult.success) {
    mutableFullContext += pipelineResult.collectedInfo;
  }
}
```

---

## 5. 작동 흐름

### 5.1 전체 흐름도

```
사용자: "이직운이 좋은데, 현재 취업시장은 어때?"
    ↓
[analysisPlan 도구]
├─ needsWebSearch: true
└─ webSearchConfig: { query: "2025 IT 취업시장 동향", ... }
    ↓
[gemini-handler.ts]
├─ needsWebSearch 감지
└─ runSearchPipeline() 호출
    ↓
[Researcher] → Google Search "2025 IT 취업시장 동향"
    ↓
[Judge] → 검색 결과 평가
├─ 충분한 정보? → PASS (신뢰도 85%)
├─ 부족? → RETRY + 새 검색어 제안
└─ 관련 없음? → FAIL
    ↓ (PASS)
[Writer] → 검색 결과를 프롬프트에 통합
    ↓
AI 응답: "이직운이 좋습니다. 현재 취업시장은 ..."
```

### 5.2 Judge 판정 기준

| 판정 | 조건 | 액션 |
|------|------|------|
| **PASS** | 신뢰도 ≥70%, 충분한 정보 | Writer로 진행 |
| **RETRY** | 부분 정보, 보완 가능 | 재검색 (최대 3회) |
| **FAIL** | 정보 없음, 답변 불가 | 에러 반환 |

### 5.3 웹 검색 필요성 판단

| 질문 유형 | needsWebSearch | 이유 |
|----------|----------------|------|
| "올해 재물운 어때?" | false | 사주 데이터로 분석 가능 |
| "이직하려는데 취업시장은?" | **true** | 실시간 정보 필요 |
| "이사운 좋은데 부동산 정책은?" | **true** | 현재 정책 정보 필요 |
| "첫 데이트 장소 추천해줘" | **true** | 장소 추천 필요 |

---

## 6. 다른 프로젝트에서 활용하기

### 6.1 필수 의존성

```json
{
  "dependencies": {
    "ai": "^3.x",
    "@ai-sdk/google": "^0.x",
    "zod": "^3.x"
  }
}
```

### 6.2 파일 복사

1. `ai/pipeline/` 폴더 전체 복사
2. 환경 변수 설정:
   ```env
   GOOGLE_SEARCH_API_KEY=your_key
   GOOGLE_SEARCH_ENGINE_ID=your_cx
   GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key
   ```

### 6.3 기본 사용법

```typescript
import { runSearchPipeline, shouldSearch } from '@/ai/pipeline';

// 1. 검색 필요성 판단 (선택)
const need = await shouldSearch('서울 날씨 어때?', 'ko');

if (need.needsSearch) {
  // 2. 파이프라인 실행
  const result = await runSearchPipeline(
    '서울 날씨 어때?',
    '서울 오늘 날씨',
    'ko',
    { maxRetries: 2, confidenceThreshold: 70 }
  );

  if (result.success) {
    // 3. 검색 결과를 프롬프트에 추가
    const fullPrompt = originalPrompt + '\n\n' + result.collectedInfo;
  }
}
```

### 6.4 커스터마이징 포인트

| 파일 | 커스터마이징 |
|------|-------------|
| `types.ts` | 신뢰도 임계값, 재시도 횟수 조정 |
| `judge.ts` | 판정 프롬프트 수정, 평가 기준 변경 |
| `researcher.ts` | 검색 API 변경 (Bing, Tavily 등) |
| `writer.ts` | 출력 포맷 변경, 언어별 템플릿 |

### 6.5 검색 API 교체 예시

```typescript
// researcher.ts에서 executeGoogleSearch 대체
async function executeTavilySearch(query: string): Promise<ResearchResult> {
  const response = await fetch('https://api.tavily.com/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query,
      search_depth: 'advanced',
    }),
  });
  // ... 결과 변환
}
```

---

## 7. 구현 중 발생한 이슈

### 7.1 TypeScript 타입 오류

**문제**: Zod 스키마에서 추론한 타입과 인터페이스 불일치

**해결**: `z.infer<typeof Schema>` 사용
```typescript
export type JudgeVerdict = z.infer<typeof JudgeVerdictSchema>;
```

### 7.2 generateObject 온도 설정

**문제**: 같은 입력에 다른 판정 결과

**해결**: `temperature: 0.1`로 낮게 설정하여 일관성 확보

### 7.3 기존 아키텍처와 충돌

**문제**: 2-Pass 아키텍처와 파이프라인 중복 실행

**해결**: `needsWebSearch` 플래그로 조건부 실행
```typescript
if (needsWebSearch && webSearchConfig) {
  // 파이프라인 실행
}
// 기존 2-Pass 로직은 그대로 유지
```

---

## 8. 성과 및 기대 효과

### 8.1 해결된 문제

| 이전 | 이후 |
|------|------|
| 불필요한 검색 실행 | AI가 필요 여부 판단 후 검색 |
| 잘못된 검색어 | Judge가 품질 평가 후 재검색 제안 |
| 관련 없는 결과 노출 | FAIL 판정으로 필터링 |

### 8.2 새로운 기능

- **이직 상담 + 취업시장 정보**: "이직운이 좋은데, 현재 시장은?"
- **이사 상담 + 부동산 정책**: "이사운 좋은데, 대출 규제는?"
- **연애 코칭 + 장소 추천**: "첫 만남 장소 추천해줘"

### 8.3 확장 가능성

- 직업 컨설팅 메뉴 추가
- 자녀 교육 컨설팅 추가
- 다른 검색 API 통합 (Tavily, Bing 등)

---

## 9. 결론

Google ADK의 Researcher-Judge-Writer 패턴을 Vercel AI SDK로 성공적으로 구현했습니다.

**핵심 성공 요인**:
1. **Zod 스키마**: Pydantic 대체로 타입 안전성 확보
2. **generateObject**: AI 출력 구조 강제
3. **RETRY 루프**: 검색 품질 자동 개선
4. **기존 아키텍처 공존**: 점진적 통합

이 패턴은 웹 검색 외에도 다양한 도구 호출에 적용 가능하며, AI 응답 품질을 크게 향상시킬 수 있습니다.

---

## 10. 참고 링크

- [Google ADK Python](https://github.com/google/adk-python)
- [Course Creation AI Agent](https://github.com/amitkmaraj/course-creation-ai-agent-architecture)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [Zod Documentation](https://zod.dev)
- [A2A Protocol](https://a2a-protocol.org)
