import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

import { audioEngine } from '../../lib/audio'
import { getTaskMetrics } from '../../lib/score'
import { useAppStore } from '../../store/appStore'
import { InteractiveCanvas } from './InteractiveCanvas'
import { useActiveTask } from './useActiveTask'

export function PatternTask() {
  const task = useActiveTask()
  const interactionData = useAppStore((state) => state.interactionData)
  const setInteractionData = useAppStore((state) => state.setInteractionData)
  const setPhase = useAppStore((state) => state.setPhase)
  const updateScore = useAppStore((state) => state.updateScore)
  const updateTaskProgress = useAppStore((state) => state.updateTaskProgress)
  const phase = useAppStore((state) => state.phase)
  const currentTaskIndex = useAppStore((state) => state.currentTaskIndex)
  const totalTasks = useAppStore((state) => state.totalTasks)
  const startedAtRef = useRef<number | null>(null)
  const previousFeedbackStateRef = useRef(interactionData.feedbackState)

  useEffect(() => {
    if (phase !== 'task' && phase !== 'error' && phase !== 'success') {
      startedAtRef.current = null
      return
    }

    if (startedAtRef.current === null) {
      startedAtRef.current = performance.now()
    }

    const elapsedMs = performance.now() - startedAtRef.current
    const metrics = getTaskMetrics(
      interactionData.selectedAngle,
      elapsedMs,
      task,
    )
    const feedbackState = metrics.calibrationLocked
      ? 'locked'
      : metrics.angleError <= task.tolerance * 2.2
        ? 'approaching'
        : 'searching'

    updateScore(metrics.totalScore)
    updateTaskProgress(
      Math.max(0.35 + metrics.totalScore * 0.5, 0.35 + interactionData.lockProgress * 0.22),
    )
    setInteractionData({
      elapsedMs,
      calibrationLocked: metrics.calibrationLocked,
      feedbackState,
    })
  }, [
    interactionData.selectedAngle,
    interactionData.lockProgress,
    phase,
    task,
    setInteractionData,
    updateTaskProgress,
    updateScore,
  ])

  useEffect(() => {
    if (phase !== 'task') {
      return
    }

    const nextLockProgress = interactionData.calibrationLocked
      ? Math.min(1, interactionData.lockProgress + 0.12)
      : Math.max(0, interactionData.lockProgress - 0.18)

    if (nextLockProgress === interactionData.lockProgress) {
      return
    }

    const timer = window.setTimeout(() => {
      setInteractionData({ lockProgress: nextLockProgress })
    }, interactionData.calibrationLocked ? 90 : 70)

    return () => window.clearTimeout(timer)
  }, [
    interactionData.calibrationLocked,
    interactionData.lockProgress,
    phase,
    setInteractionData,
  ])

  useEffect(() => {
    if (
      phase === 'task' &&
      interactionData.calibrationLocked &&
      interactionData.lockProgress >= 1
    ) {
      setPhase('success')
      updateTaskProgress(1)
    }
  }, [
    interactionData.calibrationLocked,
    interactionData.lockProgress,
    phase,
    setPhase,
    updateTaskProgress,
  ])

  useEffect(() => {
    if (phase !== 'task') {
      previousFeedbackStateRef.current = interactionData.feedbackState
      return
    }

    if (previousFeedbackStateRef.current !== interactionData.feedbackState) {
      if (interactionData.feedbackState === 'approaching') {
        audioEngine.playApproaching()
      } else if (interactionData.feedbackState === 'locked') {
        audioEngine.playLock()
      }
      previousFeedbackStateRef.current = interactionData.feedbackState
    }
  }, [interactionData.feedbackState, phase])

  const metrics = getTaskMetrics(
    interactionData.selectedAngle,
    interactionData.elapsedMs,
    task,
  )
  const { angleError, calibrationLocked } = metrics
  const helperCopy =
    interactionData.feedbackState === 'locked'
      ? '很好，先保持住当前位置，系统正在确认规律。'
      : interactionData.feedbackState === 'approaching'
        ? '已经非常接近了，再轻轻转一点就能对上。'
        : '参考前三个图形的变化，判断最后一个图形该转到哪里。'

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col items-center justify-center space-y-3 py-0.5">
      <div className="text-center">
        <motion.p
          className="mb-0.5 text-[11px] font-extrabold tracking-[0.2em] text-[#58CC02]"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          第 {currentTaskIndex + 1} / {totalTasks} 题
        </motion.p>
        <motion.p
          className="mb-1 text-[11px] font-extrabold tracking-[0.2em] text-[#58CC02]"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          当前挑战：{task.title}
        </motion.p>
        <h1 className="mx-auto mb-1.5 max-w-2xl text-lg font-extrabold leading-tight text-white md:text-[1.75rem]">
          {task.prompt}
        </h1>
        <p className="text-xs font-bold text-[#AFAFAF] md:text-sm">
          规律：每一步旋转 +{task.rotationStep}°
        </p>
      </div>

      <div className="glass-card w-full p-3">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <p className="text-center text-xs font-bold leading-5 text-slate-200 md:text-left">
            {helperCopy}
          </p>
          <div className="flex items-center gap-3">
            <StatusPill tone={interactionData.feedbackState} />
            <div className="rounded-full bg-black/20 px-3 py-2 text-sm font-extrabold text-white">
              {Math.round(angleError)}°
            </div>
          </div>
        </div>
        <ThinkingSignal
          feedbackState={interactionData.feedbackState}
          lockProgress={interactionData.lockProgress}
        />
      </div>

      <div className="w-full">
        <InteractiveCanvas
          options={task.optionSet}
          sequence={task.sequence}
          selectedAngle={interactionData.selectedAngle}
          correctAngle={task.correctAnswer}
          hoverAngle={interactionData.hoverAngle}
          isDragging={interactionData.isDragging}
          calibrationLocked={calibrationLocked}
          feedbackState={interactionData.feedbackState}
          lockProgress={interactionData.lockProgress}
          tolerance={task.tolerance}
          phase={phase}
          onAngleChange={(angle) => setInteractionData({ selectedAngle: angle })}
          onHoverAngleChange={(angle) => setInteractionData({ hoverAngle: angle })}
          onDraggingChange={(isDragging) =>
            setInteractionData({
              isDragging,
              attempts: interactionData.attempts + (isDragging ? 1 : 0),
            })
          }
        />
      </div>
    </div>
  )
}

function ThinkingSignal({
  feedbackState,
  lockProgress,
}: {
  feedbackState: 'searching' | 'approaching' | 'locked'
  lockProgress: number
}) {
  const toneClass =
    feedbackState === 'locked'
      ? 'bg-emerald-300/80'
      : feedbackState === 'approaching'
        ? 'bg-amber-300/80'
        : 'bg-sky-300/75'
  const haloClass =
    feedbackState === 'locked'
      ? 'bg-emerald-400/18 text-emerald-200'
      : feedbackState === 'approaching'
        ? 'bg-amber-400/16 text-amber-100'
        : 'bg-sky-400/14 text-sky-100'
  const statusLabel =
    feedbackState === 'locked'
      ? `锁定 ${(lockProgress * 100).toFixed(0)}%`
      : feedbackState === 'approaching'
        ? '即将对齐'
        : '正在搜索'

  return (
      <div className="mt-2.5">
      <div className="flex items-center justify-between text-[10px] font-extrabold tracking-[0.24em] text-slate-400">
        <span>思考中</span>
        <span>{statusLabel}</span>
      </div>
      <div className={`mt-2.5 rounded-[20px] px-3.5 py-2.5 ${haloClass}`}>
        <div className="flex items-center gap-2">
          {Array.from({ length: 7 }).map((_, index) => (
            <motion.span
              key={index}
              className={`block h-2 flex-1 rounded-full ${toneClass}`}
              animate={{
                opacity: [0.2, 1, 0.2],
                scaleY:
                  feedbackState === 'locked'
                    ? [0.8, 1.6, 0.8]
                    : feedbackState === 'approaching'
                      ? [0.75, 1.35, 0.75]
                      : [0.7, 1.15, 0.7],
                y: feedbackState === 'locked' ? [0, -1.5, 0] : [0, -1, 0],
              }}
              transition={{
                duration: feedbackState === 'locked' ? 0.7 : 1,
                repeat: Infinity,
                delay: index * 0.08,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: 'center' }}
            />
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold tracking-[0.12em]">
          <span>
            {feedbackState === 'locked'
              ? '保持稳定'
              : feedbackState === 'approaching'
                ? '继续微调'
                : '持续判断中'}
          </span>
          <span>
            {feedbackState === 'locked'
              ? `${Math.round(lockProgress * 100)}%`
              : feedbackState === 'approaching'
                ? '接近答案'
                : '分析中'}
          </span>
        </div>
      </div>
    </div>
  )
}

function StatusPill({ tone }: { tone: 'searching' | 'approaching' | 'locked' }) {
  const toneClass =
    tone === 'locked'
      ? 'bg-emerald-400/20 text-emerald-300'
      : tone === 'approaching'
        ? 'bg-amber-400/20 text-amber-300'
        : 'bg-teal-400/20 text-teal-300'
  const label = tone === 'locked' ? '已锁定' : tone === 'approaching' ? '接近中' : '搜索中'

  return (
    <div className={`rounded-full px-3 py-2 text-xs font-extrabold tracking-[0.16em] ${toneClass}`}>
      {label}
    </div>
  )
}
