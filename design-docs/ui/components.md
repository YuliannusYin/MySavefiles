# 组件规范 · Components

> 39 个组件，8 个为领域专属。组件名用 `Ms*` 作概念标识，HTML 用 `ms-*` 类名 + `data-*` 属性驱动，无框架依赖。
> 变体矩阵与尺寸刻度取自 `tokens.md`，此处只描述组件特有的属性与状态。

## 1. 通用约定

### 1.1 正交变体矩阵

所有可着色组件共享同一套矩阵（借鉴 KunUI）：

| 维度 | 取值 |
| --- | --- |
| `color` | `primary` `secondary` `success` `warning` `danger` `info` `default` |
| `variant` | `solid`（实心）`bordered`（描边）`light`（文字 + tint 悬停）`flat`（浅 tint）`shadow`（实心 + 投影） |
| `size` | `xs` `sm` `md` `lg` `xl` |
| `rounded` | `xs` `sm` `md` `lg` `xl`（缺省跟随全局 `md`） |

写法：`<button class="ms-btn" data-color="success" data-variant="flat" data-size="sm">`。
实心变体自动使用 `--ms-<color>-foreground` 作为文字色，保证 WCAG AA。

### 1.2 通用状态

`disabled` / `loading` / `error` / `readonly` 在所有表单与按钮上表现一致：
- `loading` 保留标签宽度，不让一行按钮中途回流。
- `error` 用 `danger` 描边 + `MsFieldError` 文案；`description`（辅助说明）在有 `error` 时隐藏。
- 聚焦**不改变描边颜色**，改用 `--ms-focus-shadow` 的内外双环 + 加深投影；双环本身即焦点可见指示（WCAG 2.4.7），`:focus-visible` 的 outline 兜底保留。环色随 `data-color` 变化，因为组合定义在变体矩阵层而非 `:root`。

### 1.3 图标

`MsIcon` 从内联 SVG registry 渲染，`body` 用 `currentColor`，继承文字色；**运行时绝不联网**。未知名字渲染为空而不是发请求。项目内置约 24 个图标（导航、媒体类型、状态、操作），与 KunUI 的 bundled-icon 思路一致。

---

## 2. 基础组件

| 组件 | 关键属性 / 状态 | 说明 |
| --- | --- | --- |
| `MsButton` | `color/variant/size/rounded`, `loading`, `disabled`, `isIconOnly`, `iconPosition`, `fullWidth`, `href` | 主操作；`isIconOnly` 为与文字按钮等高的正方形；`href` 存在时渲染为 `<a>` 但保持按钮外观 |
| `MsButtonGroup` | `orientation: horizontal\|vertical` | 合并相邻按钮接触处的圆角，形成分段控制器 |
| `MsIcon` | `name`, `size` | 内联 SVG，继承 `currentColor` |
| `MsCard` | `color`, `variant`, `href` | `content1` 表面；传入 href 时整卡可点 |
| `MsDivider` | `orientation`, `label` | 分隔线 |
| `MsBadge` / `MsChip` / `MsTag` | `color`, `variant`, `closable` | Badge 数字角标；Chip 可关闭；Tag 只读词条（词库、标签） |
| `MsKbd` | `variant=plain` | 键帽，用于快捷键提示 |
| `MsNull` | `title`, `caption`, `icon` | 空状态，带吉祥物位；架子无在架作品、无记录时使用 |
| `MsProgress` | `variant: linear\|striped\|gradient\|circle`, `value`, `indeterminate` | 导入进度、内容量进度 |
| `MsSkeleton` | `variant: text\|circle\|rect` | 配合 `MsSkeletonSwap` 交叉淡入，`motion-safe` 才动 |

---

## 3. 表单组件

| 组件 | 关键属性 / 状态 | 说明 |
| --- | --- | --- |
| `MsInput` | `label`, `description`, `error`, `size`, `isClearable`, `isInvalid`, `revealPassword`, `required`, `#prefix/#suffix` | 统一 `description`（不用各自的 helperText）；密码可切换明文 |
| `MsTextarea` | 同上 + `autoGrow`, `maxLength` | 感想输入（`log.comment` 非空，长短不限） |
| `MsSelect` | `options`, `multiple`, `searchable`, `clearable`, `error`, `size` | 状态选择、媒体类型筛选；异步数据源下为**已选值保留最后一次见到的 option**，避免标签丢失 |
| `MsTagInput` | `value[]`, `suggestions`, `allowCreate` | 逗号 / 回车录入词条 |
| **`MsVocabPicker`** | `vocab: categories\|style\|genre\|tags`, `value[]`, `onCreate` | **高定**：「预设词库点选 + 当场扩充」，新词写回词库数组（词库本身是存档数据，随文件迁移） |
| `MsRating` | `value: 1-10`, `nullable`, `size` | **高定**：10 分制（`log.rating` 1-10 可空），非通用 5 星；可空 = 不评分也是合法记录 |
| `MsSwitch` / `MsCheckBox` | `checked`, `indeterminate`, `disabled` | 设置项、批量选择 |
| `MsFileInput` | `accept`, `multiple`, `maxSize` | 封面图（jpg/png/webp/gif）、存档导入；超尺寸自动压缩、坏图给提示 |
| `MsSearch` | `placeholder`, `shortcut` | 顶栏常驻搜索框，聚焦后展开结果面板；配 `MsKbd` 显快捷键 |

---

## 4. 导航组件

| 组件 | 关键属性 / 状态 | 说明 |
| --- | --- | --- |
| `MsNavItem` | `icon`, `current`, `stacked`, `badge` | `current` 时 `flat` + `aria-current="page"`，否则 `light`；侧栏四项（总览/架子/作品库/设置） |
| `MsTab` | `variant`, `orientation`, `items` | 媒体类型 tab、设置分区 tab |
| `MsBreadcrumb` | `items` | 顶栏路径 |
| `MsPagination` | `page`, `total`, `pageSize` | 作品库总表分页 |
| **`MsViewToggle`** | `view: compact\|sparse` | **高定**：直接对应 `page/shelf.md` 的两种视图切换 |

---

## 5. 浮层与反馈

| 组件 | 关键属性 / 状态 | 说明 |
| --- | --- | --- |
| `MsTooltip` | `text`, `position`, `showArrow`, `shortcut`, `delayShow` | 悬停 / 聚焦提示；可追加键帽 |
| `MsDropdown` | `items`, `separator`, `shortcut` | 行内操作菜单 |
| `MsModal` | `open`, `initialFocus`, `returnFocus` | teleport 到 body、焦点陷阱、锁滚动、Esc 关闭；用于录入 / 编辑 / 写记录 |
| `MsDrawer` | `placement`, `size` | 详情侧滑（可选） |
| `MsMessage` | `type`, `duration`, `position` | 命令式 toast + 单个 provider；保存成功、已下架、坏档拒绝等反馈 |
| **`MsCollapse`** | `open`, `data-collapse` 触发器 | **质感组件**：Grid `0fr → 1fr` 折叠，无需测量高度；内层 `min-height:0;overflow:hidden`，隐藏时加 `inert` 阻止 Tab 聚焦；`aria-expanded` 同步 |
| **`MsCopy`** | `data-copy` 文本 / `data-copy-target` 选择器 | **质感组件**：复制成功后图标变对勾，`--ms-dur-copy`（2500ms）后自隐；`navigator.clipboard` 不可用时降级 `execCommand`，抛 `ms:copy` 事件 |

---

## 6. 领域组件（高定核心）

这一组是通用组件库不会提供的，直接映射 `design-docs/` 的设计决策。

### 6.1 `MsCover` — 封面

对应 `data-model/work.md` 的 `cover_portrait` / `cover_landscape` / `cover_square`。

| 属性 | 取值 |
| --- | --- |
| `spec` | `portrait` 2:3（book 竖封、video/game 竖封）、`landscape` 16:10（video/game 横封）、`square` 1:1（audio） |
| `type` | `book\|video\|game\|audio` → 角标语义色 |
| `status` | 右上角状态圆点（消费 2.2 的状态色） |
| `rating` | 右下角评分角标 |
| `fallback` | 无图时按标题哈希生成 OKLCH 渐变 + 标题文字，**绝不依赖外链图片** |

### 6.2 `MsWorkCard` — 作品卡

对应 `page/shelf.md` 与 `page/work.md` 的两种陈列形态。

| 形态 | 结构 |
| --- | --- |
| `compact` | 封面在上 + 名字在下；**超出 card 的名字渐隐消失**（`mask-image`，不做省略号）；下方一行放评分或作者 |
| `sparse` | 封面在左 + 名字在右上 + 简介在右下（`-webkit-line-clamp:2`）；底部放状态徽章、标签、评分 |

### 6.3 `MsStatusBadge` — 状态徽章

`status`（want/doing/done/abandoned）+ `type`（媒体类型）→ 自动得到语义色与本地化措辞（见 `tokens.md §2.2`）。这是「状态措辞按类型本地化」的唯一实现点，避免各页面各写一套映射。

### 6.4 `MsStatusPicker` — 状态设置

对应决策 1「在架 ⇔ 有 status」：设置 status 即入架，清空即下架，**没有"移除"操作**。组件含一个「下架」选项，选中后作品退回纯档案、仍留在 work 中。配套提示决策 2「在架作品不可从 work 删除」。

### 6.5 `MsLogItem` / 记录时间线

对应 `data-model/log.md`：一条记录 = `rating`(1-10 可空) + `comment`(**非空**) + `date`(自动生成)。
时间线按 date 倒序，支持一作多条（追更短记、通关总评、二周目感想各自独立）。没有感想时**不提供"仅评分"的保存入口** —— 评分等有话时一起写。

### 6.6 `MsStatCard` — 统计卡

总览页的作品总数 / 进行中 / 已完成 / 记录条数，带语义色进度条。

### 6.7 `MsSaveIndicator` — 存档状态指示

对应「数据主权」：显示 `存档已保存 · 本地` + 存档路径，配状态点。导出 / 导入 / 保存失败 / 坏档拒绝时切换语义色与文案（错误处理见 specs §7：明确报错并阻止关闭提示，不静默丢弃）。

### 6.8 `MsVocabPicker`

见 §3。高定原因是决策 4：categories / style / 体裁 / tags 均为「预设词库点选 + 可当场扩充」，且**词库本身是存档数据的一部分，随存档迁移**。

---

## 7. 组件 → 页面 / 数据模型对照

| 页面 / 层 | 主要用到的组件 |
| --- | --- |
| home | `MsStatCard` `MsCard` `MsLogItem` `MsSaveIndicator` `MsButton` |
| shelf | `MsTab` `MsViewToggle` `MsSelect` `MsSearch` `MsWorkCard` `MsCover` `MsStatusBadge` `MsNull` |
| work | `MsInput/Search` `MsTab` `MsPagination` `MsSelect`(状态) `MsButton` `MsDropdown` `MsTag` |
| detail | `MsCover` `MsStatusPicker` `MsMetaGrid` `MsTag` `MsLogItem` `MsModal` |
| setting | `MsModal`(录入表单) `MsVocabPicker` `MsFileInput` `MsButton`(导出/导入) `MsMessage` |
| work 层 | `MsCover` `MsTag` `MsVocabPicker` |
| shelf 层 | `MsStatusBadge` `MsStatusPicker` |
| log 层 | `MsRating` `MsTextarea` `MsLogItem` |

---

## 8. 质感细则的落点

微观手感的数值全部在 `ms-tokens.css §10`（规范见 `tokens.md §9`），组件层只做消费，不写死任何颜色、时长或字重数值。

| 细则 | 组件层落点 |
| --- | --- |
| 1–3% 微明度 4 层 | 所有 `background:var(--ms-content1/content2/overlay)` 与 `body` 的 `--ms-bg` |
| 聚焦禁描边 + 双环阴影 | `.ms-control` / `.ms-affix` / `.ms-search` / `.ms-taginput` / `.ms-vocab` / `.ms-switch` 的 `:focus(-within)` 统一 `box-shadow:var(--ms-focus-shadow)` |
| 暗色字重降档 | 所有 `font-weight` 改用 `--ms-weight-*`；暗色由令牌覆盖，组件无 `dark:` 分支 |
| 数字锁 tabular-nums | `body` 全局 + 统计 / 评分 / 日期 / 键帽 / 分页显式声明 |
| 正文 text-wrap:pretty | `body` 全局，`.ms-log-text` / `.ms-work-brief` 显式声明 |
| Grid 折叠 | `MsCollapse`（`.ms-accordion` 为容器，`.ms-collapse-head` 为触发器） |
| 复制对勾 2.5s 自隐 | `MsCopy`（`.ms-copy-btn` + `.ms-copy-slot` 内图标同位切换） |
| 流式渐显（备用） | `MsUI.revealText(el, text)`，接 LLM 生成文本时调用 |
| 弹簧曲线（备用） | `--ms-spring-drag` / `--ms-spring-like`，等拖拽排序或点赞场景启用 |
