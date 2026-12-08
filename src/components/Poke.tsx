import { useEffect, useMemo, useState } from 'react'
import { shuffle } from '../lib/random'

// 只用較舊的 Emoji，避免舊系統顯示成方框
const FRUITS = ['🍓', '🍒', '🥝', '🍌', '🍈', '🍉', '🍍', '🍐', '🍎', '🍏', '🍊', '🍋', '🍇', '🍑', '🥥', '🥑', '🍅']
const TREATS = [
  '🍰', '🍩', '🍪', '🍫', '🍬', '🍭', '🍡', '🍦', '🍧', '🍨', '🍮', '🍯', '🥐', '🍞', '🥨', '🥞',
  '🧀', '🍿', '🍙', '🍘', '🍕', '🍔', '🍟', '🌭', '🌮', '🥕', '🌽', '🍆', '🥦', '🍄', '🥔', '🍠',
  '🥜', '🌰', '🍣', '🍤', '🍥', '🍢', '🥟', '🍜', '🍲', '🍱', '🥠', '🍵', '🧃',
]
/** 每格都不同：水果先上，不夠再用點心補（洗牌後輪流取用） */
const pickIcons = (n: number) => [...shuffle(FRUITS), ...shuffle(TREATS)].slice(0, n)
export const MAX_POKE = 100

export default function Poke({ names, onResults }: { names: string[]; onResults: (l: string[]) => void }) {
  const [tiles, setTiles] = useState(() => shuffle(names))
  const [icons, setIcons] = useState(() => pickIcons(names.length))
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set())

  const list = useMemo(() => [...opened].map((i) => tiles[i]), [opened, tiles])
  useEffect(() => {
    onResults(list)
    return () => onResults([])
  }, [list, onResults])

  if (names.length > MAX_POKE) {
    return <p className="hint">戳戳樂最多 {MAX_POKE} 位，請改用其他玩法</p>
  }

  const reset = () => {
    setOpened(new Set())
    setTiles(shuffle(names))
    setIcons(pickIcons(names.length))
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
              {icons[i % icons.length]}
            </button>
          ),
        )}
      </div>
      <p className="hint">已戳開 {opened.size} / {tiles.length}</p>
      <button className="btn ghost" onClick={reset}>重新洗牌</button>
    </>
  )
}
