import { motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

import { audioEngine } from '../../lib/audio'
import { getAngleDelta, normalizeAngle } from '../../lib/score'

type InteractiveCanvasProps = {
  options: number[]
  sequence: number[]
  selectedAngle: number
  correctAngle: number
  hoverAngle: number | null
  isDragging: boolean
  calibrationLocked: boolean
  feedbackState: 'searching' | 'approaching' | 'locked'
  lockProgress: number
  tolerance: number
  phase: 'idle' | 'task' | 'success' | 'error'
  onAngleChange: (angle: number) => void
  onHoverAngleChange: (angle: number | null) => void
  onDraggingChange: (isDragging: boolean) => void
}

const viewBox = { width: 760, height: 360, targetX: 610, targetY: 180 }

export function InteractiveCanvas({
  options,
  sequence,
  selectedAngle,
  correctAngle,
  hoverAngle,
  isDragging,
  calibrationLocked,
  feedbackState,
  lockProgress,
  tolerance,
  phase,
  onAngleChange,
  onHoverAngleChange,
  onDraggingChange,
}: InteractiveCanvasProps) {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [activeOption, setActiveOption] = useState<number | null>(null)

  const liveAngle = hoverAngle ?? selectedAngle
  const isSolved = getAngleDelta(selectedAngle, correctAngle) <= tolerance
  const targetStroke = isSolved
    ? 'rgba(74, 222, 128, 0.95)'
    : phase === 'error'
      ? 'rgba(251, 113, 133, 0.9)'
      : 'rgba(52, 211, 153, 0.75)'
  const selectedRadians = ((selectedAngle - 90) * Math.PI) / 180
  const correctRadians = ((correctAngle - 90) * Math.PI) / 180
  const errorRadius = 102
  const selectedPoint = {
    x: viewBox.targetX + Math.cos(selectedRadians) * errorRadius,
    y: viewBox.targetY + Math.sin(selectedRadians) * errorRadius,
  }
  const correctPoint = {
    x: viewBox.targetX + Math.cos(correctRadians) * errorRadius,
    y: viewBox.targetY + Math.sin(correctRadians) * errorRadius,
  }

  const slots = useMemo(
    () => [
      { x: 120, rotation: sequence[0], locked: true },
      { x: 280, rotation: sequence[1], locked: true },
      { x: 440, rotation: sequence[2], locked: true },
      { x: 610, rotation: liveAngle, locked: false },
    ],
    [liveAngle, sequence],
  )

  const getSvgAngle = (clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) {
      return selectedAngle
    }

    const rect = svg.getBoundingClientRect()
    const localX = ((clientX - rect.left) / rect.width) * viewBox.width
    const localY = ((clientY - rect.top) / rect.height) * viewBox.height
    const radians = Math.atan2(localY - viewBox.targetY, localX - viewBox.targetX)
    const angle = normalizeAngle((radians * 180) / Math.PI + 90)
    return getAngleDelta(angle, correctAngle) <= tolerance + 4 ? correctAngle : angle
  }

  const updateAngleFromPointer = (event: ReactPointerEvent<SVGSVGElement>) => {
    onAngleChange(getSvgAngle(event.clientX, event.clientY))
  }

  const handlePointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    audioEngine.unlock()
    audioEngine.playTap()
    onDraggingChange(true)
    updateAngleFromPointer(event)
  }

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!isDragging) {
      return
    }
    updateAngleFromPointer(event)
  }

  const handlePointerUp = () => {
    onDraggingChange(false)
  }

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-[26px] bg-black/16 p-2.5">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
          className="mx-auto h-[260px] w-full max-w-[860px] touch-none md:h-[290px]"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <defs>
            <linearGradient id="glyph-stroke" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          <rect
            x="0"
            y="0"
            width={viewBox.width}
            height={viewBox.height}
            fill="rgba(6, 12, 24, 0.2)"
          />

          {slots.map((slot, index) => (
            <g key={`${slot.x}-${index}`} transform={`translate(${slot.x} ${viewBox.targetY})`}>
              <circle
                r="58"
                fill={slot.locked ? 'rgba(15, 23, 42, 0.85)' : 'rgba(8, 145, 178, 0.09)'}
                stroke={slot.locked ? 'rgba(103, 232, 249, 0.2)' : 'rgba(52, 211, 153, 0.4)'}
                strokeWidth="1.5"
              />
              <circle
                r={slot.locked ? '46' : '74'}
                fill="none"
                stroke={slot.locked ? 'rgba(103,232,249,0.12)' : 'rgba(52,211,153,0.18)'}
                strokeDasharray={slot.locked ? '0' : '4 8'}
                strokeWidth="1.5"
              />
              <motion.g
                animate={{ rotate: slot.rotation }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <polygon
                  points="0,-30 28,18 -28,18"
                  fill={slot.locked ? 'rgba(34,211,238,0.12)' : 'rgba(52,211,153,0.12)'}
                  stroke="url(#glyph-stroke)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M 0 -8 L 0 16"
                  stroke={slot.locked ? '#67e8f9' : calibrationLocked ? '#86efac' : '#a5f3fc'}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.g>
              {!slot.locked ? (
                <>
                  <text
                    x="0"
                    y="-96"
                    textAnchor="middle"
                    className="fill-teal-300 text-xs font-bold tracking-[0.14em]"
                  >
                    {feedbackState === 'locked'
                      ? '已锁定'
                      : feedbackState === 'approaching'
                        ? '即将对齐'
                        : '目标位置'}
                  </text>
                  <text
                    x="0"
                    y="106"
                    textAnchor="middle"
                    className="fill-slate-400 text-xs font-bold tracking-[0.14em]"
                  >
                    {feedbackState === 'locked'
                      ? '保持当前位置'
                      : feedbackState === 'approaching'
                        ? '微调一下'
                        : '拖动旋转'}
                  </text>
                </>
              ) : null}
            </g>
          ))}

          <circle
            cx={viewBox.targetX}
            cy={viewBox.targetY}
            r={calibrationLocked ? '90' : '82'}
            fill="none"
            stroke={targetStroke}
            strokeDasharray={calibrationLocked ? '2 8' : '6 10'}
            opacity={0.9}
          />
          {phase === 'task' ? (
            <>
              <circle
                cx={viewBox.targetX}
                cy={viewBox.targetY}
                r={110}
                fill="none"
                stroke={
                  feedbackState === 'locked'
                    ? 'rgba(74, 222, 128, 0.25)'
                    : feedbackState === 'approaching'
                      ? 'rgba(250, 204, 21, 0.22)'
                      : 'rgba(103, 232, 249, 0.14)'
                }
                strokeDasharray="10 14"
              />
              <circle
                cx={viewBox.targetX}
                cy={viewBox.targetY}
                r={98}
                fill="none"
                stroke="rgba(74, 222, 128, 0.9)"
                strokeWidth="4"
                strokeDasharray={`${Math.max(lockProgress * 615, 8)} 999`}
                strokeLinecap="round"
                transform={`rotate(-90 ${viewBox.targetX} ${viewBox.targetY})`}
                opacity={0.92}
              />
            </>
          ) : null}
          {phase === 'error' ? (
            <>
              <path
                d={`M ${viewBox.targetX} ${viewBox.targetY} L ${selectedPoint.x} ${selectedPoint.y}`}
                stroke="rgba(251, 113, 133, 0.9)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d={`M ${viewBox.targetX} ${viewBox.targetY} L ${correctPoint.x} ${correctPoint.y}`}
                stroke="rgba(103, 232, 249, 0.9)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="5 7"
              />
              <circle
                cx={selectedPoint.x}
                cy={selectedPoint.y}
                r="7"
                fill="rgba(251, 113, 133, 0.95)"
              />
              <circle
                cx={correctPoint.x}
                cy={correctPoint.y}
                r="7"
                fill="rgba(103, 232, 249, 0.95)"
              />
              <text
                x={selectedPoint.x + 14}
                y={selectedPoint.y - 10}
                className="fill-rose-300 text-xs font-bold tracking-[0.14em]"
              >
                你的选择
              </text>
              <text
                x={correctPoint.x + 14}
                y={correctPoint.y - 10}
                className="fill-teal-300 text-xs font-bold tracking-[0.14em]"
              >
                正确方向
              </text>
            </>
          ) : null}
          <line
            x1="532"
            y1={viewBox.targetY}
            x2="688"
            y2={viewBox.targetY}
            stroke={targetStroke}
            strokeDasharray="5 7"
          />
        </svg>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-3 md:grid-cols-4">
        {options.map((option) => {
          const selected = normalizeAngle(selectedAngle) === option
          const nearCorrect = getAngleDelta(option, correctAngle) <= tolerance

          return (
            <button
              key={option}
              type="button"
              onClick={() => onAngleChange(option)}
              onMouseEnter={() => {
                audioEngine.playHover()
                setActiveOption(option)
                onHoverAngleChange(option)
              }}
              onFocus={() => audioEngine.playHover()}
              onPointerDown={() => {
                audioEngine.unlock()
                audioEngine.playTap()
              }}
              onMouseLeave={() => {
                setActiveOption(null)
                onHoverAngleChange(null)
              }}
              className={`rounded-2xl px-3 py-3 text-center transition ${
                selected
                  ? 'bg-[rgba(88,204,2,0.14)] ring-2 ring-[#b8ff8b]'
                  : 'bg-white/5 hover:bg-white/8'
              }`}
            >
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#AFAFAF]">
                角度
              </p>
              <p className="mt-1.5 text-xl font-extrabold text-white">{option}°</p>
              <p
                className={`mt-1.5 text-xs font-bold ${
                  nearCorrect && activeOption === option
                    ? 'text-[#58CC02]'
                    : 'text-[#AFAFAF]'
                }`}
              >
                {nearCorrect ? '接近正确' : '预览'}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
