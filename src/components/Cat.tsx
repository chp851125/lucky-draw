type Mood = 'normal' | 'happy' | 'wink' | 'sleepy' | 'surprised' | 'heart' | 'tongue'

export interface CatStyle {
  fur: string
  ear: string
  eye: string
  mood: Mood
  stripes?: boolean
  line?: string
}

/** 原創貓咪：多種毛色與表情 */
export const CATS: CatStyle[] = [
  { fur: '#fff8ee', ear: '#ffd6c0', eye: '#5a3a44', mood: 'normal' },
  { fur: '#ffb86b', ear: '#ffd6a8', eye: '#5a3a44', mood: 'happy', stripes: true },
  { fur: '#c9d3df', ear: '#e7edf4', eye: '#5a3a44', mood: 'wink' },
  { fur: '#6b5560', ear: '#9a8290', eye: '#ffe08a', mood: 'surprised' },
  { fur: '#ffc2d4', ear: '#ffe3ec', eye: '#5a3a44', mood: 'heart' },
  { fur: '#d9c2f0', ear: '#efe3fa', eye: '#5a3a44', mood: 'sleepy' },
  { fur: '#e9c8a0', ear: '#f6e2c8', eye: '#5a3a44', mood: 'tongue', stripes: true },
  { fur: '#ffffff', ear: '#ffd6c0', eye: '#5a3a44', mood: 'happy' },
  { fur: '#35303a', ear: '#5a4a55', eye: '#ffe08a', mood: 'normal', line: '#fff8ee' },
  { fur: '#ff6b6b', ear: '#ffb3b3', eye: '#5a3a44', mood: 'happy' },
  { fur: '#ffe066', ear: '#fff1a8', eye: '#5a3a44', mood: 'wink', stripes: true },
  { fur: '#8fd3f4', ear: '#cdeefb', eye: '#5a3a44', mood: 'heart' },
  { fur: '#a8e6a1', ear: '#d6f5d2', eye: '#5a3a44', mood: 'tongue' },
  { fur: '#c9a7ec', ear: '#e6d6f7', eye: '#5a3a44', mood: 'surprised', stripes: true },
  { fur: '#ff9ecb', ear: '#ffd3e8', eye: '#5a3a44', mood: 'sleepy' },
]

/** 標題用：白貓、黑貓 */
export const WHITE_CAT = 7
export const BLACK_CAT = 8

const INK = '#5a3a44'
const heart = 'M0 4 C-8 -3 -3 -9 0 -4 C3 -9 8 -3 0 4Z'

function Eyes({ mood, eye }: { mood: Mood; eye: string }) {
  const arc = (x: number, up: boolean) => (
    <path
      d={up ? `M${x - 6} 58 Q${x} 49 ${x + 6} 58` : `M${x - 6} 54 Q${x} 61 ${x + 6} 54`}
      fill="none"
      stroke={eye}
      strokeWidth="3"
      strokeLinecap="round"
    />
  )
  const dot = (x: number) => (
    <g>
      <ellipse cx={x} cy="55" rx="4.5" ry="6" fill={eye} />
      <circle cx={x + 1.5} cy="53" r="1.6" fill="#fff" />
    </g>
  )
  switch (mood) {
    case 'happy':
    case 'tongue':
      return <>{arc(45, true)}{arc(75, true)}</>
    case 'wink':
      return <>{dot(45)}{arc(75, true)}</>
    case 'sleepy':
      return <>{arc(45, false)}{arc(75, false)}</>
    case 'surprised':
      return (
        <>
          <circle cx="45" cy="55" r="7" fill={eye} />
          <circle cx="75" cy="55" r="7" fill={eye} />
          <circle cx="47" cy="53" r="2.4" fill="#fff" />
          <circle cx="77" cy="53" r="2.4" fill="#fff" />
        </>
      )
    case 'heart':
      return (
        <>
          <path d={heart} transform="translate(45 55) scale(1.1)" fill="#e85d85" />
          <path d={heart} transform="translate(75 55) scale(1.1)" fill="#e85d85" />
        </>
      )
    default:
      return <>{dot(45)}{dot(75)}</>
  }
}

function Mouth({ mood, line }: { mood: Mood; line: string }) {
  if (mood === 'surprised') return <ellipse cx="60" cy="76" rx="4" ry="5" fill={line} />
  return (
    <>
      {mood === 'tongue' && <ellipse cx="60" cy="79" rx="5" ry="5.5" fill="#ff8fab" stroke={INK} strokeWidth="2" />}
      <path d="M60 70 Q55 77 50 73 M60 70 Q65 77 70 73" fill="none" stroke={line} strokeWidth="2.5" strokeLinecap="round" />
    </>
  )
}

export default function Cat({
  flip = false,
  style = 0,
  className = '',
}: {
  flip?: boolean
  style?: number
  className?: string
}) {
  const c = CATS[style % CATS.length]
  return (
    <svg className={`cat${flip ? ' flip' : ''} ${className}`.trim()} viewBox="0 0 120 100" role="img" aria-label="可愛貓咪">
      <path d="M22 44 L26 8 L52 28 Z" fill={c.fur} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M98 44 L94 8 L68 28 Z" fill={c.fur} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M29 36 L30 19 L42 28 Z" fill="#ff8fab" />
      <path d="M91 36 L90 19 L78 28 Z" fill="#ff8fab" />
      <ellipse cx="60" cy="58" rx="42" ry="34" fill={c.fur} stroke={INK} strokeWidth="3" />
      {c.stripes && (
        <path d="M60 25 L60 35 M50 27 L52 35 M70 27 L68 35" stroke={INK} strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
      )}
      <Eyes mood={c.mood} eye={c.eye} />
      <ellipse cx="32" cy="68" rx="7" ry="4.5" fill="#ff8fab" opacity=".55" />
      <ellipse cx="88" cy="68" rx="7" ry="4.5" fill="#ff8fab" opacity=".55" />
      <path d="M56 65 L64 65 L60 70 Z" fill="#e85d85" />
      <Mouth mood={c.mood} line={c.line ?? INK} />
      <path d="M20 60 L8 57 M20 67 L8 69 M100 60 L112 57 M100 67 L112 69" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {c.mood === 'sleepy' && (
        <text x="96" y="22" fontSize="16" fontWeight="700" fill={INK} opacity=".6">z</text>
      )}
    </svg>
  )
}
