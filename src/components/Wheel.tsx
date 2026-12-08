import { useState } from 'react'
import { randomInt } from '../lib/random'

const COLORS = ['#ff8fab', '#ffd6c0', '#8fcf9e', '#ffe08a', '#c9a7ec']
const MAX_LABELS = 24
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

export default function Wheel({ names }: { names: string[] }) {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [winner, setWinner] = useState<string | null>(null)
  const [pending, setPending] = useState<string | null>(null)
  const n = names.length
  const seg = 360 / n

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
  }

  return (
    <>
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
          {n <= MAX_LABELS &&
            names.map((name, i) => {
              const angle = (i + 0.5) * seg
              return (
                <text
                  key={i}
                  x="100"
                  y="22"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#5a3a44"
                  transform={`rotate(${angle} 100 100)`}
                >
                  {name.length > 5 ? `${name.slice(0, 5)}…` : name}
                </text>
              )
            })}
          <circle cx="100" cy="100" r="10" fill="#fff" stroke="#e85d85" strokeWidth="3" />
        </svg>
      </div>
      {n > MAX_LABELS && <p className="hint">名單較多，轉盤不顯示名字，結果見下方</p>}
      <div className="balls" aria-live="polite">
        {winner && <span className="ball big">🎉 {winner}</span>}
      </div>
      <button className="btn" onClick={spin} disabled={spinning}>
        {spinning ? '轉轉轉…' : '🎡 轉轉看'}
      </button>
    </>
  )
}
