import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type CenterStageProps = {
  children: ReactNode
}

export function CenterStage({ children }: CenterStageProps) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative min-h-[520px] p-3 md:p-4 lg:h-full lg:min-h-0 lg:overflow-hidden flex flex-col justify-center"
    >
      <div className="relative z-20 mx-auto w-full max-w-[980px]">
        {children}
      </div>
    </motion.main>
  )
}
