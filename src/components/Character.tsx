import { motion } from 'framer-motion'

import type { Phase } from '../types/app'

const phaseMap: Record<
  Phase,
  { label: string; glow: string; core: string; ring: string; expression: string }
> = {
  idle: {
    label: '准备好了',
    glow: 'rgba(20, 184, 166, 0.4)',
    core: '#2DD4BF',
    ring: '#5EEAD4',
    expression: '👋',
  },
  task: {
    label: '思考中',
    glow: 'rgba(56, 189, 248, 0.4)',
    core: '#38BDF8',
    ring: '#7DD3FC',
    expression: '🤔',
  },
  success: {
    label: '答对啦',
    glow: 'rgba(52, 211, 153, 0.4)',
    core: '#34D399',
    ring: '#6EE7B7',
    expression: '✨',
  },
  error: {
    label: '再试一次',
    glow: 'rgba(251, 113, 133, 0.4)',
    core: '#FB7185',
    ring: '#FDA4AF',
    expression: '😅',
  },
}

type CharacterProps = {
  phase: Phase
}

export function Character({ phase }: CharacterProps) {
  const palette = phaseMap[phase]
  const faceMotion =
    phase === 'success'
      ? { scale: [1, 1.08, 1] }
      : phase === 'error'
        ? { rotate: [0, -5, 5, 0] }
        : { y: [0, -3, 0] }

  return (
    <div className="relative mx-auto flex w-full max-w-[240px] flex-col items-center">
      <div
        className="absolute top-8 h-24 w-24 rounded-full blur-3xl transition-colors duration-500"
        style={{ background: palette.glow }}
      />
      <motion.div
        className="absolute top-1 h-44 w-44 rounded-full border border-white/8"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute top-4 h-36 w-36 rounded-full border border-dashed"
        style={{ borderColor: palette.ring }}
        animate={{ rotate: -360, scale: phase === 'success' ? [1, 1.06, 1] : 1 }}
        transition={{
          rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
          scale: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className="relative flex h-32 w-32 items-center justify-center rounded-[32px] shadow-2xl transition-colors duration-500"
        style={{ background: `linear-gradient(135deg, ${palette.core}, ${palette.ring})` }}
        animate={{
          y: phase === 'task' ? [-5, 5, -5] : [0, -10, 0],
          rotate: phase === 'success' ? [0, -10, 10, -10, 0] : 0,
        }}
        transition={{
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 0.5, ease: 'easeInOut' },
        }}
      >
        <div className="absolute inset-2 rounded-[24px] border border-white/20" />
        <div className="absolute inset-x-8 top-6 h-1 rounded-full bg-white/20" />
        <div className="absolute inset-x-10 bottom-7 h-1 rounded-full bg-black/12" />
        <motion.div
          className="text-5xl filter drop-shadow-md"
          animate={faceMotion}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {palette.expression}
        </motion.div>
      </motion.div>
      <div className="mt-5 text-center">
        <p className="text-lg font-bold text-white tracking-wide transition-colors duration-300">
          {palette.label}
        </p>
      </div>
    </div>
  )
}
