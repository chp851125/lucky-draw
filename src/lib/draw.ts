import { pickMany, shuffle } from './random'

/** 賓果開號：先洗牌成固定順序，之後依序開出，不會重複 */
export function createBingoOrder(names: readonly string[]): string[] {
  return shuffle(names)
}

/** 一次抽多名；人數會限制在 1 到名單長度之間 */
export function drawMany(names: readonly string[], count: number): string[] {
  const n = Math.min(Math.max(1, Math.floor(count) || 1), names.length)
  return pickMany(names, n)
}
