import { motion } from 'framer-motion'

import { Character } from './Character'
import { Panel } from './Panel'
import { RadarChart } from './RadarChart'
import type { Phase } from '../types/app'
import { formatPercent } from '../lib/score'

type LeftPanelProps = {
  phase: Phase
  score: number
  progress: number
}

export function LeftPanel({ phase, score, progress }: LeftPanelProps) {
  const phaseBoost =
    phase === 'success' ? 1 : phase === 'task' ? 0.72 : phase === 'error' ? 0.38 : 0.22

  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="flex flex-col gap-3 lg:h-full"
    >
      <Panel title="伙伴" eyebrow="陪练">
        <Character phase={phase} />
      </Panel>

      <Panel
        title="本轮表现"
        eyebrow="进度"
        aside={
          <span className="rounded-full bg-teal-500/90 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
            {formatPercent(score)}
          </span>
        }
      >
        <RadarChart score={score} progress={progress} phaseBoost={phaseBoost} />
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
          <motion.div
            className={`h-full rounded-full ${
              phase === 'success'
                ? 'bg-emerald-400'
                : phase === 'error'
                  ? 'bg-rose-400'
                  : 'bg-teal-400'
            }`}
            initial={false}
            animate={{ width: `${Math.max(progress * 100, 6)}%` }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 text-left">
          <div className="rounded-2xl bg-white/4 p-2.5">
            <p className="text-xs font-bold tracking-[0.16em] text-slate-400">状态</p>
            <p className="mt-1 text-sm font-semibold text-slate-100">
              {phase === 'idle'
                ? '待开始'
                : phase === 'task'
                  ? '进行中'
                  : phase === 'success'
                    ? '成功'
                    : '失误'}
            </p>
          </div>
          <div className="rounded-2xl bg-white/4 p-2.5">
            <p className="text-xs font-bold tracking-[0.16em] text-slate-400">同步率</p>
            <p className="mt-1 text-sm font-semibold text-slate-100">{formatPercent(progress)}</p>
          </div>
        </div>
      </Panel>
    </motion.aside>
  )
}
