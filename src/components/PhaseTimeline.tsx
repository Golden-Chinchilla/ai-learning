import type { Phase } from '../types/app'

const steps: Array<{ id: Phase; label: string }> = [
  { id: 'idle', label: 'standby' },
  { id: 'task', label: 'task' },
  { id: 'success', label: 'success' },
  { id: 'error', label: 'error' },
]

type PhaseTimelineProps = {
  phase: Phase
}

export function PhaseTimeline({ phase }: PhaseTimelineProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {steps.map((step) => {
        const active = phase === step.id
        const visited =
          (phase === 'task' && step.id === 'idle') ||
          (phase === 'success' && (step.id === 'idle' || step.id === 'task')) ||
          (phase === 'error' && (step.id === 'idle' || step.id === 'task'))

        return (
          <div
            key={step.id}
            className={`rounded-2xl border px-3 py-3 ${
              active
                ? 'border-cyan-300/45 bg-cyan-300/12'
                : visited
                  ? 'border-emerald-300/25 bg-emerald-300/8'
                  : 'border-white/8 bg-white/4'
            }`}
          >
            <p className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.32em] text-slate-500">
              {step.id}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-100">{step.label}</p>
          </div>
        )
      })}
    </div>
  )
}
