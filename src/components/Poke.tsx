import { useState } from 'react'
import { shuffle } from '../lib/random'

const FRUITS = ['🍓', '🍒', '🥝', '🍓', '🍌', '🍈', '🍓', '🍉', '🍍', '🍓', '🍐', '🫐', '🍑', '🥭']
export const MAX_POKE = 100

export default function Poke({ names }: { names: string[] }) {
  const [tiles, setTiles] = useState(() => shuffle(names))
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set())

  if (names.length > MAX_POKE) {
    return <p className="hint">戳戳樂最多 {MAX_POKE} 位，請改用其他玩法</p>
  }

  const reset = () => {
    setOpened(new Set())
    setTiles(shuffle(names))
  }

  return (
    <>
      <div className="poke-grid">
        {tiles.map((name, i) =>
          opened.has(i) ? (
            <span key={i} className="poke open">{name}</span>
          ) : (
            <button
              key={i}
              className="poke"
              aria-label={`第 ${i + 1} 格`}
              onClick={() => setOpened((s) => new Set(s).add(i))}
            >
              {FRUITS[i % FRUITS.length]}
            </button>
          ),
        )}
      </div>
      <p className="hint">已戳開 {opened.size} / {tiles.length}</p>
      <button className="btn ghost" onClick={reset}>重新洗牌</button>
    </>
  )
}
