# MySavefiles UI · 项目高定组件库

> 参考 [KunUI](https://ui.kungal.com) 的设计体系，为 MySavefiles 定制的一套轻量组件规范与实现。
> 命名前缀 `Ms`，CSS 变量前缀 `--ms-`，暗色类 `.ms-dark`。

## 1. 为什么要"高定"，而不是直接用 KunUI

KunUI 是「专为 ACGN 网站设计的现代无头组件库」，和本项目记录游戏 / 动漫 / 小说 / 影视的调性天然契合。但直接引入并不合适：

| KunUI 的现实 | 本项目的现实 |
| --- | --- |
| Vue 3 / Nuxt 4 渲染层，依赖 Tailwind v4 | 架构方案（A 真文件 / B 本地服务+SQLite）**尚未拍板**，不能绑框架 |
| 89 个组件，含 Chat、Lightbox、Markdown 等 | 单用户、单机、纯手动录入，用不上社区与富文本组件 |
| AGPL-3.0 | 项目愿景是「数据主权」，依赖越少越好 |
| 语义色面向 Galgame 社区 | 需要表达四种状态、四类媒体、封面三规格 |

所以采取**借体系、不借代码**的做法：把 KunUI 最值得学的三件事搬过来，其余按项目重新裁剪。

## 2. 从 KunUI 借鉴了什么

1. **令牌先行**：视觉语言收敛成纯 CSS 设计令牌（`@kungal/ui-tokens` 的思路），任何渲染层都消费同一套变量。
2. **正交变体矩阵**：`color × variant × size × rounded`，组件共享一套尺寸刻度，同尺寸控件能像素级对齐。
3. **分层与克制**：令牌 → 核心工具类 → 组件；图标内联 SVG、绝不联网；暗色模式靠一个根类切换。

具体对应关系：

| KunUI | 本项目 | 说明 |
| --- | --- | --- |
| 7 语义色 × 11 级 OKLCH 色阶 | 同体系，语义色重定 | 见 `tokens.md §2` |
| on-color 由对比度生成 / WCAG AA | 同约束 | 实心配色明暗两模式均 ≥ AA |
| 5-bucket radius + `--kun-radius-scale` | `--ms-radius-scale` | 运行时旋钮，全站圆角实时可调 |
| 统一 size `xs…xl`，md=38px | 照搬刻度 | 表单控件与按钮同行对齐 |
| `ease-kun-*` / `--kun-dur-*` | `--ms-ease-*` / `--ms-dur-*` | 尊重 `prefers-reduced-motion` |
| `solid/bordered/light/flat/shadow` | 照搬 5 种 variant | 组件视觉语言统一 |
| `kun-dark-mode` | `.ms-dark` | 根元素切类 |
| bundled inline SVG icons | 内联 SVG registry | 离线可用，不请求 Iconify |
| `KunNull` 吉祥物 / `KunRating` | `MsNull` / `MsRating` | 保留 ACGN 气质，但改为空状态与 10 分制 |

## 3. 高定了什么

- **语义色重定**：以「存档 / 档案」气质取代社区感，`primary` 为琥珀金，四种状态各有专属语义色（详见 `tokens.md §2.2`）。
- **领域组件**：通用组件库不会有的 `MsCover`、`MsWorkCard`、`MsStatusBadge`、`MsStatusPicker`、`MsLogItem`、`MsVocabPicker`、`MsSaveIndicator`、`MsViewToggle`。它们直接对应 `design-docs/page/` 与 `design-docs/data-model/` 的定义。
- **状态本地化**：`want/doing/done/abandoned` 按媒体类型显示不同措辞（游戏=想玩/在玩/通关/弃坑，书籍=想读/在读/读完/弃读…），这是 `MsStatusBadge` 的内建职责。
- **封面三规格**：portrait 2:3 / landscape 16:10 / square 1:1，对应 book / video·game / audio 的封面字段。
- **词库点选 + 当场扩充**：`MsVocabPicker` 内建「预设词库点选 + 可当场扩充」，呼应 `design-docs/0.md` 决策 4（词库本身是存档数据）。
- **微观质感令牌化**：微明度分层、聚焦双环、暗色字重降档、等宽数字、Grid 折叠、复制对勾自隐等手感细则，全部收敛到 `ms-tokens.css` 的一组变量，组件层只消费（见 `tokens.md §9`）。加细节而不让样式散落，是这套分层架构的直接收益。

## 4. 设计原则（沿用项目原则，冲突时前者胜）

1. **数据主权** —— 零外部依赖、零网络请求、零账号，纯 CSS/JS，离线可用。
2. **迁移无损** —— 组件库只有 3 个静态文件，随存档一起复制即可。
3. **低门槛** —— 浏览器打开 `index.html` 就能看到全部组件效果，不需要构建。
4. **克制** —— 组件按项目页面裁剪，不做同步 / 社区 / 移动端优先。

## 5. 目录

```
design-docs/ui/
├── README.md       本文件：定位、借鉴点、高定点、原则、使用方式
├── tokens.md       设计令牌规范：色阶、表面、圆角、尺寸、层级、动效、暗色、微观质感
├── components.md   组件规范：清单、变体矩阵、每个组件的 API 与状态
├── ms-tokens.css   令牌实现（纯 CSS，零依赖，唯一视觉事实源）
├── ms-ui.css       组件样式实现（只消费令牌）
├── ms-ui.js        交互增强（浮层、提示、消息、标签输入、评分、折叠、复制、渐显）
└── index.html      组件陈列室：参考 KunUI 文档站布局的可视化 showcase
```

分层与 KunUI 一致：**`ms-tokens.css` 是唯一视觉事实源**，`ms-ui.css` 不得写死颜色，`ms-ui.js` 只管行为不管外观。

## 6. 使用方式

```html
<link rel="stylesheet" href="ms-tokens.css" />
<link rel="stylesheet" href="ms-ui.css" />
<script src="ms-ui.js" defer></script>
```

- 暗色：在 `<html>` 或 `<body>` 加 `ms-dark` 类。
- 圆角：调 `--ms-radius-scale`（默认 `1`，可 `0` ~ `1.5`），全站实时生效。
- 换肤：只覆盖 `--ms-<color>-500` 等色相变量即可重定品牌色，不必改组件。
- 架构确定后：若选方案 A（纯静态），可直接复用；若选方案 B（本地服务），CSS 原样保留，仅把 `ms-ui.js` 的行为层换成 Vue/React 组件即可 —— 令牌与变体矩阵不变，视觉天然一致。

## 7. 组件总览

| 分类 | 组件 |
| --- | --- |
| 基础 | `MsButton` `MsIcon` `MsCard` `MsDivider` `MsBadge` `MsChip` `MsTag` `MsKbd` `MsNull` `MsProgress` `MsSkeleton` |
| 表单 | `MsInput` `MsTextarea` `MsSelect` `MsTagInput` `MsVocabPicker` `MsRating` `MsSwitch` `MsCheckBox` `MsFileInput` `MsSearch` |
| 导航 | `MsNavItem` `MsTab` `MsBreadcrumb` `MsPagination` `MsViewToggle` |
| 浮层与反馈 | `MsTooltip` `MsDropdown` `MsModal` `MsDrawer` `MsMessage` `MsCollapse` `MsCopy` |
| 领域（高定） | `MsCover` `MsWorkCard` `MsStatusBadge` `MsStatusPicker` `MsLogItem` `MsStatCard` `MsSaveIndicator` |

共 39 个，其中 8 个为领域专属组件。详见 `components.md`。
