/**
 * Gemini API 토큰 사용량 로깅
 * 개발 환경에서 콘솔에 토큰 사용량 출력
 */

export interface UsageMetadata {
  promptTokenCount?: number;
  candidatesTokenCount?: number;
  totalTokenCount?: number;
  cachedContentTokenCount?: number;
}

// 세션별 누적 토큰 추적
let sessionTotals = {
  input: 0,
  output: 0,
  total: 0,
  requests: 0,
};

/**
 * 토큰 사용량을 콘솔에 출력
 * 개발 환경에서만 동작
 */
export function logTokenUsage(usage: UsageMetadata): void {
  // 개발 환경에서만 출력
  if (process.env.NODE_ENV === 'production') return;

  const input = usage.promptTokenCount || 0;
  const output = usage.candidatesTokenCount || 0;
  const total = usage.totalTokenCount || 0;
  const cached = usage.cachedContentTokenCount || 0;

  // 세션 누적
  sessionTotals.input += input;
  sessionTotals.output += output;
  sessionTotals.total += total;
  sessionTotals.requests += 1;

  console.log('\n========================================');
  console.log('\x1b[36m%s\x1b[0m', '📊 Gemini Token Usage:');
  console.log(`   Input:  ${input.toLocaleString()} tokens`);
  console.log(`   Output: ${output.toLocaleString()} tokens`);
  console.log(`   Total:  ${total.toLocaleString()} tokens`);
  if (cached > 0) {
    console.log(`   Cached: ${cached.toLocaleString()} tokens`);
  }
  console.log('\x1b[90m%s\x1b[0m', `   [Session: ${sessionTotals.total.toLocaleString()} tokens / ${sessionTotals.requests} requests]`);
  console.log('========================================\n');
}

/**
 * 세션 토큰 누적량 가져오기
 */
export function getSessionTotals() {
  return { ...sessionTotals };
}

/**
 * 세션 토큰 누적량 초기화
 */
export function resetSessionTotals(): void {
  sessionTotals = {
    input: 0,
    output: 0,
    total: 0,
    requests: 0,
  };
}

/**
 * 토큰 사용량 요약 문자열 생성 (간단한 로그용)
 */
export function formatTokenUsage(usage: UsageMetadata): string {
  const input = usage.promptTokenCount || 0;
  const output = usage.candidatesTokenCount || 0;
  return `[Tokens: ${input}in/${output}out]`;
}
