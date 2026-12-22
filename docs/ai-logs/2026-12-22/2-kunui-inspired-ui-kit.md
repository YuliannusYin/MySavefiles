# 参考 KunUI 体系为 MySavefiles 高定一套 UI 组件库

日期：2026-12-22
类型：feat
分支/提交：无（设计文档与静态组件库，未纳入版本管理）

## 背景现象

用户给出参考站点 `https://ui.kungal.com`，要求"为这个项目高定一套 UI 组件"，落在 `design-docs/ui/`。上一轮已交付一个手写零依赖的 HTML 原型，用户追问过是否用了大厂组件库 —— 说明对"自研 / 借鉴的边界"敏感，这次需要把参考关系讲清楚。

## 根因分析

调研参考站点（主站被内容安全拦截，改用组件子页、GitHub `llms.txt`、npm/yarn 包说明、论坛帖交叉印证）得出 KunUI 的关键事实：

- 定位「专为 ACGN 网站设计的现代无头 UI 组件库」，89 个 Vue 组件；Vue/Nuxt 渲染层 + Tailwind v4；AGPL-3.0。
- 分层：`@kungal/ui-tokens`（纯 CSS 令牌）→ `@kungal/ui-core`（cn / 变体矩阵 / radius / 图标 registry / 类型）→ 渲染层。跨框架靠共享令牌保证视觉一致。
- 令牌体系：7 语义色 × 11 级色阶，**OKLCH 感知均匀生成**，暗色下**整条色阶翻转**；on-color 前景由对比度生成、明暗两模式 ≥ WCAG AA；5 档圆角 + `--kun-radius-scale` 运行时旋钮；统一 size `xs…xl`（md=38px）；z-index 分层；`ease-kun-*` / `--kun-dur-*` 动效 token；`.kun-dark-mode` 切类。
- 变体矩阵：`color × variant(solid/bordered/light/flat/shadow) × size × rounded`。
- 图标 bundled inline SVG，绝不联网；`KunNull` 吉祥物、`KunRating`、`KunShatter` 等带 ACGN 气质。

结论：**借体系、不借代码**。直接引入不可用（架构方案 A/B 未拍板不能绑框架、89 个组件大半用不上、AGPL 与"数据主权"调性冲突），但令牌先行、正交变体矩阵、分层三点完全适用。

## 改动清单

`design-docs/ui/` 下 7 个文件：

- `README.md`：定位、借鉴点对照表、高定点、设计原则、使用方式、组件总览。
- `tokens.md`：令牌规范。语义色按「存档」气质重定（`primary` 琥珀金，替代 KunUI 的社区蓝）；四种状态独占语义色（want→info / doing→warning / done→success / abandoned→default）；表面层级、文字、圆角、尺寸、z-index、动效、暗色翻转、换肤。
- `components.md`：37 个组件规范（8 个领域专属）+ 变体矩阵 + 组件→页面/数据模型对照表。
- `ms-tokens.css`：**唯一视觉事实源**。用共享明度/彩度梯度数组 + 色相/彩度基准，声明 7×11 个 OKLCH 色阶；`.ms-dark` 只翻转梯度数组即让 77 个色阶自动翻转，不需要逐条 dark 覆盖。
- `ms-ui.css`：组件样式，只消费令牌。`[data-color]` 一份映射服务所有组件，`data-variant/size/rounded` 正交组合。
- `ms-ui.js`：行为层（内联 SVG registry、tooltip、dropdown、modal、toast、toggle 组、10 分制 rating、词库新增），事件委托 + `data-*` 驱动，暴露 `window.MsUI`。
- `index.html`：组件陈列室，参考 KunUI 文档站布局（侧栏锚点 + 分区示例），可视化全部令牌与组件；带明暗切换与圆角旋钮。

高定部分（通用组件库没有的）：`MsCover` 三规格、`MsWorkCard` compact/sparse、`MsStatusBadge` 状态本地化、`MsStatusPicker`（设置即入架/清空即下架）、`MsLogItem`、`MsVocabPicker`（词库点选+当场扩充）、`MsRating`（10 分制可空）、`MsSaveIndicator`、`MsViewToggle`、`MsStatCard`。

## 验证方式

- `node --check ms-ui.js` 与抽取 `index.html` 内联脚本检查：语法通过。
- 脚本比对「令牌定义 vs CSS/HTML 中的 `var(--ms-*)` 引用」：215 个定义、101 个引用，仅 `--ms-cover-bg` 未静态定义（由内联 style 传入且有 fallback，符合预期）。
- 浏览器打开 `design-docs/ui/index.html`：色板、组件示例、明暗切换、圆角旋钮、Modal/Toast/Tooltip/Dropdown、词库新增、评分点击均可交互。

## 修复过的问题

- 首轮校验发现 `--ms-c*` / `--ms-r` 只在 `[data-color]` / `[data-rounded]` 上定义，未写这些属性的组件会样式失效 → 在 `:root` 加默认兜底。
- `.ms-btn` / `.ms-card` 曾重复定义 `--ms-r`，会覆盖 `data-rounded` 档位 → 删除重复定义，让旋钮生效。

## 遗留事项

- 架构方案 A/B 未定，组件库保持框架无关；若选 B，只需把 `ms-ui.js` 行为层换成 Vue/React 组件，令牌与变体矩阵不变。
- 未做真实封面图上传/压缩（属 specs §7 错误处理范畴，等架构确定）。
- 音频类设计已覆盖封面规格与类型映射；2026-12-22 同日决定取消"暂缓"，音频与其余三类同为正式范围（见 `4-audio-in-scope.md`）。
