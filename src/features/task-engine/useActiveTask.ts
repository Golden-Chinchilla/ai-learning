import { getTaskConfig } from './taskRegistry'
import { useAppStore } from '../../store/appStore'

export function useActiveTask() {
  const activeTaskId = useAppStore((state) => state.activeTaskId)
  return getTaskConfig(activeTaskId)
}
