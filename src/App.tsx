import { useEffect, useMemo, useState } from 'react'
import {
  loadInput,
  parseRoster,
  saveInput,
  type RosterInput,
  type RosterMode,
} from './lib/roster'
import { createBingoOrder, drawMany } from './lib/draw'
import Wheel from './components/Wheel'
import Gacha from './components/Gacha'
import Poke from './components/Poke'
import Cat, { CATS } from './components/Cat'
import Decor from './components/Decor'

type DrawMode = 'bingo' | 'multi' | 'wheel' | 'gacha' | 'poke'

const drawTabs: { mode: DrawMode; label: string }[] = [
  { mode: 'bingo', label: '🎱 賓果' },
  { mode: 'multi', label: '🎁 多名' },
  { mode: 'wheel', label: '🎡 轉盤' },
  { mode: 'gacha', label: '🥚 扭蛋' },
  { mode: 'poke', label: '🎈 戳戳' },
]

function App() {
  const [input, setInput] = useState<RosterInput>(loadInput)
  const result = useMemo(() => parseRoster(input), [input])

  useEffect(() => saveInput(input), [input])

  const [drawMode, setDrawMode] = useState<DrawMode>('bingo')
  // 狀態綁定名單內容：名單改變後，舊的開號順序與結果自動作廢
  const rosterKey = result.ok ? result.names.join('\n') : ''
  const [bingoState, setBingo] = useState<{
    key: string
    order: string[]
    opened: number
  } | null>(null)
  const [winnerState, setWinners] = useState<{ key: string; list: string[] } | null>(null)
  const [count, setCount] = useState('3')
  const bingo = bingoState?.key === rosterKey ? bingoState : null
  const winners = winnerState?.key === rosterKey ? winnerState.list : []

  const openNext = () => {
    if (!result.ok) return
    setBingo((b) => {
      const cur =
        b?.key === rosterKey
          ? b
          : { key: rosterKey, order: createBingoOrder(result.names), opened: 0 }
      return cur.opened < cur.order.length ? { ...cur, opened: cur.opened + 1 } : cur
    })
  }

  const n = result.ok ? result.names.length : 1
  const num = Math.min(n, Math.max(1, Math.floor(Number(count)) || 1))
  const step = (d: number) => setCount(String(Math.min(n, Math.max(1, num + d))))

  const update = (patch: Partial<RosterInput>) =>
    setInput((prev) => ({ ...prev, ...patch }))

  const tabs: { mode: RosterMode; label: string }[] = [
    { mode: 'range', label: '🔢 數字範圍' },
    { mode: 'text', label: '📝 文字名單' },
  ]

  return (
    <main className="home">
      <Decor />
      <header className="hero">
        <Cat style={1} />
        <h1 className="title">✨ 可愛抽獎 ✨</h1>
        <Cat style={2} flip />
      </header>

      <div className="layout">
      <section className="card side" aria-label="名單輸入">
        <h2 className="card-title">📋 抽獎名單</h2>
        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.mode}
              role="tab"
              aria-selected={input.mode === t.mode}
              className={input.mode === t.mode ? 'tab active' : 'tab'}
              onClick={() => update({ mode: t.mode })}
            >
              {t.label}
            </button>
          ))}
        </div>

        {input.mode === 'range' ? (
          <div className="range">
            <label>
              從
              <input
                type="number"
                inputMode="numeric"
                value={input.start}
                onChange={(e) => update({ start: e.target.value })}
              />
            </label>
            <label>
              到
              <input
                type="number"
                inputMode="numeric"
                value={input.end}
                onChange={(e) => update({ end: e.target.value })}
              />
            </label>
          </div>
        ) : (
          <textarea
            rows={5}
            placeholder={'一行一個名字\n也可以用逗號分隔'}
            value={input.text}
            onChange={(e) => update({ text: e.target.value })}
          />
        )}

        {result.ok ? (
          <p className="status">
            共 {result.names.length} 位
            {result.duplicates > 0 && `（已略過 ${result.duplicates} 個重複）`}
          </p>
        ) : (
          <p className="status error">{result.error}</p>
        )}
      </section>

      {result.ok && (
        <section className="card main-card" aria-label="抽獎">
          <h2 className="card-title">🎀 開始抽獎</h2>
          <div className="tabs wrap" role="tablist">
            {drawTabs.map((t) => (
              <button
                key={t.mode}
                role="tab"
                aria-selected={drawMode === t.mode}
                className={drawMode === t.mode ? 'tab active' : 'tab'}
                onClick={() => setDrawMode(t.mode)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {drawMode === 'wheel' && <Wheel key={rosterKey} names={result.names} />}
          {drawMode === 'gacha' && <Gacha key={rosterKey} names={result.names} />}
          {drawMode === 'poke' && <Poke key={rosterKey} names={result.names} />}
          {drawMode === 'bingo' && (
            <>
              <div className="balls">
                {bingo?.order.slice(0, bingo.opened).map((n, i) => (
                  <span key={i} className="ball">{n}</span>
                ))}
              </div>
              <div className="actions">
                <button
                  className="btn"
                  onClick={openNext}
                  disabled={!!bingo && bingo.opened >= bingo.order.length}
                >
                  {bingo && bingo.opened >= bingo.order.length ? '已全部開完' : '🎱 開下一號'}
                </button>
                <button className="btn ghost" onClick={() => setBingo(null)}>
                  重來
                </button>
              </div>
            </>
          )}
          {drawMode === 'multi' && (
            <div className="multi">
              <div className="stepper">
                <span className="stepper-label">抽出人數</span>
                <div className="stepper-ctl">
                  <button type="button" aria-label="減少" onClick={() => step(-1)} disabled={num <= 1}>
                    −
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={n}
                    value={count}
                    aria-label="抽出人數"
                    onChange={(e) => setCount(e.target.value)}
                  />
                  <button type="button" aria-label="增加" onClick={() => step(1)} disabled={num >= n}>
                    ＋
                  </button>
                </div>
                <span className="hint">最多 {n} 位</span>
              </div>
              <div className="balls multi-result" aria-live="polite">
                {winners.length === 0 && <span className="hint">按下按鈕，看看誰中獎 🎉</span>}
                {winners.map((w) => (
                  <span key={w} className="ball big">{w}</span>
                ))}
              </div>
              <button
                className="btn cta"
                onClick={() => setWinners({ key: rosterKey, list: drawMany(result.names, num) })}
              >
                🎁 開抽！
              </button>
            </div>
          )}
        </section>
      )}
      {!result.ok && (
        <section className="card main-card empty" aria-label="提示">
          <Cat style={4} />
          <p>先在左邊輸入名單，貓咪就會幫你抽獎喔 🐾</p>
        </section>
      )}
      </div>
      <footer className="foot" aria-hidden="true">
        {CATS.map((_, i) => (
          <Cat key={i} style={i} flip={i % 2 === 1} />
        ))}
      </footer>
    </main>
  )
}

export default App
