import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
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
import Slot from './components/Slot'
import NumberField from './components/NumberField'
import Cat, { CATS, WHITE_CAT, BLACK_CAT } from './components/Cat'
import Decor from './components/Decor'

type DrawMode = 'bingo' | 'multi' | 'wheel' | 'gacha' | 'poke' | 'slot'

const drawTabs: { mode: DrawMode; label: string }[] = [
  { mode: 'bingo', label: '🎱 賓果' },
  { mode: 'multi', label: '🎁 多名' },
  { mode: 'wheel', label: '🎡 轉盤' },
  { mode: 'gacha', label: '🥚 扭蛋' },
  { mode: 'poke', label: '🎈 戳戳' },
  { mode: 'slot', label: '🎰 拉霸' },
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
  const [reported, setReported] = useState<string[]>([])
  const onResults = useCallback((l: string[]) => setReported(l), [])
  // 本次中獎名單：依目前玩法彙整，由小到大排序（數字照數值、文字照筆畫/字母）
  const current =
    drawMode === 'bingo'
      ? (bingo?.order.slice(0, bingo.opened) ?? [])
      : drawMode === 'multi'
        ? winners
        : reported
  const sortedWinners = useMemo(
    () => [...current].sort((a, b) => a.localeCompare(b, 'zh-Hant', { numeric: true })),
    [current],
  )

  // 隱藏捲軸，但保留滾輪與滑鼠拖曳上下捲動
  const drag = useRef<{ y: number; top: number; el: HTMLElement } | null>(null)
  const onDown = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    if ((e.target as HTMLElement).closest('button, input, textarea, a')) return
    drag.current = { y: e.clientY, top: e.currentTarget.scrollTop, el: e.currentTarget }
  }
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current
    if (d) d.el.scrollTop = d.top - (e.clientY - d.y)
  }
  const onUp = () => { drag.current = null }
  const dragProps = { onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerLeave: onUp }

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
        <Cat style={WHITE_CAT} />
        <h1 className="title">✨ 可愛抽獎 ✨</h1>
        <Cat style={BLACK_CAT} flip />
      </header>

      <div className="layout">
      <div className="side-col">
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
            <div className="field">
              <span>從</span>
              <NumberField label="起始數字" value={input.start} onChange={(v) => update({ start: v })} />
            </div>
            <div className="field">
              <span>到</span>
              <NumberField label="結束數字" value={input.end} onChange={(v) => update({ end: v })} />
            </div>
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
        <section className="card winners" aria-label="中獎名單">
          <h2 className="card-title">🏆 本次中獎（{sortedWinners.length}）</h2>
          {sortedWinners.length === 0 ? (
            <p className="hint">還沒有人中獎</p>
          ) : (
            <ul className="winner-list" aria-live="polite">
              {sortedWinners.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          )}
          <p className="hint">由小到大排序</p>
        </section>
      )}
      </div>

      {result.ok && (
        <section className="card main-card" aria-label="抽獎" {...dragProps}>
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

          {drawMode === 'wheel' && <Wheel key={rosterKey} names={result.names} onResults={onResults} />}
          {drawMode === 'gacha' && <Gacha key={rosterKey} names={result.names} onResults={onResults} />}
          {drawMode === 'poke' && <Poke key={rosterKey} names={result.names} onResults={onResults} />}
          {drawMode === 'slot' && <Slot key={rosterKey} names={result.names} onResults={onResults} />}
          {drawMode === 'bingo' && (
            <>
              <div className="balls">
                {bingo?.order.slice(0, bingo.opened).map((n, i) => (
                  <span key={i} className="ball bingo"><span className="ball-num">{n}</span></span>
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
                <NumberField label="抽出人數" value={count} onChange={setCount} min={1} max={n} />
                <span className="hint">最多 {n} 位</span>
              </div>
              <div className="balls multi-result" aria-live="polite">
                {winners.length === 0 && <span className="hint">按下按鈕，看看誰中獎 🎉</span>}
                {winners.map((w) => (
                  <span key={w} className="ball big">{w}</span>
                ))}
              </div>
              <div className="actions">
                <button
                  className="btn cta"
                  onClick={() => setWinners({ key: rosterKey, list: drawMany(result.names, num) })}
                >
                  🎁 開抽！
                </button>
                <button className="btn ghost" onClick={() => setWinners(null)}>
                  重來
                </button>
              </div>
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
