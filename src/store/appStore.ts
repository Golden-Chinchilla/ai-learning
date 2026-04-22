import { create } from 'zustand'

import type { AppState, InteractionData } from '../types/app'
import { taskOrder } from '../features/task-engine/taskRegistry'

const initialInteractionData: InteractionData = {
  selectedAngle: 0,
  hoverAngle: null,
  isDragging: false,
  elapsedMs: 0,
  attempts: 0,
  calibrationLocked: false,
  lockProgress: 0,
  feedbackState: 'searching',
}

export const useAppStore = create<AppState>((set) => ({
  activeTaskId: taskOrder[0],
  currentTaskIndex: 0,
  completedTasks: 0,
  totalTasks: taskOrder.length,
  phase: 'idle',
  score: 0.18,
  progress: 0,
  taskProgress: 0.12,
  interactionData: initialInteractionData,
  setActiveTaskId: (activeTaskId) => set({ activeTaskId }),
  setCurrentTaskIndex: (currentTaskIndex) => set({ currentTaskIndex }),
  setCompletedTasks: (completedTasks) => set({ completedTasks }),
  setPhase: (phase) => set({ phase }),
  updateScore: (score) => set({ score }),
  updateProgress: (progress) => set({ progress }),
  updateTaskProgress: (taskProgress) => set({ taskProgress }),
  setInteractionData: (interactionData) =>
    set((state) => ({
      interactionData: {
        ...state.interactionData,
        ...interactionData,
      },
    })),
  resetTask: () =>
    set({
      activeTaskId: taskOrder[0],
      currentTaskIndex: 0,
      completedTasks: 0,
      totalTasks: taskOrder.length,
      phase: 'idle',
      score: 0.18,
      progress: 0,
      taskProgress: 0.12,
      interactionData: initialInteractionData,
    }),
}))
