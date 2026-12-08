import { useEffect, useMemo, useState } from 'react'
import {
  loadInput,
  parseRoster,
  saveInput,
  type RosterInput,
  type RosterMode,
} from './lib/roster'

function App() {
  const [input, setInput] = useState<RosterInput>(loadInput)
  const result = useMemo(() => parseRoster(input), [input])

  useEffect(() => saveInput(input), [input])

  const update = (patch: Partial<RosterInput>) =>
    setInput((prev) => ({ ...prev, ...patch }))

  const tabs: { mode: RosterMode; label: string }[] = [
    { mode: 'range', label: '🔢 數字範圍' },
    { mode: 'text', label: '📝 文字名單' },
  ]

  return (
    <main className="home">
      <h1 className="title">可愛抽獎</h1>
      <p className="fruits" aria-hidden="true">
        🍓 🍑 🍋 🍇 🍊
      </p>

      <section className="card" aria-label="名單輸入">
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
            rows={7}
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
    </main>
  )
}

export default App
