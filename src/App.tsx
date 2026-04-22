import { CenterStage } from './components/CenterStage'
import { FeedbackLayer } from './components/FeedbackLayer'
import { Layout } from './components/Layout'
import { LeftPanel } from './components/LeftPanel'
import { RightPanel } from './components/RightPanel'
import { TaskEngine } from './features/task-engine/TaskEngine'
import { audioEngine } from './lib/audio'
import { getTaskMetrics } from './lib/score'
import { useAppStore } from './store/appStore'
import { useActiveTask } from './features/task-engine/useActiveTask'
import { useEffect, useRef } from 'react'
import { getTaskConfig, taskOrder } from './features/task-engine/taskRegistry'

function App() {
  const task = useActiveTask()
  const phase = useAppStore((state) => state.phase)
  const score = useAppStore((state) => state.score)
  const progress = useAppStore((state) => state.progress)
  const taskProgress = useAppStore((state) => state.taskProgress)
  const interactionData = useAppStore((state) => state.interactionData)
  const currentTaskIndex = useAppStore((state) => state.currentTaskIndex)
  const completedTasks = useAppStore((state) => state.completedTasks)
  const totalTasks = useAppStore((state) => state.totalTasks)
  const setActiveTaskId = useAppStore((state) => state.setActiveTaskId)
  const setCurrentTaskIndex = useAppStore((state) => state.setCurrentTaskIndex)
  const setCompletedTasks = useAppStore((state) => state.setCompletedTasks)
  const setPhase = useAppStore((state) => state.setPhase)
  const setInteractionData = useAppStore((state) => state.setInteractionData)
  const updateProgress = useAppStore((state) => state.updateProgress)
  const updateTaskProgress = useAppStore((state) => state.updateTaskProgress)
  const resetTask = useAppStore((state) => state.resetTask)
  const previousPhaseRef = useRef(phase)

  useEffect(() => {
    if (previousPhaseRef.current !== phase) {
      if (phase === 'success') {
        audioEngine.playSuccess()
        const nextCompletedTasks = Math.min(totalTasks, currentTaskIndex + 1)
        setCompletedTasks(nextCompletedTasks)
        updateProgress(nextCompletedTasks / totalTasks)
      } else if (phase === 'error') {
        audioEngine.playError()
      }
      previousPhaseRef.current = phase
    }
  }, [
    currentTaskIndex,
    phase,
    setCompletedTasks,
    totalTasks,
    updateProgress,
  ])

  const prepareTask = (taskId = task.id) => {
    const nextTask = getTaskConfig(taskId)
    setInteractionData({
      selectedAngle: nextTask.sequence.at(-1) ?? 0,
      hoverAngle: null,
      isDragging: false,
      attempts: 0,
      elapsedMs: 0,
      calibrationLocked: false,
      lockProgress: 0,
      feedbackState: 'searching',
    })
    updateTaskProgress(0.12)
  }

  const handlePrimaryAction = () => {
    audioEngine.unlock()

    if (phase === 'idle') {
      audioEngine.playStart()
      prepareTask()
      setPhase('task')
      return
    }

    if (phase === 'task') {
      audioEngine.playTap()
      const isMatch = getTaskMetrics(
        interactionData.selectedAngle,
        interactionData.elapsedMs,
        task,
      ).calibrationLocked
      setPhase(isMatch ? 'success' : 'error')
      updateTaskProgress(isMatch ? 1 : Math.max(taskProgress, 0.54))
      return
    }

    if (phase === 'error') {
      audioEngine.playTap()
      prepareTask()
      setPhase('task')
      return
    }

    if (phase === 'success') {
      const isLastTask = currentTaskIndex >= totalTasks - 1

      if (isLastTask) {
        audioEngine.playStart()
        resetTask()
        return
      }

      const nextTaskIndex = currentTaskIndex + 1
      const nextTaskId = taskOrder[nextTaskIndex]
      audioEngine.playStart()
      setCurrentTaskIndex(nextTaskIndex)
      setActiveTaskId(nextTaskId)
      prepareTask(nextTaskId)
      setPhase('task')
      return
    }

    audioEngine.playStart()
    prepareTask()
    setPhase('task')
  }

  const handleSecondaryAction = () => {
    audioEngine.playTap()
    resetTask()
  }

  return (
    <div className="min-h-screen font-sans">
      <div className="relative z-10">
        <Layout
          left={<LeftPanel phase={phase} score={score} progress={taskProgress} />}
          center={
            <CenterStage>
              <FeedbackLayer phase={phase} />
              <TaskEngine
                onPrimaryAction={handlePrimaryAction}
                onSecondaryAction={handleSecondaryAction}
              />
            </CenterStage>
          }
          right={
            <RightPanel
              phase={phase}
              score={score}
              progress={progress}
              currentTaskIndex={currentTaskIndex}
              totalTasks={totalTasks}
              completedTasks={completedTasks}
              attempts={interactionData.attempts}
              feedbackState={interactionData.feedbackState}
              lockProgress={interactionData.lockProgress}
              onPrimaryAction={handlePrimaryAction}
            />
          }
        />
      </div>
    </div>
  )
}

export default App
