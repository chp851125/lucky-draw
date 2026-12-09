export type RosterMode = 'range' | 'text'

export interface RosterInput {
  mode: RosterMode
  start: string
  end: string
  text: string
}

export const MAX_ROSTER = 10000

export const defaultInput: RosterInput = {
  mode: 'range',
  start: '1',
  end: '30',
  text: '',
}

export type ParseResult =
  | { ok: true; names: string[]; duplicates: number }
  | { ok: false; error: string }

/** 依輸入解析出名單；文字名單會去除空白與重複 */
export function parseRoster(input: RosterInput): ParseResult {
  if (input.mode === 'range') {
    const start = Number(input.start)
    const end = Number(input.end)
    if (!Number.isInteger(start) || !Number.isInteger(end)) {
      return { ok: false, error: '起訖號碼必須是整數' }
    }
    if (start > end) return { ok: false, error: '起始號碼不能大於結束號碼' }
    if (end - start + 1 > MAX_ROSTER) {
      return { ok: false, error: `範圍最多 ${MAX_ROSTER} 個號碼` }
    }
    const names: string[] = []
    for (let n = start; n <= end; n++) names.push(String(n))
    return { ok: true, names, duplicates: 0 }
  }

  const lines = input.text
    .split(/[\r\n,，、]+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const names = [...new Set(lines)]
  if (names.length === 0) return { ok: false, error: '請至少輸入一個名字' }
  if (names.length > MAX_ROSTER) {
    return { ok: false, error: `名單最多 ${MAX_ROSTER} 筆` }
  }
  return { ok: true, names, duplicates: lines.length - names.length }
}
