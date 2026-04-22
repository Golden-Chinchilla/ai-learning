import { motion } from 'framer-motion'

import { Panel } from './Panel'
import { formatPercent } from '../lib/score'
import type { Phase } from '../types/app'

type RightPanelProps = {
  phase: Phase
  score: number
  progress: number
  currentTaskIndex: number
  totalTasks: number
  completedTasks: number
  attempts: number
  feedbackState: 'searching' | 'approaching' | 'locked'
  lockProgress: number
  onPrimaryAction: () => void
}

const copyMap: Record<
  Phase,
  { label: string; headline: string; description: string; button: string }
> = {
  idle: {
    label: '待开始',
    headline: '准备好做一轮图形挑战了吗？',
    description: '一共 3 题，观察前三个图形的变化规律，把最后一个图形旋转到正确位置。',
    button: '开始挑战',
  },
  task: {
    label: '进行中',
    headline: '找到旋转规律',
    description: '转动最后一个图形，让它与前面三个图形保持同样的变化节奏。',
    button: '检查答案',
  },
  success: {
    label: '回答正确',
    headline: '你找对规律了',
    description: '最后一个图形已经和前面的旋转规律完全对齐，这一轮顺利完成。',
    button: '再来一题',
  },
  error: {
    label: '继续尝试',
    headline: '已经很接近了',
    description: '当前角度还差一点点，结合提示再调整一次就好。',
    button: '重新作答',
  },
}

export function RightPanel({
  phase,
  score,
  progress,
  currentTaskIndex,
  totalTasks,
  completedTasks,
  attempts,
  feedbackState,
  lockProgress,
  onPrimaryAction,
}: RightPanelProps) {
  const copy = copyMap[phase]
  const isLastTask = currentTaskIndex >= totalTasks - 1
  const buttonLabel =
    phase === 'success' && isLastTask
      ? '重新开始'
      : phase === 'task' && feedbackState === 'locked'
        ? '自动确认中'
        : copy.button

  return (
    <motion.aside
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
      className="flex flex-col gap-3 lg:h-full"
    >
      <Panel title="任务信息" eyebrow="当前目标">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold tracking-[0.16em] text-slate-400">
            <span>
              题目进度
            </span>
            <span>
              {Math.min(completedTasks + (phase === 'task' ? 1 : 0), totalTasks)} / {totalTasks}
            </span>
          </div>

          <motion.div
            className="rounded-[22px] bg-white/4 p-3.5"
            initial={false}
            animate={{ scale: phase === 'success' ? [1, 1.02, 1] : 1 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-bold tracking-[0.18em] text-teal-300">
              {copy.label}
            </p>
            <h3 className="mt-2 text-lg font-bold text-white">
              {copy.headline}
            </h3>
            <p className="mt-2 text-[13px] leading-6 text-slate-300">
              {copy.description}
            </p>
            <p className="mt-2.5 text-xs font-bold tracking-[0.16em] text-slate-400">
              当前第 {currentTaskIndex + 1} 题
            </p>
          </motion.div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold tracking-[0.16em] text-slate-400">
              <span>整体进度</span>
              <span>{formatPercent(progress)}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/8">
              <motion.div
                className="h-full rounded-full bg-teal-500"
                initial={false}
                animate={{ width: `${Math.max(progress * 100, 6)}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <MetricCard label="得分" value={formatPercent(score)} />
            <MetricCard label="进度" value={formatPercent(progress)} />
            <MetricCard label="尝试" value={String(attempts)} />
          </div>

          {phase === 'task' ? (
            <div className="rounded-[22px] bg-white/4 p-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-slate-400">
                    实时提示
                  </p>
                  <p className="mt-1 text-[13px] leading-6 font-medium text-slate-200">
                    {feedbackState === 'locked'
                      ? '位置对了，保持一下就会自动确认。'
                      : feedbackState === 'approaching'
                        ? '已经很接近了，再轻微转一点点。'
                        : '继续旋转图形，直到规律对上。'}
                  </p>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  className={`h-full rounded-full ${
                    feedbackState === 'locked'
                      ? 'bg-emerald-400'
                      : feedbackState === 'approaching'
                        ? 'bg-amber-400'
                        : 'bg-teal-400'
                  }`}
                  initial={false}
                  animate={{ width: `${Math.max(lockProgress * 100, 6)}%` }}
                  transition={{ duration: 0.16, ease: 'linear' }}
                />
              </div>
            </div>
          ) : null}

          <button
            type="button"
            onClick={onPrimaryAction}
            className="btn-primary w-full px-4 py-2.5 text-center text-base tracking-wide"
          >
            {buttonLabel}
          </button>
        </div>
      </Panel>
    </motion.aside>
  )
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/4 p-2.5 text-center">
      <p className="text-[10px] font-bold tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-base font-bold text-white">{value}</p>
    </div>
  )
}
