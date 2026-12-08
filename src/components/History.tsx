/** 抽獎紀錄：依抽出順序列出 */
export default function History({ items, title = '📜 抽獎紀錄' }: { items: string[]; title?: string }) {
  return (
    <div className="history">
      <h3>{title}（{items.length}）</h3>
      {items.length === 0 ? (
        <p className="hint">還沒有紀錄</p>
      ) : (
        <ol>
          {items.map((n, i) => (
            <li key={i}>
              <span className="order">{i + 1}</span>
              {n}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
