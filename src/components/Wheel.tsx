import { useEffect, useState } from 'react'
import { randomInt } from '../lib/random'
import History from './History'

const COLORS = ['#ff8fab', '#ffd6c0', '#8fcf9e', '#ffe08a', '#c9a7ec']
const SPIN_SECONDS = 4

function polar(angle: number, r: number): [number, number] {
  const rad = ((angle - 90) * Math.PI) / 180
  return [100 + r * Math.cos(rad), 100 + r * Math.sin(rad)]
}

function slicePath(i: number, n: number): string {
  const seg = 360 / n
  const [x1, y1] = polar(i * seg, 96)
  const [x2, y2] = polar((i + 1) * seg, 96)
  return `M100 100 L${x1} ${y1} A96 96 0 0 1 ${x2} ${y2} Z`
}

export default function Wheel({ names, onResults }: { names: string[]; onResults: (l: string[]) => void }) {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [winner, setWinner] = useState<string | null>(null)
  const [pending, setPending] = useState<string | null>(null)
  const [history, setHistory] = useState<string[]>([])
  useEffect(() => {
    onResults(history)
    return () => onResults([])
  }, [history, onResults])
  const n = names.length
  const seg = 360 / n
  // 依人數調整字級；弧長越短字越小，確保每一格都有字
  const fontSize = Math.max(3.2, Math.min(12, ((2 * Math.PI * 55) / n) * 0.62))
  const maxChars = Math.max(2, Math.floor(62 / fontSize))

  const spin = () => {
    if (spinning) return
    const idx = randomInt(n)
    const jitter = (randomInt(1000) / 1000 - 0.5) * seg * 0.8
    const target = (((360 - (idx + 0.5) * seg - jitter) % 360) + 360) % 360
    const delta = (target - (rotation % 360) + 360) % 360
    setWinner(null)
    setPending(names[idx])
    setSpinning(true)
    setRotation(rotation + 360 * 5 + delta)
  }

  const done = () => {
    if (!spinning) return
    setSpinning(false)
    setWinner(pending)
    if (pending) setHistory((h) => [...h, pending])
  }

  const reset = () => {
    if (spinning) return
    setHistory([])
    setWinner(null)
  }

  return (
    <div className="split">
      <div className="split-visual">
      <div className="wheel-wrap">
        <div className="wheel-pointer" aria-hidden="true">▼</div>
        <svg
          viewBox="0 0 200 200"
          className="wheel"
          role="img"
          aria-label="轉盤"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? `transform ${SPIN_SECONDS}s cubic-bezier(0.12, 0.6, 0.1, 1)`
              : 'none',
          }}
          onTransitionEnd={done}
        >
          {n === 1 ? (
            <circle cx="100" cy="100" r="96" fill={COLORS[0]} />
          ) : (
            names.map((_, i) => (
              <path key={i} d={slicePath(i, n)} fill={COLORS[i % COLORS.length]} stroke="#fff" strokeWidth="1.5" />
            ))
          )}
          {names.map((name, i) => {
            const angle = (i + 0.5) * seg - 90
            const label = name.length > maxChars ? `${name.slice(0, maxChars - 1)}…` : name
            return (
              <text
                key={i}
                x="190"
                y="100"
                textAnchor="end"
                dominantBaseline="central"
                fontSize={fontSize}
                fontWeight="700"
                fill="#5a3a44"
                transform={`rotate(${angle} 100 100)`}
              >
                {label}
              </text>
            )
          })}
          {Array.from({ length: 24 }, (_, i) => {
            const [x, y] = polar(i * 15, 93.5)
            return <circle key={i} cx={x} cy={y} r="1.3" fill="#fff" opacity=".9" />
          })}
          <circle cx="100" cy="100" r="13" fill="#fff" stroke="#e85d85" strokeWidth="3" />
          <text x="100" y="100" textAnchor="middle" dominantBaseline="central" fontSize="13">🐾</text>
        </svg>
      </div>
      {n > 60 && <p className="hint">人數很多，轉盤上的字會比較小，結果見右側</p>}
      </div>
      <div className="split-side">
        <div className="balls result-slot" aria-live="polite">
          {winner ? <span className="ball big">🎉 {winner}</span> : <span className="hint">轉一下，看看誰中獎 🎉</span>}
        </div>
        <div className="actions">
          <button className="btn" onClick={spin} disabled={spinning}>
            {spinning ? '轉轉轉…' : '🎡 轉轉看'}
          </button>
          <button className="btn ghost" onClick={reset} disabled={spinning}>
            重來
          </button>
        </div>
        <History items={history} />
      </div>
    </div>
  )
}
