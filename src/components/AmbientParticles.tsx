import { motion } from 'framer-motion'

type AmbientParticlesProps = {
  phase: 'idle' | 'task' | 'success' | 'error'
}

const dots = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${6 + ((index * 11) % 84)}%`,
  top: `${8 + ((index * 17) % 72)}%`,
  size: 2 + (index % 3) * 2,
  delay: index * 0.2,
}))

export function AmbientParticles({ phase }: AmbientParticlesProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((dot) => (
        <motion.span
          key={dot.id}
          className={`absolute rounded-full ${
            phase === 'error' ? 'bg-rose-300/70' : 'bg-cyan-200/70'
          }`}
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            boxShadow:
              phase === 'success'
                ? '0 0 16px rgba(74, 222, 128, 0.85)'
                : phase === 'error'
                  ? '0 0 14px rgba(251, 113, 133, 0.8)'
                  : '0 0 12px rgba(103, 232, 249, 0.7)',
          }}
          animate={{
            y: phase === 'success' ? [-8, -30, -8] : [-4, -16, -4],
            x: phase === 'error' ? [0, -4, 4, 0] : [0, 4, 0],
            opacity:
              phase === 'success'
                ? [0.2, 1, 0.2]
                : phase === 'error'
                  ? [0.2, 0.9, 0.2]
                  : [0.12, 0.45, 0.12],
            scale: phase === 'success' ? [0.7, 1.4, 0.7] : [0.8, 1.1, 0.8],
          }}
          transition={{
            duration: phase === 'success' ? 2.6 : 4.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: dot.delay,
          }}
        />
      ))}
    </div>
  )
}
