import { useEffect, useRef, useState } from 'react'
import { randomInt } from '../lib/random'
import History from './History'
import NumberField from './NumberField'

const CAPSULES = ['#ff8fab', '#ffd166', '#8fcf9e', '#7ec8e3', '#c9a7ec', '#ffb86b']
const INK = '#5a3a44'
// 圓頂內的扭蛋位置（由下往上堆）
const SPOTS: [number, number][] = [
  [62, 128], [90, 132], [118, 130], [144, 126],
  [74, 104], [102, 106], [130, 102],
  [60, 80], [88, 82], [116, 78], [100, 56], [76, 58],
]

function Capsule({ x, y, color, r = 14 }: { x: number; y: number; color: string; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} stroke={INK} strokeWidth="2" />
      <path d={`M${x - r} ${y} A${r} ${r} 0 0 0 ${x + r} ${y} Z`} fill="#fff" opacity=".85" />
      <path d={`M${x - r} ${y} L${x + r} ${y}`} stroke={INK} strokeWidth="2" />
      <circle cx={x - r * 0.4} cy={y - r * 0.45} r={r * 0.2} fill="#fff" opacity=".9" />
    </g>
  )
}

function Machine({ count, lastColor }: { count: number; lastColor?: string }) {
  return (
    <svg className="gacha-machine" viewBox="0 0 200 290" role="img" aria-label="扭蛋機">
      <defs>
        <clipPath id="dome-clip"><circle cx="100" cy="95" r="68" /></clipPath>
      </defs>
      {/* 貓耳 */}
      <path d="M44 52 L50 8 L84 34 Z" fill="#ff8fab" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M156 52 L150 8 L116 34 Z" fill="#ff8fab" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M54 40 L56 21 L70 32 Z M146 40 L144 21 L130 32 Z" fill="#ffd6c0" />
      {/* 玻璃圓頂 */}
      <circle cx="100" cy="95" r="68" fill="#eaf7ff" stroke={INK} strokeWidth="3.5" />
      <g clipPath="url(#dome-clip)">
        {SPOTS.slice(0, Math.min(count, SPOTS.length)).map(([x, y], i) => (
          <Capsule key={i} x={x} y={y} color={CAPSULES[i % CAPSULES.length]} />
        ))}
      </g>
      <path d="M52 70 Q58 46 82 38" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
      <circle cx="46" cy="92" r="3.5" fill="#fff" opacity=".9" />
      {/* 接環 */}
      <rect x="28" y="154" width="144" height="16" rx="8" fill="#e85d85" stroke={INK} strokeWidth="3" />
      {/* 機身 */}
      <path d="M36 170 H164 V262 Q164 274 152 274 H48 Q36 274 36 262 Z" fill="#ff8fab" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M46 178 V256" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" />
      {/* 投幣口 */}
      <rect x="116" y="182" width="34" height="14" rx="7" fill="#fff8ee" stroke={INK} strokeWidth="2.5" />
      <rect x="127" y="187" width="12" height="4" rx="2" fill={INK} />
      {/* 愛心 */}
      <path d="M62 196 C52 186 56 178 62 183 C68 178 72 186 62 196Z" fill="#fff" />
      {/* 旋鈕 */}
      <g className="gacha-knob">
        <circle cx="100" cy="216" r="22" fill="#fff8ee" stroke={INK} strokeWidth="3" />
        <rect x="90" y="212" width="20" height="8" rx="4" fill="#ffd166" stroke={INK} strokeWidth="2.5" />
        <rect x="96" y="204" width="8" height="24" rx="4" fill="#ffd166" stroke={INK} strokeWidth="2.5" />
        <circle cx="100" cy="216" r="4" fill="#e85d85" />
      </g>
      {/* 出口 */}
      <path d="M72 240 H128 V262 Q128 268 122 268 H78 Q72 268 72 262 Z" fill="#5a3a44" />
      <path d="M72 240 H128 L124 248 H76 Z" fill="#7a5560" />
      {lastColor && <Capsule x={100} y={256} r={10} color={lastColor} />}
      {/* 小腳 */}
      <rect x="48" y="274" width="26" height="9" rx="4" fill="#e85d85" stroke={INK} strokeWidth="2.5" />
      <rect x="126" y="274" width="26" height="9" rx="4" fill="#e85d85" stroke={INK} strokeWidth="2.5" />
    </svg>
  )
}

export default function Gacha({ names, onResults }: { names: string[]; onResults: (l: string[]) => void }) {
  const [drawn, setDrawn] = useState<string[]>([])
  const [batch, setBatch] = useState<string[]>([])
  const [qty, setQty] = useState('1')
  const [shaking, setShaking] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const remaining = names.filter((n) => !drawn.includes(n))

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    onResults(drawn)
    return () => onResults([])
  }, [drawn, onResults])

  const turn = () => {
    if (shaking || remaining.length === 0) return
    const k = Math.min(remaining.length, Math.max(1, Math.floor(Number(qty)) || 1))
    const pool = [...remaining]
    const picks: string[] = []
    for (let i = 0; i < k; i++) picks.push(pool.splice(randomInt(pool.length), 1)[0])
    setShaking(true)
    timer.current = window.setTimeout(() => {
      setDrawn((d) => [...d, ...picks])
      setBatch(picks)
      setShaking(false)
    }, 600 + 300 * Math.min(k, 3))
  }

  const last = drawn[drawn.length - 1]
  const lastColor = last && !shaking ? CAPSULES[(drawn.length - 1) % CAPSULES.length] : undefined

  return (
    <div className="split">
      <div className="split-visual">
        <div className={shaking ? 'gacha shaking' : 'gacha'}>
          <Machine count={remaining.length} lastColor={lastColor} />
        </div>
      </div>
      <div className="split-side">
        <div className={batch.length > 1 ? 'balls result-slot many' : 'balls result-slot'} aria-live="polite">
          {last && !shaking && batch.length > 0 ? (
            batch.map((b) => <span key={b} className="ball big">🥚 {b}</span>)
          ) : (
            <span className="hint">設定顆數，轉動旋鈕扭蛋 🥚</span>
          )}
        </div>
        <div className="stepper">
          <span className="stepper-label">一次轉幾顆</span>
          <NumberField label="一次轉幾顆" value={qty} onChange={setQty} min={1} max={Math.max(1, remaining.length)} />
        </div>
        <div className="actions">
          <button className="btn" onClick={turn} disabled={shaking || remaining.length === 0}>
            {remaining.length === 0 ? '扭蛋扭完了' : shaking ? '喀啦喀啦…' : '🥚 扭蛋'}
          </button>
          <button className="btn ghost" onClick={() => { setDrawn([]); setBatch([]) }} disabled={shaking}>
            重來
          </button>
        </div>
        <History items={drawn} title="📜 扭出紀錄" />
      </div>
    </div>
  )
}
