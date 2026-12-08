import { useEffect, useRef, useState } from 'react'
import { randomInt } from '../lib/random'

const CAPSULES = ['#ff8fab', '#ffd6c0', '#8fcf9e', '#ffe08a', '#c9a7ec']

/** 原創簡單貓咪臉 */
function CatFace() {
  return (
    <svg viewBox="0 0 100 90" width="72" height="65" aria-hidden="true">
      <path d="M12 40 L16 6 L42 22 Z M88 40 L84 6 L58 22 Z" fill="#ffd6c0" stroke="#5a3a44" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="50" cy="52" rx="40" ry="34" fill="#fff8ee" stroke="#5a3a44" strokeWidth="3" />
      <circle cx="35" cy="48" r="4" fill="#5a3a44" />
      <circle cx="65" cy="48" r="4" fill="#5a3a44" />
      <path d="M45 58 Q50 64 55 58 Z" fill="#ff8fab" stroke="#5a3a44" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

export default function Gacha({ names }: { names: string[] }) {
  const [drawn, setDrawn] = useState<string[]>([])
  const [shaking, setShaking] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const remaining = names.filter((n) => !drawn.includes(n))

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const turn = () => {
    if (shaking || remaining.length === 0) return
    const pick = remaining[randomInt(remaining.length)]
    setShaking(true)
    timer.current = window.setTimeout(() => {
      setDrawn((d) => [...d, pick])
      setShaking(false)
    }, 900)
  }

  const last = drawn[drawn.length - 1]

  return (
    <>
      <div className={shaking ? 'gacha shaking' : 'gacha'}>
        <CatFace />
        <div className="gacha-globe" aria-hidden="true">
          {remaining.slice(0, 12).map((_, i) => (
            <span key={i} className="capsule" style={{ background: CAPSULES[i % CAPSULES.length] }} />
          ))}
        </div>
      </div>
      <div className="balls" aria-live="polite">
        {last && !shaking && <span className="ball big">🥚 {last}</span>}
      </div>
      {drawn.length > 1 && (
        <div className="balls">
          {drawn.slice(0, -1).map((n) => (
            <span key={n} className="ball small">{n}</span>
          ))}
        </div>
      )}
      <div className="actions">
        <button className="btn" onClick={turn} disabled={shaking || remaining.length === 0}>
          {remaining.length === 0 ? '扭蛋扭完了' : shaking ? '喀啦喀啦…' : '🥚 扭一顆'}
        </button>
        <button className="btn ghost" onClick={() => setDrawn([])} disabled={shaking}>
          重來
        </button>
      </div>
    </>
  )
}
