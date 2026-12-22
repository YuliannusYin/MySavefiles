# 吸收高定 UI 细则，落地为微观质感令牌与交互

日期：2026-12-22
类型：feat
分支/提交：无（设计文档与静态组件库，未纳入版本管理）

## 背景现象

用户分享了一份网传「高定 UI 提示词」共 10 条硬约束（禁黑框靠微明度分层、聚焦禁描边改双环阴影、暗色字重降 40、流式打字 blur 渐显、图标下移 0.125em、数字锁 tabular-nums、折叠用 Grid 0fr→1fr、正文 text-wrap:pretty、拖拽与点赞弹簧参数、复制对勾 2.5s 自隐），要求评估。上一轮刚交付参考 KunUI 体系高定的 `design-docs/ui/` 组件库，因此需要对着已有 CSS 核实每条的现状与适用性。

## 根因分析

判断有两点：

1. 这不是通用 UI 规范，而是**「AI 对话 / 流式生成类产品」的微观手感补丁包** —— 打字机 blur、点赞微弹、复制对勾、拖拽弹簧都是聊天/画布产品语汇。前半（1/2/3/5/6/7/8）是通用质感层，后半（4/9）与产品形态绑定。
2. 与现有 KunUI 式体系是互补的两层：我们管宏观骨架（OKLCH 色阶、正交变体矩阵、tokens→组件分层），它管像素级手感。正确接法是**把细则译成新 token 落到唯一事实源 `ms-tokens.css`**，而不是把 10 条硬约束散写进组件类。

逐条核对 `ms-tokens.css` / `ms-ui.css` 后分三档：直接吸收 4 条（2/6/7/10）、改造后吸收 3 条（1/3/8）、已具备或待场景 3 条（5/4/9）。第 5 条图标下移 `0.125em` 已实现（`.ms-icon{vertical-align:-.125em}`），第 6 条 tabular-nums 性价比最高（统计大数、10 分制评分、日期、进度全是数字）。

关键取舍：
- 第 3 条「字重降 40」在 PingFang SC / Microsoft YaHei 这类**非可变字体**上无效（560/660 会被回退），改为档位映射 600→500、700→600、800→700。
- 第 1 条「禁 #000」要辨析：阴影、封面底部渐变、mask 遮罩里的黑是功能性黑，不是黑框/黑底，保留并收敛为 `--ms-shadow-tone`；真正改的是把四层表面差压到 1–2% 感知明度。
- 第 2 条去描边不能丢焦点可见指示（WCAG 2.4.7），双环阴影本身即指示，`:focus-visible` 的 outline 兜底保留。
- 第 9 条 spring 参数（stiffness/damping）折算为等效 cubic-bezier；CSS 无原生 spring。现有 `--ms-ease-emphasized` 带回弹，与「零回弹」相反，需区分。

## 改动清单

`design-docs/ui/` 下 7 个文件全部有改动：

- `ms-tokens.css`：
  - 表面层级改为 `--ms-surface-l0…l3` 四档 OKLCH 微明度梯度（亮 `.968/.978/.988/.995`，暗 `.178/.200/.222/.242`），暗色只翻转这四个值；新增 `--ms-shadow-tone`。
  - 新增第 10 节「微观质感」令牌：聚焦环参数、字重档位、`--ms-numeric`、折叠时长/曲线、两条 spring 近似曲线、渐显三参数、`--ms-dur-copy`。
  - `.ms-dark` 覆盖字重映射与阴影 tone；`body` 全局开启 `font-variant-numeric` 与 `text-wrap:pretty`。
- `ms-ui.css`：所有 `font-weight` 改用 `--ms-weight-*`；四处 `0 0 0 3px var(--ms-c-tint)` 聚焦环与 switch 焦点环改为 `var(--ms-focus-shadow)` 且不再改 `border-color`；新增 `MsCollapse`（Grid 0fr→1fr，内层 `min-height:0;overflow:hidden`）、`MsCopy`（`.ms-copy-slot` 内图标同位切换）、`.ms-reveal-char` 渐显关键帧；数字密集类显式声明 `--ms-numeric`。
- `ms-ui.js`：新增 `tokenMs()` 读令牌时长、`toggleCollapse()`（含 `inert` / `aria-expanded`）、`copyText()`（clipboard API + execCommand 降级 + 2.5s 自隐）、`revealText()` 逐字渐显；事件委托加 `data-collapse` / `data-copy` 分支；导出新增三个方法，版本 1.1.0。
- `index.html`：新增 `#polish` 展区（微明度 4 层色块、聚焦双环输入框、字重与数字示例、折叠、复制对勾、渐显演示、待场景说明）；侧栏加入口；版本脚注 v1.1；`sg-reveal` 按钮绑定。
- `README.md`：高定点补「微观质感令牌化」，目录与组件总览更新（37 → 39 个组件）。
- `tokens.md`：§2.5 改为微明度分层表，§6/§7 补充指引，新增 §9（令牌清单、四个实现前提、待场景表）。
- `components.md`：焦点状态说明改写，§5 增 `MsCollapse` / `MsCopy` 两行，新增 §8 质感细则落点表。

## 验证方式

- `node --check ms-ui.js` 与抽取 `index.html` 内联脚本检查：语法通过。
- 脚本比对令牌定义与 CSS/HTML/JS 引用：238 个定义、115 个引用，仅 `--ms-cover-bg` 未静态定义（由内联 style 传入且有 fallback，符合预期）；JS 读取的 `--ms-dur-copy`、`--ms-reveal-stagger` 均有定义。
- 浏览器打开陈列室预览，明暗切换、圆角旋钮、聚焦、折叠、复制、渐显均可交互。

## 修复过的问题

- **`--ms-focus-shadow` 定义位置**：自定义属性在定义它的元素上就会替换 `var()`，若写在 `:root`，其中的 `var(--ms-c-tint)` 会被固定为 primary，元素自身 `data-color` 的局部环色失效。改为令牌层只给 `--ms-focus-ring-*` 参数，组合下放到 `ms-ui.css` 的 `:root,[data-color]` 变体矩阵块。
- **复制对勾定位**：初版把 `.ms-icon-check` 绝对定位到按钮正中，会压住按钮文字；改为 `.ms-copy-slot` 包装，对勾与 copy 图标同位切换。
- `.ms-collapse-arrow` 外层 span 需 `display:inline-flex`，否则 inline 元素上的 `transform:rotate` 不生效。

## 遗留事项

- 流式渐显与两条 spring 曲线属「待场景」：等接 LLM 生成作品简介、或做书架拖拽排序/点赞反馈时启用；`MsUI.revealText()` 已在陈列室可演示。
- 暗色字重降档与 `-webkit-font-smoothing:antialiased` 的组合效果需在真实高分屏上再观察，避免细字发虚。
- 架构方案 A/B 仍未拍板，组件库继续保持框架无关。
