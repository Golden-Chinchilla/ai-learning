import type { Phase } from '../types/app'

type StageFrameProps = {
  phase: Phase
  progress: number
  score: number
}

export function StageFrame({ phase, progress, score }: StageFrameProps) {
  return (
    <>
      <div className="pointer-events-none absolute inset-4 rounded-[28px] border border-white/8" />
      <div className="pointer-events-none absolute left-6 right-6 top-5 z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.34em] text-cyan-100/85">
            cortex-01 chamber
          </span>
          <span className="hidden rounded-full border border-white/8 bg-white/5 px-3 py-1 font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.3em] text-slate-400 md:inline-flex">
            phase // {phase}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Readout label="sync" value={`${Math.round(progress * 100)}`} />
          <Readout label="score" value={`${Math.round(score * 100)}`} />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-5 left-6 right-6 z-10 flex items-end justify-between gap-4">
        <div className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.36em] text-slate-500">
          signal lane // geometry hud
        </div>
        <div className="w-44">
          <div className="mb-2 flex items-center justify-between font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.28em] text-slate-500">
            <span>deck energy</span>
            <span>{Math.round(progress * 100)}%</span>
          </div>
          <div className="h-[3px] overflow-hidden rounded-full bg-white/8">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#22d3ee,#34d399)]"
              style={{ width: `${Math.max(progress * 100, 6)}%` }}
            />
          </div>
        </div>
      </div>

      <StageScale side="left" />
      <StageScale side="right" />

      <div className="pointer-events-none absolute inset-x-14 top-20 h-px bg-[linear-gradient(90deg,transparent,rgba(103,232,249,0.3),transparent)]" />
      <div className="pointer-events-none absolute inset-x-14 bottom-20 h-px bg-[linear-gradient(90deg,transparent,rgba(52,211,153,0.22),transparent)]" />
      <div className="corner-bracket left-5 top-5" />
      <div className="corner-bracket right-5 top-5 rotate-90" />
      <div className="corner-bracket bottom-5 left-5 -rotate-90" />
      <div className="corner-bracket bottom-5 right-5 rotate-180" />
    </>
  )
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-slate-950/55 px-3 py-2 text-right">
      <div className="font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.28em] text-slate-500">
        {label}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-100">{value}</div>
    </div>
  )
}

function StageScale({ side }: { side: 'left' | 'right' }) {
  return (
    <div
      className={`pointer-events-none absolute bottom-24 top-24 z-10 flex w-10 flex-col items-center justify-between ${
        side === 'left' ? 'left-3' : 'right-3'
      }`}
    >
      <span className="font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.28em] text-slate-600">
        100
      </span>
      <div className="relative h-full w-px bg-[linear-gradient(180deg,rgba(103,232,249,0.1),rgba(255,255,255,0.04),rgba(52,211,153,0.1))]">
        {Array.from({ length: 6 }, (_, index) => (
          <span
            key={`${side}-${index}`}
            className={`absolute h-px w-3 bg-slate-600/70 ${side === 'left' ? '-left-3' : 'left-0'}`}
            style={{ top: `${index * 20}%` }}
          />
        ))}
      </div>
      <span className="font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.28em] text-slate-600">
        000
      </span>
    </div>
  )
}
