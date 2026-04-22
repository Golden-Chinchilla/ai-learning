import type { TaskConfig } from '../../types/app'

type TaskBriefingProps = {
  task: TaskConfig
}

export function TaskBriefing({ task }: TaskBriefingProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <BriefingCard label="task kind" value={task.kind} />
      <BriefingCard label="pattern" value={task.pattern} />
      <BriefingCard label="difficulty" value={task.difficulty} />
    </div>
  )
}

function BriefingCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/6 p-5">
      <p className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.34em] text-slate-500">
        {label}
      </p>
      <h2 className="mt-3 text-xl font-semibold text-slate-50">{value}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-300/78">
        Runtime configuration supplied by the task registry.
      </p>
    </div>
  )
}
