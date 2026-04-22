import { AnimatePresence, motion } from 'framer-motion'

import { getTaskMetrics } from '../../lib/score'
import { useAppStore } from '../../store/appStore'
import { PatternTask } from './PatternTask'
import { ResultScene } from './ResultScene'
import { useActiveTask } from './useActiveTask'

type TaskEngineProps = {
  onPrimaryAction: () => void
  onSecondaryAction: () => void
}

export function TaskEngine({
  onPrimaryAction,
  onSecondaryAction,
}: TaskEngineProps) {
  const task = useActiveTask()
  const phase = useAppStore((state) => state.phase)
  const score = useAppStore((state) => state.score)
  const progress = useAppStore((state) => state.progress)
  const currentTaskIndex = useAppStore((state) => state.currentTaskIndex)
  const totalTasks = useAppStore((state) => state.totalTasks)
  const interactionData = useAppStore((state) => state.interactionData)
  const { angleError } = getTaskMetrics(
    interactionData.selectedAngle,
    interactionData.elapsedMs,
    task,
  )

  return (
    <AnimatePresence mode="wait">
      {phase === 'idle' ? (
        <motion.section
          key="idle"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.32 }}
          className="flex h-full flex-col justify-center"
        >
          <div className="mx-auto max-w-2xl py-4 text-center md:py-6">
            <motion.div
              className="relative mx-auto mb-5 flex h-24 w-24 items-center justify-center"
            >
              <motion.span
                className="absolute inset-0 rounded-[30px] border-2 border-[#58CC02]/35"
                animate={{ scale: [0.9, 1.16], opacity: [0.55, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.span
                className="absolute inset-[6px] rounded-[26px] border border-white/10"
                animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.45, 0.18] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              {[0, 1, 2].map((index) => (
                <motion.span
                  key={index}
                  className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#58CC02]"
                  animate={{
                    x: [0, 36 * Math.cos((index * Math.PI * 2) / 3), 0],
                    y: [0, 36 * Math.sin((index * Math.PI * 2) / 3), 0],
                    opacity: [0, 0.9, 0],
                    scale: [0.4, 1, 0.5],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: index * 0.22,
                    ease: 'easeInOut',
                  }}
                />
              ))}
              <motion.div
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-[28px] bg-[rgba(88,204,2,0.15)] text-5xl shadow-[0_16px_36px_rgba(0,0,0,0.22)]"
                animate={{ y: [0, -8, 0], rotate: [0, -4, 4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                🧩
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.35 }}
            >
              <p className="mb-2 text-xs font-extrabold tracking-[0.28em] text-[#58CC02]">
                图形规律挑战
              </p>
              <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                连续完成 3 道图形题，找到缺失图形的正确角度。
              </h1>
              <p className="mb-8 text-base font-bold leading-relaxed text-[#AFAFAF] md:text-lg">
                每一题都会实时反馈你的判断过程，答完一题后会自动累计整组挑战进度。
              </p>
            </motion.div>
            <div>
              <button
                type="button"
                onClick={onPrimaryAction}
                className="btn-primary inline-flex px-10 py-4 text-lg tracking-[0.18em]"
              >
                开始挑战
              </button>
            </div>
          </div>
        </motion.section>
      ) : phase === 'task' ? (
        <motion.section
          key="task"
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.32 }}
          className="h-full"
        >
          <PatternTask />
        </motion.section>
      ) : (
        <ResultScene
          key={phase}
          phase={phase}
          task={task}
          score={score}
          progress={progress}
          currentTaskIndex={currentTaskIndex}
          totalTasks={totalTasks}
          attempts={interactionData.attempts}
          elapsedMs={interactionData.elapsedMs}
          angleError={angleError}
          onPrimaryAction={onPrimaryAction}
          onSecondaryAction={onSecondaryAction}
        />
      )}
    </AnimatePresence>
  )
}
