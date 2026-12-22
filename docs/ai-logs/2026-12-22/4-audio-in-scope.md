# 取消音频暂缓，audio 纳入正式媒体范围

日期：2026-12-22
类型：docs
分支/提交：docs/mysavefiles-design（未提交）

## 背景现象

用户在查看 UI 陈列室截图时指出 `audio 音频（暂缓）` 与当前意图不符：最初确实打算把音频放到最后，现已决定要做，要求同步修正设计文档中的暂缓表述。

## 根因分析

全仓检索「暂缓 / 优先级最后 / 音乐后置」后，定位到这条决策的源头与下游继承链：

- 源头：`design-docs/0.md` 把 audio 标为「暂缓，优先级最后」，并在 MVP 范围待办中写「audio 暂缓已定」；更早的 `docs/specs/2026-12-21-mysavefiles-design.md` 则把「音乐」列入 MVP 明确排除（后置到 v1.x）。
- 下游：`design-docs/ui/tokens.md` 与 `design-docs/ui/index.html` 沿用了这条结论，在媒体类型角标示例上加「暂缓 / 仅占位」；`docs/ai-logs/2026-12-22/2-kunui-inspired-ui-kit.md` 的遗留事项也照抄了「优先级最后」。

因此不能只改截图里的一个标签，需要沿决策链把源头与所有继承处一并清掉，否则后续会话仍会读到互相矛盾的结论。

## 改动清单

- `design-docs/0.md`：移除 audio 的「暂缓，优先级最后」；MVP 范围待办改为四类媒体是否全做待定，并记下音乐粒度（专辑/歌手级还是单曲级）这一待定问题。
- `design-docs/ui/index.html`：媒体类型角标改为 `audio 音频`；四种状态徽章补全音频措辞（想听 / 在听 / 听完 / 弃听），与 `tokens.md` 的映射表一致。
- `design-docs/ui/tokens.md`：去掉「audio 按设计暂缓，仅占位」。
- `docs/specs/2026-12-21-mysavefiles-design.md`：§3 MVP 包含改为按呈现形态的四类媒体（书籍 / 视频 / 游戏 / 音频），从「明确排除」与「未来可能」中移除音乐后置条目。
- `docs/ai-logs/2026-12-22/2-kunui-inspired-ui-kit.md`：更新遗留事项，指向本次决策变更。

## 验证方式

- `grep -rn "暂缓\|优先级最后\|后置到 v1.x" design-docs docs` 确认不再有音频暂缓表述（仅剩与音频无关的「补录场景暂不考虑」「技术架构后置」）。
- 浏览器打开 `design-docs/ui/index.html`，色彩分区的媒体类型角标与状态徽章显示四类媒体完整措辞。

## 遗留事项

- 音乐的录入粒度（专辑 / 歌手级 vs 单曲级）尚未拍板，已记入 `design-docs/0.md` 待打磨。
- 四类媒体是否全部进入 MVP 仍待定；本次只取消 audio 的特例排除。
