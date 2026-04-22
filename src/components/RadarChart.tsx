import { motion } from 'framer-motion'

type RadarChartProps = {
  score: number
  progress: number
  phaseBoost: number
}

const labels = [
  '规律',
  '节奏',
  '空间',
  '应变',
  '专注',
  '稳定',
]

export function RadarChart({
  score,
  progress,
  phaseBoost,
}: RadarChartProps) {
  const values = [
    0.32 + score * 0.58,
    0.28 + progress * 0.48,
    0.3 + score * 0.52,
    0.26 + phaseBoost * 0.46,
    0.24 + progress * 0.55,
    0.29 + score * 0.44,
  ]

  const center = 110
  const radius = 78

  const toPoint = (value: number, index: number) => {
    const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2
    const x = center + Math.cos(angle) * radius * value
    const y = center + Math.sin(angle) * radius * value
    return `${x},${y}`
  }

  const polygonPoints = values.map(toPoint).join(' ')

  return (
    <div className="relative mx-auto w-full max-w-[280px]">
      <svg viewBox="0 0 220 220" className="w-full">
        {[0.25, 0.5, 0.75, 1].map((layer) => (
          <polygon
            key={layer}
            points={labels.map((_, index) => toPoint(layer, index)).join(' ')}
            fill="none"
            stroke="rgba(125,211,252,0.12)"
            strokeWidth="1"
          />
        ))}
        {labels.map((label, index) => {
          const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2
          const x = center + Math.cos(angle) * (radius + 18)
          const y = center + Math.sin(angle) * (radius + 18)

          return (
            <g key={label}>
              <line
                x1={center}
                y1={center}
                x2={center + Math.cos(angle) * radius}
                y2={center + Math.sin(angle) * radius}
                stroke="rgba(125,211,252,0.12)"
              />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                className="fill-slate-500 text-[9px] tracking-[0.16em]"
              >
                {label}
              </text>
            </g>
          )
        })}
        <motion.polygon
          points={polygonPoints}
          fill="rgba(56, 189, 248, 0.22)"
          stroke="rgba(103, 232, 249, 0.95)"
          strokeWidth="2"
          initial={false}
          animate={{ points: polygonPoints }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
        {values.map((value, index) => {
          const [x, y] = toPoint(value, index).split(',')
          return (
            <motion.circle
              key={`${labels[index]}-${value}`}
              cx={x}
              cy={y}
              r="4"
              fill="#7dd3fc"
              initial={false}
              animate={{ cx: Number(x), cy: Number(y) }}
              transition={{ duration: 0.45 }}
            />
          )
        })}
      </svg>
    </div>
  )
}
