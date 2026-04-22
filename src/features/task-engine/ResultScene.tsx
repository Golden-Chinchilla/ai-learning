import { motion } from 'framer-motion'

import { formatPercent } from '../../lib/score'
import type { Phase, TaskConfig } from '../../types/app'

type ResultSceneProps = {
  phase: Extract<Phase, 'success' | 'error'>
  task: TaskConfig
  score: number
  progress: number
  currentTaskIndex: number
  totalTasks: number
  attempts: number
  elapsedMs: number
  angleError: number
  onPrimaryAction: () => void
  onSecondaryAction: () => void
}

export function ResultScene({
  phase,
  task,
  score,
  progress,
  currentTaskIndex,
  totalTasks,
  attempts,
  elapsedMs,
  angleError,
  onPrimaryAction,
  onSecondaryAction,
}: ResultSceneProps) {
  const isSuccess = phase === 'success'
  const isLastTask = currentTaskIndex >= totalTasks - 1
  const taskProfile =
    task.pattern === 'rotation'
      ? '旋转规律'
      : task.pattern === 'quantity'
        ? '数量规律'
        : '位置规律'
  const difficultyLabel =
    task.difficulty === 'easy'
      ? '简单'
      : task.difficulty === 'medium'
        ? '中等'
        : '困难'
  const title = isSuccess
    ? isLastTask
      ? '全部完成'
      : '答对了'
    : '差一点点'
  const description = isSuccess
    ? isLastTask
      ? '3 道题已经全部完成，你已经顺利看出了整组图形规律。'
      : '你已经找到了正确的旋转规律，最后一个图形成功对齐。'
    : '当前角度还没有和规律完全对上，再观察一次前面的变化。'
  const stats = [
    { label: '得分', value: formatPercent(score) },
    { label: '进度', value: formatPercent(progress) },
    { label: '题号', value: `${currentTaskIndex + 1}/${totalTasks}` },
    { label: '尝试', value: String(attempts) },
    { label: '用时', value: `${(elapsedMs / 1000).toFixed(1)}秒` },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.985, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.985, y: 12 }}
      transition={{ duration: 0.32 }}
      className="flex flex-col items-center justify-center h-full w-full max-w-2xl mx-auto py-8"
    >
      <div
        className={`mb-8 w-full relative overflow-hidden rounded-[32px] border p-8 ${
          isSuccess
            ? 'border-[#58CC02]/40 bg-[rgba(88,204,2,0.08)]'
            : 'border-rose-500/35 bg-rose-500/8'
        }`}
      >
        {isSuccess ? <CelebrationConfetti /> : null}
        <motion.div
          className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl ${
            isSuccess ? 'bg-[#58CC02]/25' : 'bg-rose-500/20'
          }`}
          animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="relative text-center">
          <motion.div
            className="text-6xl mb-4"
            animate={isSuccess ? { scale: [1, 1.12, 1] } : { y: [0, -4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {isSuccess ? '🎉' : '😅'}
          </motion.div>
          <h1 className="text-4xl font-extrabold text-white md:text-5xl mb-4">
            {title}
          </h1>
          <p className="text-xl font-bold text-[#AFAFAF] mb-8">
            {description}
          </p>

          <div className="grid gap-4 md:grid-cols-2 mb-10 text-left">
            <ResultCallout
              label={isSuccess ? '结果' : '偏差'}
              value={isSuccess ? '已完成对齐' : `偏差 ${Math.round(angleError)}°`}
            />
            <ResultCallout
              label="题目类型"
              value={`${taskProfile} / ${difficultyLabel}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mb-10 md:grid-cols-5">
            {stats.map((stat) => (
              <ResultCallout key={stat.label} label={stat.label} value={stat.value} compact />
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={onPrimaryAction}
              className="btn-primary w-full py-4 text-xl tracking-[0.16em]"
            >
              {isSuccess ? (isLastTask ? '重新开始' : '下一题') : '重新尝试'}
            </button>
            <button
              type="button"
              onClick={onSecondaryAction}
              className="btn-secondary w-full py-4 text-xl tracking-[0.16em]"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function CelebrationConfetti() {
  const particles = [
    { left: '10%', top: '8%', color: '#58CC02', dx: -12, dy: 84, delay: 0 },
    { left: '18%', top: '14%', color: '#FFD93D', dx: 10, dy: 90, delay: 0.08 },
    { left: '28%', top: '6%', color: '#7DD3FC', dx: -6, dy: 96, delay: 0.16 },
    { left: '42%', top: '10%', color: '#FF8FA3', dx: 14, dy: 88, delay: 0.24 },
    { left: '56%', top: '4%', color: '#C084FC', dx: -8, dy: 100, delay: 0.12 },
    { left: '70%', top: '12%', color: '#34D399', dx: 12, dy: 92, delay: 0.2 },
    { left: '82%', top: '9%', color: '#F59E0B', dx: -10, dy: 86, delay: 0.28 },
    { left: '90%', top: '16%', color: '#FB7185', dx: 8, dy: 82, delay: 0.32 },
  ]

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <motion.span
          key={`${particle.left}-${particle.top}-${index}`}
          className="absolute h-3 w-2 rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
            background: particle.color,
            boxShadow: `0 0 18px ${particle.color}`,
          }}
          animate={{
            y: [0, particle.dy],
            x: [0, particle.dx],
            rotate: [0, 150, 320],
            opacity: [0, 1, 1, 0],
            scale: [0.2, 1, 0.95, 0.7],
          }}
          transition={{
            duration: 1.8,
            delay: particle.delay,
            repeat: Infinity,
            repeatDelay: 0.65,
            ease: 'easeOut',
          }}
        />
      ))}
      <motion.div
        className="absolute inset-x-[18%] top-8 h-20 rounded-full bg-[#58CC02]/12 blur-3xl"
        animate={{ opacity: [0.1, 0.35, 0.1], scaleX: [0.85, 1.1, 0.85] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function ResultCallout({
  label,
  value,
  compact = false,
}: {
  label: string
  value: string
  compact?: boolean
}) {
  return (
    <div className={`glass-card border-none bg-black/20 text-center ${compact ? 'p-4' : 'p-5'}`}>
      <p className="text-xs font-bold tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p className={`mt-2 font-extrabold text-white ${compact ? 'text-lg' : 'text-xl'}`}>{value}</p>
    </div>
  )
}
