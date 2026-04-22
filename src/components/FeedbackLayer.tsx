import { AnimatePresence, motion } from 'framer-motion'

import type { Phase } from '../types/app'

type FeedbackLayerProps = {
  phase: Phase
}

export function FeedbackLayer({ phase }: FeedbackLayerProps) {
  if (phase !== 'success' && phase !== 'error') {
    return null
  }

  const isSuccess = phase === 'success'

  return (
    <AnimatePresence>
      <motion.div
        key={phase}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.28 }}
        className={`pointer-events-none absolute inset-x-0 top-6 z-20 mx-auto max-w-sm rounded-full px-6 py-3 text-center shadow-lg backdrop-blur-md ${
          isSuccess ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
        }`}
      >
        <motion.p
          className="font-bold"
          animate={{ opacity: [0.72, 1, 0.72] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {isSuccess ? '规律匹配成功，做得漂亮。' : '这次还没对上，再换个角度试试。'}
        </motion.p>
      </motion.div>
    </AnimatePresence>
  )
}
