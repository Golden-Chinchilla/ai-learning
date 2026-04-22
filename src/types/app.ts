export type Phase = 'idle' | 'task' | 'success' | 'error'
export type TaskKind = 'pattern'
export type PatternRule = 'rotation' | 'quantity' | 'position'
export type TaskDifficulty = 'easy' | 'medium' | 'hard'

export type TaskConfig = {
  id: string
  kind: TaskKind
  pattern: PatternRule
  difficulty: TaskDifficulty
  title: string
  brief: string
  prompt: string
  rotationStep: number
  sequence: number[]
  correctAnswer: number
  tolerance: number
  optionSet: number[]
  scoring: {
    accuracy: number
    speed: number
  }
}

export type TaskMetrics = {
  angleError: number
  accuracyScore: number
  speedScore: number
  totalScore: number
  elapsedMs: number
  calibrationLocked: boolean
}

export type FeedbackState = 'searching' | 'approaching' | 'locked'

export type InteractionData = {
  selectedAngle: number
  hoverAngle: number | null
  isDragging: boolean
  elapsedMs: number
  attempts: number
  calibrationLocked: boolean
  lockProgress: number
  feedbackState: FeedbackState
}

export type AppState = {
  activeTaskId: string
  currentTaskIndex: number
  completedTasks: number
  totalTasks: number
  phase: Phase
  score: number
  progress: number
  taskProgress: number
  interactionData: InteractionData
  setActiveTaskId: (taskId: string) => void
  setCurrentTaskIndex: (index: number) => void
  setCompletedTasks: (count: number) => void
  setPhase: (phase: Phase) => void
  updateScore: (score: number) => void
  updateProgress: (progress: number) => void
  updateTaskProgress: (progress: number) => void
  setInteractionData: (interactionData: Partial<InteractionData>) => void
  resetTask: () => void
}
