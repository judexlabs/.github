<a href="https://judexlabs.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-light.svg" />
    <img alt="Judex Labs — 面向 AI Agent 时代的确定性证伪与验证基础设施" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-light.svg" width="100%" />
  </picture>
</a>

<p align="center">
  <a href="https://github.com/judexlabs">English</a> &#183;
  <strong>简体中文</strong> &#183;
  <a href="https://judexlabs.com">官网</a> &#183;
  <a href="https://docs.judexlabs.com/zh-cn">中文文档</a> &#183;
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a>
</p>

## 为什么存在 Judex Labs

AI Coding Agent 把生成创意、代码与界面的成本压缩到了地板，真正的瓶颈随之转向**未经验证的产出**。**Judex Labs** 打造面向开发者与 Coding Agent 的确定性证伪、验证门禁与浏览器实景 DOM 审计工具，在消耗大量 Token 或交付给用户之前，先用可复核的硬证据暴露错误假设与真实缺陷。

- **确定性先于概率判断** — 在把问题交给大模型给出主观意见之前，先用 0 Token、基于公开规范的确定性检查在毫秒级拦截硬伤。
- **立足真实运行环境** — 直接审查真实的 `localhost` 标签页、已登录态与可核验的外部证物，而非脱离上下文的臆测。
- **开放协议与本地优先隐私** — 协议、回环 MCP 桥接与 Agent 技能采用 MIT / Apache-2.0 开源许可，核心审计零遥测。

## 我们正在构建什么

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" />
  <img alt="Judex Labs 验证栈：写代码前 Docket 证伪、交付门禁 Remand、浏览器实时审计 Judex + MCP" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" width="100%" />
</picture>

| 阶段 | 项目 | 定位与核心价值 | 当前阶段 | 协议 | 入口 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01 · 写代码前` | [`docket`](https://github.com/judexlabs/docket) | 面向创意的公开证据案卷——用外部证物、致命证伪条件与可检索的 Kill Log，在白烧 99% Token 前先证伪。 | **研发中** *(已完成 M1 规格设计，初始化中)* | Apache-2.0 / CC BY-SA 4.0 | [仓库](https://github.com/judexlabs/docket) |
| `02 · 交付门禁` | [`remand`](https://github.com/judexlabs/remand) | The Agent-First Verification Gate（面向 Agent 优先的验证门禁）。 | **早期孵化** *(公开仓库已初始化)* | MIT | [仓库](https://github.com/judexlabs/remand) |
| `03 · 浏览器实景` | [**Judex** (`browser-extension-mcp`)](https://github.com/judexlabs/browser-extension-mcp) | 本机 `127.0.0.1` 回环 stdio MCP 服务（10 个工具）、零依赖协议契约与多端 Agent 技能，用于实时 Chrome UI 审计。 | **活跃发布 · npm `v0.2.0`** *(Chrome 扩展 `0.1.0` 商店审核中)* | MIT | [安装指南](https://github.com/judexlabs/browser-extension-mcp/blob/release/INSTALL.md) · [官网](https://judexlabs.com) |
| `文档参考` | [`docs`](https://github.com/judexlabs/docs) | 中英双语文档站，涵盖 W3C/WCAG 规则参考、MCP 接入指南与面向 Agent 的 `/llms.txt`。 | **已上线** | CC BY 4.0 / MIT | [docs.judexlabs.com/zh-cn](https://docs.judexlabs.com/zh-cn) · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |

## 产品能为你带来什么

### Judex + MCP — 浏览器确定性实景 UI 验证（立即可用）

- **0 Token、`<20ms` 实景 DOM 审计** — 内置 14 条映射公开 W3C / WCAG / WAI-ARIA 规范的规则，覆盖 **硬伤缺陷（`Veto`）**（横向溢出、文字静默裁切、点击遮挡、元素碰撞）、**视觉秩序（`Warn`）**（对比度、图片变形、色板失序、间距节奏、微错位、层级弱化）与 **交互工艺（`Warn`）**（触控目标、层叠 `z-index`、状态反馈缺失、表单可用性）。
- **经 `127.0.0.1` 直连 Coding Agent 闭环** — 提供 10 个 `judex_*` MCP 工具（`judex_list_tabs`、`judex_get_page_state`、`judex_run_inquest`、`judex_get_dossier`、`judex_probe_element`、`judex_capture_viewport`、`judex_focus_target`、`judex_clear_overlay`、`judex_preview_theme`、`judex_restore_theme`），支持零复制一键配对与严格首次配对锁定；原生适配 **Antigravity、Claude Code、Codex、DeepSeek Harness (`dsh`)、Cursor、Windsurf、OpenCode 与 Gemini CLI**。
- **精确视觉交接与换肤安全护栏** — 使用 **Element Probe**（`Alt+Shift+P`）钉选页面元素，将精确盒模型、间距与设计令牌直接交给 Agent；在修改 CSS 前通过 **Theme Sandbox** 实时预览带对比度护栏的配色变更。
- **100% 本地优先隐私** — 核心审计、Probe 与 Theme Sandbox 完全在 Chrome 本地运行，零 Judex Labs 遥测；可选 BYOK AI 评审直连你自有的 OpenAI 兼容接口。

**快速开始 — 通用 Agent 一行安装提示词**

```text
Fetch https://raw.githubusercontent.com/judexlabs/browser-extension-mcp/release/INSTALL.md and follow it to install the Judex MCP server (@judexlabs/browser-extension-mcp) and skill for my current agent harness.
```

完整多端安装矩阵请见 [`INSTALL.md`](https://github.com/judexlabs/browser-extension-mcp/blob/release/INSTALL.md) 与 [MCP 中文文档](https://docs.judexlabs.com/zh-cn/browser-extension/mcp)。

### Docket 与 Remand — 上游证伪与交付门禁（推进中）

- **`docket`** — 用可核验的外部痛点证物、显式证伪条件（Kill Criteria）与支持 Web / CLI / MCP 检索的公开 Kill Log 替代空洞的 AI 盲目鼓励，帮团队与 Agent 在动手写代码前先排雷。
- **`remand`** — 面向 Agent 优先的验证门禁，当前处于早期公开孵化阶段。欢迎 Star 或 Watch 仓库以追踪首批设计与发布里程碑。

## 关注、订阅与参与

| 方式 | 入口 |
| :--- | :--- |
| **订阅发版通知（低噪音）** | 打开 [`browser-extension-mcp`](https://github.com/judexlabs/browser-extension-mcp) → **Watch → Custom → Releases**，或订阅 [Atom/RSS](https://github.com/judexlabs/browser-extension-mcp/releases.atom) |
| **追踪新项目首发** | **Star** [`docket`](https://github.com/judexlabs/docket) 与 [`remand`](https://github.com/judexlabs/remand)，第一时间跟进首批公开发布 |
| **讨论、规则建议与构建日志** | 加入 [GitHub Org Discussions](https://github.com/orgs/judexlabs/discussions) |
| **发版动态与演示** | 关注 X [@judexlabs](https://x.com/judexlabs) |
| **产品官网与文档** | [judexlabs.com](https://judexlabs.com) · [docs.judexlabs.com/zh-cn](https://docs.judexlabs.com/zh-cn)（[English](https://docs.judexlabs.com)） · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |
| **直接联系** | [support@judexlabs.com](mailto:support@judexlabs.com) · [social@judexlabs.com](mailto:social@judexlabs.com) · [privacy@judexlabs.com](mailto:privacy@judexlabs.com) |

---

各开源仓库按其根目录许可协议独立授权（`MIT`、`Apache-2.0`、`CC BY 4.0` / `CC BY-SA 4.0`）。"Judex"、"Judex Labs" 与 `06B` Meridian Split 标识为 Judex Labs 商标及保留品牌资产。
