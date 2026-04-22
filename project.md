你现在是一个资深前端架构师 + Creative Dev（偏交互与视觉工程），需要从 0 开始实现一个高质量 Web Demo，用于面试展示。

# 🎯 项目目标

构建一个「视觉规律训练」Web Demo（代号：CORTEX-01），用于面试展示。

这一版以当前代码语义为准，整体方向是：

* 友好、积极、易上手的学习型交互
* 强反馈、强状态感、低学习成本
* SVG / 动态几何交互能力
* 实时反馈（接近 0ms）
* 状态驱动 UI（类似游戏化学习流程）

这个 Demo 需要在 1~3 分钟体验内，完整展示一个闭环：
**待机/引导 → 做题 → 实时反馈 → 结果反馈（成功/失败）**

---

# 🧠 产品概念

这一版不是偏硬核“驾驶舱模拟器”，而是：
用户进入一个带有 AI 伙伴陪伴的视觉规律训练空间，完成一轮轻量但反馈明确的几何规律任务。

整体 UI 参考：

* Duolingo 式的正反馈与轻游戏感
* Brilliant 式的几何推理任务
* 深色模式下的学习产品界面

---

# 🧩 功能范围（必须只做这些，不要扩展）

只实现一个任务：

## 1. 场景 1：待机（Idle）

* 中央：欢迎引导区 + 主 CTA
* 左侧：AI 伙伴角色 + 雷达/能力图
* 右侧：系统状态 + 开始按钮
* 整体：深色学习界面，具备清晰层级与轻量动态感

## 2. 场景 2：任务（核心）

实现一个「可视化几何规律题」：

👉 示例任务（必须实现）：

* 屏幕中央展示 3 个几何图形（SVG）
* 存在规律（旋转 / 数量 / 位置）
* 用户需要拖动或选择第 4 个图形

👉 必须支持：

* 拖拽 / 点击交互
* 实时视觉反馈（hover / active / preview）
* 用户操作时实时计算评分（不要等提交）

## 3. 场景 3：结果反馈

两种情况：

### 成功：

* 角色切换到 success 状态
* 轻量庆祝感
* 雷达图扩张
* 显示明确的成功结果与继续按钮

### 失败：

* 高亮错误点
* 显示明确的失败结果与错误角度
* 允许 retry

---

# ⚙️ 技术栈（必须遵守）

使用以下技术：

* React
* TypeScript
* Vite
* TailwindCSS（用于快速 UI）
* Framer Motion（动画）
* SVG（核心交互）
* Zustand（轻量状态管理）

禁止：

* 不要引入重量级 UI 框架（如 Antd）
* 不要引入复杂后端
* 不要使用 Next.js（纯前端即可）

---

# 🧱 架构要求

## 1. 状态管理（关键）

必须用 Zustand 设计一个全局状态：

```ts
type AppState = {
  phase: 'idle' | 'task' | 'success' | 'error'
  score: number
  progress: number
  interactionData: any
  setPhase: (p) => void
  updateScore: (v) => void
}
```

所有 UI 必须由 state 驱动（不能写死）。

---

## 2. 组件结构（必须按这个拆）

```ts
App
 ├── Layout
 │    ├── LeftPanel (角色 + 雷达图)
 │    ├── CenterStage (任务区)
 │    ├── RightPanel (控制 + 信息)
 │
 ├── Character (支持状态切换)
 ├── RadarChart (SVG)
 ├── TaskEngine
 │    ├── PatternTask (几何题)
 │    ├── InteractiveCanvas (SVG交互层)
 │
 ├── FeedbackLayer
```

---

## 3. 任务引擎（重点）

必须做成“配置驱动”：

```ts
const taskConfig = {
  pattern: 'rotation',
  difficulty: 'medium',
  correctAnswer: 90,
  scoring: {
    accuracy: 0.7,
    speed: 0.3
  }
}
```

---

## 4. 实时评分（必须实现）

用户操作时：

* 拖动角度 → 实时计算误差
* 分数实时变化
* UI 实时更新

不得等点击提交才计算。

---

## 5. SVG 交互（核心能力展示）

必须包含：

* transform（rotate / scale）
* path 或 polygon
* hover 高亮
* active 状态
* 动态更新属性

---

## 6. 动画要求

使用 Framer Motion 实现：

* 场景切换（fade + scale）
* 面板入场
* 分数变化动画
* 雷达图扩张动画
* 角色和结果态具备轻量状态动画

不要做复杂炫技，但要流畅。

---

# 🎨 视觉风格（以当前代码为准）

风格要求：

* 深色背景
* 明亮绿色作为主激励色
* 青绿色 / 蓝绿色作为辅助反馈色
* 卡片式学习产品布局
* 圆角、按钮感、可点击感明确
* 整体观感更接近「高完成度学习产品 demo」，而不是纯科技舱模拟

---

# ⚡ 性能要求

必须做到：

* 所有交互即时响应
* 不依赖后端
* 不允许明显卡顿
* 动画 < 60fps 不可接受

---

# 🧪 验收标准（必须满足）

完成后必须满足：

1. 有完整 3 个阶段（idle / task / result）
2. 用户能真实完成一次交互任务
3. 分数是实时变化的
4. UI 有明显的学习产品完成度和互动反馈感
5. 动效是流畅的（不是简单 show/hide）
6. 代码结构清晰（组件拆分合理）

---

# 🚀 输出要求

请直接输出：

1. 项目初始化代码（Vite + React + TS）
2. 完整目录结构
3. 核心组件代码（至少：

   * App
   * Zustand store
   * PatternTask
   * RadarChart）
4. 可运行的最小版本（不要伪代码）

# 竞品参考
https://www.duolingo.com/
https://brilliant.org/
