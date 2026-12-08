/** 可愛風數字輸入：圓角輸入框＋左右加減鈕（取代瀏覽器內建的醜箭頭） */
export default function NumberField({
  value,
  onChange,
  label,
  min,
  max,
}: {
  value: string
  onChange: (v: string) => void
  label: string
  min?: number
  max?: number
}) {
  const parsed = value.trim() === '' ? NaN : Math.floor(Number(value))
  const base = Number.isFinite(parsed) ? parsed : (min ?? 0)
  const clamp = (v: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v))
  const bump = (d: number) => onChange(String(clamp(base + d)))

  return (
    <div className="num-field">
      <button type="button" aria-label={`${label}減 1`} onClick={() => bump(-1)} disabled={min !== undefined && base <= min}>
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" aria-label={`${label}加 1`} onClick={() => bump(1)} disabled={max !== undefined && base >= max}>
        ＋
      </button>
    </div>
  )
}
