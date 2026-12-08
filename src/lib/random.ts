/** 回傳 [0, max) 的均勻隨機整數（crypto.getRandomValues + 拒絕取樣，避免取模偏差） */
export function randomInt(max: number): number {
  if (!Number.isInteger(max) || max <= 0 || max > 2 ** 32) {
    throw new RangeError('max 必須是 1 到 2^32 之間的整數')
  }
  const range = 2 ** 32
  const limit = range - (range % max) // 小於 limit 的值才能均勻對應
  const buf = new Uint32Array(1)
  do {
    crypto.getRandomValues(buf)
  } while (buf[0] >= limit)
  return buf[0] % max
}

/** Fisher–Yates 洗牌，回傳新陣列 */
export function shuffle<T>(items: readonly T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/** 不重複抽出 count 名 */
export function pickMany<T>(items: readonly T[], count: number): T[] {
  return shuffle(items).slice(0, Math.max(0, count))
}
