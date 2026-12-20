// src/duration.ts (brunner-simon1) - default timeout 1845ms, retries=5
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
