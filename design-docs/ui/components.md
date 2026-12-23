# MySavefiles UI 组件规格

39 个组件：30 通用 + 9 领域。全部规格以 `index.html` 陈列室为可交互实例。
约定：类名 `.ms-*`；变体用 `data-*` 属性正交组合；状态用 ARIA 属性表达。

## 1. 正交变体矩阵

| 轴 | 取值 | 说明 |
|---|---|---|
| color | primary / neutral / success / warning / error / info / book / video / game / audio | `[data-color]` 一处映射 `--ms-c-*`，所有组件共享 |
| variant | solid / bordered / light / flat / ghost | 实心 / 描边 / 浅底 / 浅底+内描边 / 透明 |
| size | xs 28 / sm 32 / md 40 / lg 48 / xl 56 | 共享 `--ms-size-*`，同尺寸控件像素级同高 |
| rounded | none / sm 6 / md 10 / lg 14 / full | `--ms-radius-scale` 旋钮全局缩放 |

- 矩阵适用家族：`.ms-btn`、`.ms-tag`、`.ms-badge`、`.ms-vocab__chip`。
- warning 实心自动切换「浅色底 + 深字」（杏黄亮度离群，见 tokens.md §2.6）。
- 暗色实心自动切 400 档深底白字，组件无感知。

## 2. 状态矩阵（每个交互组件必须全部定义）

| 状态 | 实现 | 可访问性 |
|---|---|---|
| 默认 | 变体渲染 | 对比度达标（实测见 tokens.md §2.5） |
| 悬停 | hover 档位移一档 | 与默认态可区分 |
| 按下 | `translateY(1px)`（按钮） | 与悬停可区分 |
| 聚焦可见 | 双环阴影（2px surface + 4px 当前色） | ≥3:1，禁裸 `outline:none` |
| 禁用 | `opacity .6` + `pointer-events:none` | 同时 `disabled` / `aria-disabled` |
| 加载 | 按钮宽度锁定 + 旋转指示 | `data-loading` + `aria-busy` |
| 错误 | 错误色边框 + 图标 + 文字 | `aria-invalid` + `aria-describedby` |
| 空 | 图标 + 说明 + 引导行动 | 文案指出下一步 |

## 3. 通用组件（30）

| # | 组件 | 类 | 规格要点 |
|---|---|---|---|
| 1 | Button | `.ms-btn` | 5 变体 × 5 尺寸；图标左置间距 8px；单行省略 |
| 2 | IconButton | `.ms-btn--icon` | 正方形，**必须 `aria-label`** |
| 3 | Link | `.ms-link` | 语义链接色，hover 下划线 |
| 4 | Input | `.ms-input` | 与按钮同尺寸刻度；标签持久可见，禁 placeholder 当标签 |
| 5 | Textarea | `.ms-textarea` | min-height，`resize: vertical` |
| 6 | Select | `.ms-select` | 原生语义 + 自绘箭头 |
| 7 | Checkbox | `.ms-checkbox` | 原生 input + 自绘对勾 |
| 8 | Radio | `.ms-radio` | 原生 input + 圆点 |
| 9 | Switch | `.ms-switch` | track/thumb，回弹曲线 |
| 10 | Slider | `.ms-slider` | `--ms-slider-val` 填充进度，JS 同步 |
| 11 | Tabs | `.ms-tabs` `.ms-tab` | `role=tablist`，方向键切换，激活下划线 |
| 12 | Breadcrumb | `.ms-breadcrumb` | `aria-current="page"` |
| 13 | Pagination | `.ms-pagination` | 当前页实心 |
| 14 | Dropdown | `.ms-dropdown` | Esc/外点关闭，打开聚焦首项 |
| 15 | Steps | `.ms-steps` | done/active/todo，`aria-current="step"` |
| 16 | Alert | `.ms-alert` | 4 语义色 + 图标 + 标题，`role=status/alert` |
| 17 | Toast | `.ms-toast` | `MsUI.toast()`，自动消失，`aria-live` |
| 18 | Modal | `.ms-modal` | 焦点陷阱：打开聚焦、Esc 关、归还焦点 |
| 19 | Drawer | `.ms-drawer` | 侧滑 320px，遮罩关闭 |
| 20 | Tooltip | `[data-tooltip]` | 纯 CSS 属性驱动 |
| 21 | Progress | `.ms-progress` | `role=progressbar` + aria-valuenow |
| 22 | Skeleton | `.ms-skeleton` | 尺寸与真实内容一致防布局偏移 |
| 23 | Card | `.ms-card` | header/body/footer；`--interactive` 上浮 |
| 24 | Table | `.ms-table` | 包裹 `.ms-table-wrap` 横向滚动 |
| 25 | Badge | `.ms-badge` | 矩阵家族，可带圆点 |
| 26 | Tag | `.ms-tag` | SP tag 七色走 data-color；普通 tag 灰（对应 tags.md） |
| 27 | Avatar | `.ms-avatar` | 4 尺寸，字/图两态 |
| 28 | Empty | `.ms-empty` | 图标 + 标题 + 说明 + 行动按钮 |
| 29 | Collapse | `.ms-collapse` | Grid 0fr→1fr 无测量动画，`inert` 管理焦点 |
| 30 | Divider | `.ms-divider` | 可选带文字 |

## 4. 领域组件（9）

### 31. MsCover `.ms-cover`
三规格纵横比，与数据模型一一对应：
| data-ratio | 比例 | 媒体 |
|---|---|---|
| portrait | 2:3 | book（竖版） |
| landscape | 16:9 | video / game（横版） |
| square | 1:1 | audio（方形） |
无封面：类型色微光占位 + 首字；`.ms-cover__type` 角标带类型图标。

### 32. MsWorkCard `.ms-work-card`
| data-layout | 结构 | 场景 |
|---|---|---|
| compact | 封面在上 + 标题在下 | shelf 网格视图；超长标题两行后**虚化渐隐**（mask-image） |
| sparse | 竖封面左 + 标题右上 + 简介右下 | shelf 列表视图 |
meta 行挂 MsStatusBadge + 评分（等宽数字）。

### 33. MsStatusBadge `.ms-status-badge`
`data-status="want|doing|done|abandoned"` → 想做/在做/已做/弃坑。颜色 + 圆点 + 文字三重表达，绝不单独用色。

### 34. MsStatusPicker `.ms-status-picker`
互斥按下组，实现「在架语义」：选中即入架；**再点当前项 = 清空 = 下架**（退回纯档案）。触发 `ms:change` 事件，`detail.value` 为空串即下架。

### 35. MsLogItem `.ms-log-item`
日记条目：头部日期（等宽数字）+ 可选评分，comment 非空、`pre-wrap` 保留换行。一作多条（追更短记 / 完结总评各自独立）。

### 36. MsVocabPicker `.ms-vocab`
词库点选 + 当场扩充：chip `aria-pressed` 切换；「+ 新词条」变输入框，回车入库并选中，触发 `ms:vocab` 事件。对应 works 模型 categories/style/genre/tags 的「预设词库点选 + 可当场扩充」。

### 37. MsRating `.ms-rating`
10 分制 pip 条，**可空**：再点当前分清空回「未评分」；「清空」按钮同效。`data-readonly="true"` 用于展示。触发 `ms:rating` 事件。对应 logs 模型 `rating 1-10 可空`。

### 38. MsSaveIndicator `.ms-save-indicator`
`data-state="saved|saving|error"`：绿点常亮 / 杏黄脉冲 / 红点。对应「数据是真实文件」的写入反馈。

### 39. MsViewToggle `.ms-view-toggle`
compact / sparse 互斥切换（不允许全空），驱动 shelf 页两种视图。

## 5. 组件 → 页面 / 数据模型映射

| 页面 | 主要组件 | 数据模型 |
|---|---|---|
| home | Button（goto） | — |
| shelf | MsWorkCard、MsViewToggle、Tabs、MsStatusBadge、MsStatusPicker、Empty | shelves（status） |
| work | MsWorkCard、Table、Badge、Tag、Pagination、Dropdown | works（四表） |
| detail | MsCover、MsStatusPicker、MsLogItem、MsRating、Tag、Collapse、MsVocabPicker | works + shelves + logs |
| setting | Input、Select、Switch、Button（导入/导出）、MsSaveIndicator、Alert | 存档文件 |

## 6. 行为层 API（`window.MsUI`）

| 方法 | 用途 |
|---|---|
| `MsUI.icon(name)` | 内联 SVG（registry 24 枚，绝不联网） |
| `MsUI.setTheme('light'\|'dark')` / `getTheme()` | 主题切换，持久化 |
| `MsUI.toast(msg, {color, duration})` | 轻提示 |
| `MsUI.openLayer(id)` / `closeLayer(el)` | Modal / Drawer |
| `MsUI.setRating(el, value)` | 评分 |
| `MsUI.revealText(el, text)` | 流式逐字渐显（预留：LLM 生成简介） |
| `MsUI.init(root)` | 增量初始化（动态插入的 DOM） |

事件：`ms:rating`、`ms:vocab`、`ms:change`（status/view 组），均 bubbles。
