# MySavefiles UI 令牌规范

唯一事实源：`ms-tokens.css`。本文档解释结构、命名与使用规则，并记录可访问性实测。

## 1. 三层结构

| 层级 | 内容 | 引用规则 |
|---|---|---|
| 原始值层 | `--ms-l-*` 明度梯度、`--ms-ch-*` 彩度梯度、`--ms-h-*` 色相、`--ms-{color}-{step}` 色阶 | 只有令牌文件内部与语义层可引用 |
| 语义层 | 表面 `--ms-surface-*`、文字 `--ms-text-*`、边框 `--ms-border-*`、品牌 `--ms-primary-*`、状态 `--ms-{success,warning,error,info}*`、架子状态 `--ms-status-*`、媒体类型 `--ms-type-*` | **组件只许引用这一层** |
| 组件层 | `--ms-c-*`（data-color 注入）、`--ms-r`（data-rounded）、`--ms-size-*`、`--ms-focus-shadow` | 变体矩阵渲染专用 |

铁律：组件中出现裸色值 / 裸像素圆角阴影 = 缺陷；暗色模式只翻转梯度数组 + 覆盖少量语义层。

## 2. 颜色

### 2.1 OKLCH 生成

10 条色阶（neutral、primary、success、warning、error、info、book、video、game、audio）× 11 级（50–950），共享同一条明度梯度与彩度梯度，只差色相角。暗色翻转明度梯度（50 ↔ 950 值互换），77+33 个色阶自动翻转。

### 2.2 色相表

| 令牌 | 色相角 | 角色 |
|---|---|---|
| `--ms-h-neutral: 85` | 暖黄灰 | 暖纸灰，书房纸感 |
| `--ms-h-primary: 192` | 青 | 青玉主色 |
| `--ms-h-success: 152` | 青绿 | 已做 / 成功 |
| `--ms-h-warning: 72` | 暖杏 | 在做 / 警告 |
| `--ms-h-error: 27` | 朱红 | 错误 / 危险 |
| `--ms-h-info: 258` | 靛蓝 | 想做 / 信息 |
| `--ms-h-book: 58` | 赭 | 书籍 |
| `--ms-h-video: 15` | 茜 | 视频 |
| `--ms-h-game: 282` | 靛 | 游戏 |
| `--ms-h-audio: 318` | 藤紫 | 音频 |

### 2.3 表面与文字

表面四档微明度分层，禁止纯黑纯白堆层级；暗色用明度而非阴影表达层级。

| 令牌 | 浅色 L | 暗色 L | 用途 |
|---|---|---|---|
| `--ms-surface-l0` | .985 | .178 | 页面底 |
| `--ms-surface-l1` | .972 | .200 | 卡片 / 面板 |
| `--ms-surface-l2` | .955 | .222 | 悬浮 / 输入底 |
| `--ms-surface-l3` | .935 | .242 | 按下 / 分隔带 |

文字：`--ms-text-primary`（n900）/ `secondary`（n700）/ `muted`（n500，暗色 n600）/ `inverse` / `link`。

### 2.4 架子状态映射（领域语义）

| status | 语义色 | 浅色 | 暗色（自动翻转） |
|---|---|---|---|
| want 想做 | info | info-600 字 / info-50 底 | 同档：L.660 字 / L.218 底 |
| doing 在做 | warning | warning-700 / warning-50 | 同上 |
| done 已做 | success | success-600 / success-50 | 同上 |
| abandoned 弃坑 | neutral | neutral-600 / neutral-100 | 同上 |

> 翻转梯度的红利：**语义令牌不写任何 dark 覆盖**，「600 字 + 50 底」在暗色自动变成「浅字 + 深底」。

### 2.5 可访问性实测（WCAG 对比度，OKLCH→linear sRGB 计算）

浅色模式：

| 组合 | 实测 | 要求 |
|---|---|---|
| text-primary / l0 | 14.07:1 | ≥4.5 |
| text-secondary / l0 | 8.90:1 | ≥4.5 |
| text-muted / l0 | 4.75:1 | ≥4.5 |
| solid 实心（primary/success/error/info）/ 白字 | 5.77–6.77:1 | ≥4.5 |
| warning 实心（400 档）/ 深字 | 5.74:1 | ≥4.5 |
| 变体文字 700 / 浅底 50 | 7.89:1 | ≥4.5 |
| want / doing / done / abandoned 徽章 | 5.52–8.65:1 | ≥4.5 |
| 彩色描边 500 / l1 | 4.87:1 | ≥3 |
| 聚焦环 500 / l0 | 4.24:1 | ≥3 |

暗色模式：

| 组合 | 实测 | 要求 |
|---|---|---|
| text-primary / l0 | 14.53:1 | ≥4.5 |
| text-secondary / l0 | 8.85:1 | ≥4.5 |
| text-muted（n600）/ l0 | 6.07:1 | ≥4.5 |
| solid 实心（400 档）/ 白字 | 6.79–7.91:1 | ≥4.5 |
| warning 实心（600 档）/ 深字 | 5.47:1 | ≥4.5 |
| want / doing / done / abandoned 徽章 | 5.22–5.85:1 | ≥4.5 |
| link 700 / l0 | 9.20:1 | ≥4.5 |
| 错误文字 600 / l0 | 5.77:1 | ≥4.5 |
| 聚焦环 500 / l0 | 4.27:1 | ≥3 |
| 彩色描边 500 / l1 | 3.43:1 | ≥3 |

31 / 31 全部达标（脚本：OKLCH→linear sRGB→相对亮度→WCAG 比值）。

### 2.6 关键取舍记录

- **杏黄（warning）是亮度离群色相**：实心底在浅色用 400 档 + 深字、暗色用 600 档 + 深字，其余色统一 600（浅）/400（暗）+ 白字。
- **彩色描边统一 500 档**：300 档对比度不足 3:1。
- **`--ms-l-500` 取 0.545**（而非 0.565）：保证 muted 文字 ≥4.5。
- **暗色实心 = 深色底（400 档）+ 白字**，不做「浅底深字」翻转——靛蓝等暗色相会失败。

## 3. 字体与排版

- 字族：`--ms-font-sans`（系统中文字体栈）、`--ms-font-mono`。
- 字号梯度：12 / 14 / 16 / 18 / 20 / 24 / 30 / 36（`--ms-text-xs`–`4xl`）。
- 字重档位：400 / 500 / 600 / 700；**暗色整体降一档**（500→400、600→500、700→600），暗底细字防发虚。
- 行高：1.25 / 1.5 / 1.75（无单位）。
- 数字：全局 `font-variant-numeric: tabular-nums`（评分、统计、日期防跳动）。
- 图标基线：内联 SVG 统一 `vertical-align: -0.125em`。

## 4. 间距 / 尺寸 / 圆角

- 间距：4px 基准，`--ms-space-1`–`16`（4–64px）。
- **尺寸刻度（所有控件共享，同尺寸像素级同高）**：xs 28 / sm 32 / md 40 / lg 48 / xl 56。
- 圆角：none / sm 6 / md 10 / lg 14 / full，`--ms-radius-scale` 运行时旋钮（0–2）。

## 5. 阴影 / 动效 / 层级

- 阴影：sm / md / lg + 聚焦双环（内环 surface 2px + 外环当前色 4px，`:focus-visible` 专用，outline 仅兜底）。
- 功能性黑统一 `--ms-shadow-tone`，禁止裸黑做底色/文字。
- 动效：150 / 300 / 500ms；standard / out / emphasized（轻回弹）曲线；`prefers-reduced-motion` 全量降级。
- z-index：sticky 100 / dropdown 1000 / overlay 1100 / drawer 1150 / modal 1200 / toast 1300 / tooltip 1400。

## 6. 暗色模式

- 一个根类 `.ms-dark` 切换；`ms-ui.js` 持久化 localStorage + 初始跟随 `prefers-color-scheme`，无首屏闪烁。
- 翻转的只有：明度梯度数组、表面四档、文字 muted、品牌映射、阴影深度、字重档位。
- 组件层实心映射（`ms-ui.css`）：`.ms-dark` 下 `--ms-c-solid` → 400 档、hover → 500 档；warning 例外（600/700）。

## 7. 换肤

改两个值即可全站换主色：`--ms-h-primary`（色相）+ 必要时微调 `--ms-ch-500`（彩度峰值）。四种媒体类型色同理。
