/** 原創簡單貓咪 SVG 吉祥物 */
export default function Cat({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={flip ? 'cat flip' : 'cat'} viewBox="0 0 120 100" role="img" aria-label="可愛貓咪">
      <path d="M22 44 L26 8 L52 28 Z" fill="#ffd6c0" stroke="#5a3a44" strokeWidth="3" strokeLinejoin="round" />
      <path d="M98 44 L94 8 L68 28 Z" fill="#ffd6c0" stroke="#5a3a44" strokeWidth="3" strokeLinejoin="round" />
      <path d="M29 36 L30 19 L42 28 Z" fill="#ff8fab" />
      <path d="M91 36 L90 19 L78 28 Z" fill="#ff8fab" />
      <ellipse cx="60" cy="58" rx="42" ry="34" fill="#fff8ee" stroke="#5a3a44" strokeWidth="3" />
      <ellipse cx="45" cy="55" rx="4.5" ry="6" fill="#5a3a44" />
      <ellipse cx="75" cy="55" rx="4.5" ry="6" fill="#5a3a44" />
      <circle cx="46.5" cy="53" r="1.6" fill="#fff" />
      <circle cx="76.5" cy="53" r="1.6" fill="#fff" />
      <ellipse cx="34" cy="68" rx="7" ry="4.5" fill="#ff8fab" opacity=".55" />
      <ellipse cx="86" cy="68" rx="7" ry="4.5" fill="#ff8fab" opacity=".55" />
      <path d="M56 65 L64 65 L60 70 Z" fill="#e85d85" />
      <path d="M60 70 Q55 77 50 73 M60 70 Q65 77 70 73" fill="none" stroke="#5a3a44" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 60 L8 57 M20 67 L8 69 M100 60 L112 57 M100 67 L112 69" stroke="#5a3a44" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
