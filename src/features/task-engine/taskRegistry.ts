import type { TaskConfig } from '../../types/app'
import { patternTaskConfig, patternTaskConfigs } from '../../config/taskConfig'

export const taskRegistry: Record<string, TaskConfig> = {
  ...Object.fromEntries(patternTaskConfigs.map((task) => [task.id, task])),
}

export function getTaskConfig(taskId: string) {
  return taskRegistry[taskId] ?? patternTaskConfig
}

export const taskCatalog = patternTaskConfigs
export const taskOrder = patternTaskConfigs.map((task) => task.id)
