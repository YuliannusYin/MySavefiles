# MySavefiles UI

MySavefiles（我的存档）的定制 UI 组件库。零依赖、框架无关：纯 CSS 令牌 + 纯 CSS 组件样式 + 原生 JS 行为层。将来无论选哪种技术架构，渲染层都可以整体替换，令牌与变体矩阵不变。

**版本 2.0.0 · 视觉方向：青玉书房**（2026-12-23 全新设计，替代 1.x 琥珀金版）

## 三条架构原则

1. **令牌先行**：全部视觉语言收敛为纯 CSS 设计令牌（`ms-tokens.css` 是唯一事实源），任何渲染层消费同一套变量；组件内出现裸色值/裸像素即缺陷。
2. **正交变体矩阵**：`color × variant × size × rounded`。`[data-color]` 一处映射服务所有组件；所有控件共享一条 `--ms-size-*` 尺寸刻度，同尺寸控件像素级同高对齐。
3. **分层与克制**：令牌 → 核心工具类 → 组件三层，不多不少；图标一律内联 SVG registry，绝不联网；暗色模式靠一个根类 `.ms-dark` 切换（翻转明度梯度 + 覆盖语义层）。

## 视觉方向：青玉书房

| 决策 | 取值 | 理由 |
|---|---|---|
| 主色 | 青玉 teal（OKLCH hue 192） | 「存档/收藏」需要安静、可久看的颜色；与旧版琥珀金明确区隔 |
| 中性色 | 暖纸灰（hue 85，低彩度） | 书房纸感，页面像一层薄纸而不是塑料 |
| 表面层级 | 四档微明度（l0–l3） | 靠明度差分层，不靠粗边框与重阴影 |
| 媒体类型色 | book 赭 / video 茜 / game 靛 / audio 藤紫 | 四类媒体各有一个可识别色相，贯穿封面占位、角标、徽标 |
| 状态语义 | 想做→info / 在做→warning / 已做→success / 弃坑→neutral | 与 shelves 数据模型一一对应，颜色永远配圆点 + 文字 |

色板用 OKLCH 感知均匀生成：10 条色阶共享同一条明度梯度与彩度梯度，暗色只翻转梯度数组，77 个色阶自动翻转，无需逐条 dark 覆盖。

## 文件

| 文件 | 职责 |
|---|---|
| `ms-tokens.css` | **唯一视觉事实源**：原始值层（OKLCH 梯度）→ 语义层 → 组件层变量；`.ms-dark` 暗色覆盖 |
| `ms-ui.css` | 组件样式，只消费令牌；`data-color/variant/size/rounded` 正交注入 |
| `ms-ui.js` | 行为层：内联 SVG registry、主题切换、dropdown/modal/drawer/toast/tabs/collapse/rating/vocab/status picker、渐显。暴露 `window.MsUI` |
| `index.html` | 组件陈列室：全部令牌与组件可视化，可交互（明暗切换、圆角旋钮） |
| `tokens.md` | 令牌规范文档（含对比度实测表） |
| `components.md` | 39 个组件规格 + 变体矩阵 + 页面/数据模型映射 |

## 使用

```html
<link rel="stylesheet" href="ms-tokens.css">
<link rel="stylesheet" href="ms-ui.css">
<script src="ms-ui.js" defer></script>

<!-- 一个按钮 = 类 + 正交属性 -->
<button class="ms-btn" data-variant="solid" data-color="primary" data-size="md" data-rounded="md">入架</button>
```

- 暗色：`<html class="ms-dark">`，或 `MsUI.setTheme('dark')`（自动持久化 + 跟随系统）。
- 圆角全局旋钮：`document.documentElement.style.setProperty('--ms-radius-scale', '1.5')`。
- 图标：`<i data-icon="book"></i>`（初始化自动替换为内联 SVG），或 `MsUI.icon('book')`。

## 组件总览（39）

**通用（30）**：Button、IconButton、Link、Input、Textarea、Select、Checkbox、Radio、Switch、Slider、Tabs、Breadcrumb、Pagination、Dropdown、Steps、Alert、Toast、Modal、Drawer、Tooltip、Progress、Skeleton、Card、Table、Badge、Tag、Avatar、Empty、Collapse、Divider。

**领域（9）**：MsCover（三规格封面）、MsWorkCard（compact/sparse）、MsStatusBadge、MsStatusPicker（设置即入架/清空即下架）、MsLogItem、MsVocabPicker（词库点选+当场扩充）、MsRating（10 分制可空）、MsSaveIndicator、MsViewToggle。

## 设计红线

- 组件内禁止裸色值、裸像素字号/圆角/阴影——全部 `var(--ms-*)`。
- 状态不得仅靠颜色表达（一律配图标/圆点/文字）。
- 禁止 `outline: none` 无替代：聚焦 = 双环阴影（内环切开背景 + 外环当前色），outline 仅兜底。
- 触摸目标 ≥ 44px（`lg` 尺寸起）；数字密集场景一律 `tabular-nums`。
- 尊重 `prefers-reduced-motion`。
