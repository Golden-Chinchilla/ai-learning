import type { TaskConfig, TaskMetrics } from '../types/app'

export function normalizeAngle(angle: number) {
  return ((angle % 360) + 360) % 360
}

export function getAngleDelta(from: number, to: number) {
  const delta = Math.abs(normalizeAngle(from) - normalizeAngle(to))
  return Math.min(delta, 360 - delta)
}

export function calculatePatternScore(
  angle: number,
  elapsedMs: number,
  config: TaskConfig,
) {
  const accuracyRatio = 1 - getAngleDelta(angle, config.correctAnswer) / 180
  const speedRatio = 1 - Math.min(elapsedMs / 12000, 1)
  const score =
    accuracyRatio * config.scoring.accuracy +
    speedRatio * config.scoring.speed

  return Math.max(0, Math.min(1, score))
}

export function getTaskMetrics(
  angle: number,
  elapsedMs: number,
  config: TaskConfig,
): TaskMetrics {
  const angleError = getAngleDelta(angle, config.correctAnswer)
  const accuracyScore = Math.max(0, 1 - angleError / 180)
  const speedScore = Math.max(0, 1 - Math.min(elapsedMs / 12000, 1))
  const totalScore = calculatePatternScore(angle, elapsedMs, config)

  return {
    angleError,
    accuracyScore,
    speedScore,
    totalScore,
    elapsedMs,
    calibrationLocked: angleError <= config.tolerance,
  }
}

export function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`
}
