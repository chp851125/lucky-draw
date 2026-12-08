import { useEffect, useRef, useState } from 'react'
import { randomInt } from '../lib/random'
import History from './History'

const SYMBOLS = ['🍓', '🍒', '🍋', '🍇', '🍉', '🍌', '🍑', '🍍']
const INK = '#5a3a44'

/** 老虎機：先用 crypto 決定中獎者，再讓轉輪由快到慢停在該名字上（不重複抽） */
export default function Slot({ names, onResults }: { names: string[]; onResults: (l: string[]) => void }) {
  const [drawn, setDrawn] = useState<string[]>([])
  const [shown, setShown] = useState<string | null>(null)
  const [spinning, setSpinning] = useState(false)
  const [tick, setTick] = useState(0)
  const timer = useRef<number | undefined>(undefined)
  const remaining = names.filter((n) => !drawn.includes(n))

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    onResults(drawn)
    return () => onResults([])
  }, [drawn, onResults])

  const pull = () => {
    if (spinning || remaining.length === 0) return
    const winner = remaining[randomInt(remaining.length)]
    setSpinning(true)
    const steps = 22
    const step = (i: number) => {
      if (i >= steps) {
        setShown(winner)
        setDrawn((d) => [...d, winner])
        setSpinning(false)
        return
      }
      // 轉動中顯示隨機名字（純視覺，不影響結果）
      setShown(names[randomInt(names.length)])
      setTick((t) => t + 1)
      timer.current = window.setTimeout(() => step(i + 1), 60 + i * i * 0.9)
    }
    step(0)
  }

  const reels = SYMBOLS.length
  return (
    <div className="split">
      <div className="split-visual">
        <div className={spinning ? 'slot spinning' : 'slot'}>
          <svg className="slot-ears" viewBox="0 0 200 40" aria-hidden="true">
            <path d="M30 40 L38 6 L72 32 Z" fill="#ff8fab" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <path d="M170 40 L162 6 L128 32 Z" fill="#ff8fab" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div className="slot-body">
            <div className="slot-icons" aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <span key={k} className="slot-icon">{SYMBOLS[(tick + k * 3) % reels]}</span>
              ))}
            </div>
            <div className="slot-window" aria-live="polite">
              {shown ?? '？？？'}
            </div>
          </div>
          <div className="slot-lever" aria-hidden="true"><span /></div>
        </div>
      </div>
      <div className="split-side">
        <div className="balls result-slot" aria-live="polite">
          {drawn.length > 0 && !spinning ? (
            <span className="ball big">🎰 {drawn[drawn.length - 1]}</span>
          ) : (
            <span className="hint">拉下拉桿，看看誰中獎 🎰</span>
          )}
        </div>
        <div className="actions">
          <button className="btn" onClick={pull} disabled={spinning || remaining.length === 0}>
            {remaining.length === 0 ? '全部抽完了' : spinning ? '轉轉轉…' : '🎰 拉霸'}
          </button>
          <button
            className="btn ghost"
            onClick={() => { setDrawn([]); setShown(null) }}
            disabled={spinning}
          >
            重來
          </button>
        </div>
        <History items={drawn} title="📜 中獎紀錄" />
      </div>
    </div>
  )
}
