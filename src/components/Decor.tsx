const OTHERS = ['🍒', '🥝', '🍌', '🍈', '🍉', '🍍', '🍐', '🍎', '🫐', '🥭', '🍑', '🍋', '🍇', '🍊']

const ITEMS = Array.from({ length: 44 }, (_, i) =>
  i % 3 === 0 ? '🍓' : i % 11 === 5 ? '🐾' : OTHERS[i % OTHERS.length],
)

/** 背景浮水印：草莓偏多、其他水果各式各樣（純裝飾） */
export default function Decor() {
  return (
    <div className="decor" aria-hidden="true">
      {ITEMS.map((item, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 61.8) % 97}%`,
            top: `${(i * 38.2 + ((i * i) % 7) * 3) % 94}%`,
            fontSize: `${1.2 + ((i * 7) % 5) * 0.45}rem`,
            animationDelay: `${(i % 6) * -1.1}s`,
            animationDuration: `${5 + (i % 4)}s`,
          }}
        >
          {item}
        </span>
      ))}
    </div>
  )
}
