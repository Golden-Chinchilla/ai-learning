import type { TaskConfig } from '../types/app'

export const patternTaskConfigs: TaskConfig[] = [
  {
    id: 'cortex-01-pattern-rotation',
    kind: 'pattern',
    pattern: 'rotation',
    difficulty: 'medium',
    title: '图形旋转校准',
    brief: '转动缺失图形，让整组图形继续保持同样的旋转节奏。',
    prompt: '观察前三个图形的旋转变化，把缺失图形调整到正确角度。',
    rotationStep: 45,
    sequence: [0, 45, 90],
    correctAnswer: 135,
    tolerance: 8,
    optionSet: [90, 135, 180, 225],
    scoring: {
      accuracy: 0.7,
      speed: 0.3,
    },
  },
  {
    id: 'cortex-02-pattern-rotation',
    kind: 'pattern',
    pattern: 'rotation',
    difficulty: 'medium',
    title: '节奏旋转判断',
    brief: '继续观察每一步的角度变化，把第四个图形补全。',
    prompt: '前三个图形每次都在固定角度前进，找出第四个图形该停在哪里。',
    rotationStep: 60,
    sequence: [30, 90, 150],
    correctAnswer: 210,
    tolerance: 8,
    optionSet: [150, 180, 210, 240],
    scoring: {
      accuracy: 0.72,
      speed: 0.28,
    },
  },
  {
    id: 'cortex-03-pattern-rotation',
    kind: 'pattern',
    pattern: 'rotation',
    difficulty: 'hard',
    title: '终局角度推演',
    brief: '最后一题会拉大旋转跨度，需要更快看出变化规律。',
    prompt: '看清前三个图形的步进方式，把最后一个图形转到正确终点。',
    rotationStep: 90,
    sequence: [15, 105, 195],
    correctAnswer: 285,
    tolerance: 8,
    optionSet: [195, 240, 285, 330],
    scoring: {
      accuracy: 0.74,
      speed: 0.26,
    },
  },
]

export const patternTaskConfig = patternTaskConfigs[0]
