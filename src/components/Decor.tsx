const ITEMS = ['🍓', '🍑', '🍋', '🍇', '🍊', '🍒', '⭐', '🐾', '💖', '✨']

/** 背景漂浮的可愛小東西（純裝飾） */
export default function Decor() {
  return (
    <div className="decor" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37 + 5) % 96}%`,
            top: `${(i * 53 + 9) % 92}%`,
            fontSize: `${1.4 + ((i * 7) % 5) * 0.5}rem`,
            animationDelay: `${(i % 6) * -1.1}s`,
            animationDuration: `${5 + (i % 4)}s`,
          }}
        >
          {ITEMS[i % ITEMS.length]}
        </span>
      ))}
    </div>
  )
}
