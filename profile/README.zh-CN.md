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
  <a href="https://docket.judexlabs.com">Docket</a> &#183;
  <a href="https://docs.judexlabs.com/zh-cn">中文文档</a> &#183;
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a>
</p>

## 为什么存在 Judex Labs

AI Coding Agent 把生成创意、代码与界面的成本压缩到了地板，真正的瓶颈随之转向**未经验证的产出**。**Judex Labs** 打造面向开发者与 Coding Agent 的确定性证伪、验证门禁与浏览器实景 DOM 审计工具，在消耗大量 Token 或交付给用户之前，先用可复核的硬证据暴露错误假设与真实缺陷。

- **确定性先于概率判断** — 在把问题交给大模型给出主观意见之前，先用 0 Token、基于公开规范的确定性检查在毫秒级拦截硬伤。
- **立足真实运行环境** — 直接审查真实的 `localhost` 标签页、已登录态与可核验的外部证物，而非脱离上下文的臆测。
- **开放协议与零追踪隐私** — 协议、回环 MCP 桥接与多端 Agent 插件采用 MIT / Apache-2.0 开源许可，在开放 Web 工具与本地优先工作流中均保持零 Judex Labs 追踪遥测。

## 验证工具栈

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" />
  <img alt="Judex Labs 验证栈：写代码前 Docket 证伪、交付门禁 Remand、浏览器实时审计 Inquest + MCP" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" width="100%" />
</picture>

| 阶段 | 项目 | 定位与核心价值 | 当前阶段 | 协议 | 入口 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01 · 写代码前` | [`docket`](https://github.com/judexlabs/docket) | 面向创意的公开证据案卷——提供 SHA-256 外部证物、致命证伪条件、结构化评审与公开 Kill Log，覆盖 Web、CLI 与 7 个 MCP 工具。 | **已上线 · npm `v0.1.0`** *(Web 端已上线 `docket.judexlabs.com`)* | Apache-2.0 / CC BY-SA 4.0 | [docket.judexlabs.com](https://docket.judexlabs.com) · [仓库](https://github.com/judexlabs/docket) |
| `02 · 交付门禁` | [`remand`](https://github.com/judexlabs/remand) | 面向 Agent 优先的验证门禁，包裹原生 Linter、Formatter 与测试器（TS/JS、Rust、Python、Go），内置 35 条规则、BLAKE3 测试凭证、单向棘轮与 5 个只读 MCP 工具。 | **公开预览 · `v0.1.0`** *(源码构建；crates.io 与 npm 即将发布)* | MIT | [仓库](https://github.com/judexlabs/remand) |
| `03 · 浏览器实景` | [**Inquest** (`inquest-mcp`)](https://github.com/judexlabs/inquest-mcp) | 本机 `127.0.0.1` 回环 stdio MCP 服务（14 个工具）、22 条确定性规则（布局、对比度、设计漂移与反 Slop）、DesignSpec 契约、Review Notes 与多端插件。 | **已上线 · npm `v0.1.0`** *(Chrome 扩展 `0.1.0` 已上线；`0.2.0` 更新审核中)* | MIT | [安装指南](https://github.com/judexlabs/inquest-mcp/blob/release/INSTALL.md) · [官网](https://judexlabs.com) |
| `文档参考` | [`docs`](https://github.com/judexlabs/docs) | 中英双语文档站，涵盖 W3C/WCAG 规则参考、MCP 接入指南与面向 Agent 的 `/llms.txt`。 | **已上线** | CC BY 4.0 / MIT | [docs.judexlabs.com/zh-cn](https://docs.judexlabs.com/zh-cn) · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |

## 核心产品与快速上手

### 01 · Docket — 写代码前先证伪创意（已上线）

- **结构化证伪闭环** — 提交 **Case**、挂载带 SHA-256 指纹与最小署名摘录的外部 **Exhibit**、提出带显式证伪条件的 `EVIDENCE` / `HYPOTHESIS` **Challenge**、执行基于证据台账的多角色 **Panel Review**（`VERIFIED_FACT`、`COMPUTED`、`INFERENCE`、`UNSUPPORTED`）、关联真实 **Precedent**，并将已证伪创意归档至可检索的公开 **Kill Log**（`cases/` 采用 `CC BY-SA 4.0`）。
- **Web、CLI 与 7 个 MCP 工具** — 涵盖 [docket.judexlabs.com](https://docket.judexlabs.com)、`@judexlabs/docket` CLI、`@judexlabs/docket-mcp` stdio 服务与 `/api/mcp`（3 个匿名读工具：`docket_search_cases`、`docket_search_kill_log`、`docket_get_case`；4 个鉴权写工具：`docket_file_case`、`docket_add_exhibit`、`docket_add_challenge`、`docket_add_precedent`）以及 `@judexlabs/docket-protocol`，三包均已在 npm 发布 `v0.1.0`。
- **外部内容信任边界与多端插件** — 读取响应自动使用随机 `<<<DOCKET_UNTRUSTED_*>>>` Spotlighting 分隔符包裹外部摘录并标记 `content_trust: "untrusted_external_data"`，内置 SSRF URL 防护，并提供多端插件清单（`plugins/docket`，支持 **Antigravity、Claude Code 与 Codex**）。

**快速开始**

```bash
# 通过 CLI 检索公开案卷与 Kill Log
npx -y @judexlabs/docket search --dismissed

# 启动本地 stdio MCP 服务（匿名读取开箱即用）
npx -y @judexlabs/docket-mcp
```

### 02 · Remand — 面向 Agent 优先的验证门禁（公开预览 · `v0.1.0`）

- **包裹原生工具链而非取而代之** — 统一编排 TS/JS（`vp` / Oxlint / ESLint / Vitest）、Rust（`clippy` / `rustfmt` / `nextest`）、Python（`ruff` / `pytest`）与 Go（`golangci-lint` / `gofmt` / `go test`）的原生检查，缺失必需二进制时 fail-closed（`RMD-ENV-001`）。
- **35 条规范规则（`catalog/rules.json`）与 Agent 零豁免纪律** — 20 条核心与 Tree-sitter 守卫拦截锁定配置篡改（`RMD-CFG-001`）、内联抑制与 Agent 模式 `WAIVER(...)`（`RMD-WVR-001`）、测试篡改 / 固定休眠 / 重试（`RMD-TST-001..005`）、静默吞错与熵超限；另有 **15 条深度 JS/TS 规则**封装于 `@judexlabs/remand-lint`（提供 Oxlint 与 ESLint v9+ `recommended`、`strict`、`layout`、`all` 预设）。
- **BLAKE3 测试凭证、单向棘轮与 5 个只读 MCP 工具** — `remand test` 将 `.remand/receipt.json` 绑定至工作区树哈希；单向 `[ratchet.*]` 基线仅允许向下收紧；通过 Compact / JSON / SARIF 及 `remand mcp`（`remand_check`、`remand_diff_audit`、`remand_ratchet_status`、`remand_test_receipt`、`remand_explain_rule`）输出确定性 `Why / Fix / Do NOT` 与 `ESCALATE_TO_HUMAN`（退出码 `2`）诊断，配套 `plugins/remand` 支持 **Antigravity、Claude Code 与 Codex**。

**快速开始 *（源码构建 — crates.io 与 npm 即将发布）***

```bash
git clone https://github.com/judexlabs/remand.git && cd remand
cargo install --path crates/remand-cli
remand init --harness claude,cursor,codex,antigravity,git --preset standard
remand check --mode agent --require-evidence
```

### 03 · Inquest + MCP — 浏览器确定性实景 UI 验证（已上线）

- **0 Token、`<20ms` 实景 DOM 审计** — 内置 **22 条确定性规则（5 大分组）**：**硬伤缺陷（`Veto`，4 条）**（横向溢出、文字静默裁切、点击遮挡、元素碰撞）、**视觉秩序（`Warn`，6 条）**（对比度、图片变形、色板失序、间距节奏、微错位、层级弱化）、**交互工艺（`Warn`，4 条）**（触控目标、层叠 `z-index`、状态反馈缺失、表单可用性）、**设计漂移（`Warn`，4 条）**（色彩令牌旁路、字体漂移、圆角标尺漂移、禁用模式）与 **反 Slop（`Warn`，4 条）**（占位/死交互、虚假实时遥测、眉毛标签滥用、重度 AI 装饰）。
- **经 `127.0.0.1` 回环 stdio 暴露 14 个 `inquest_*` MCP 工具** — 包含 10 个核心审计 / 档案 / 探针 / 截图 / 聚焦 / 遮罩 / 主题工具（`inquest_list_tabs`、`inquest_get_page_state`、`inquest_run`、`inquest_get_dossier`、`inquest_probe_element`、`inquest_capture_viewport`、`inquest_focus_target`、`inquest_clear_overlay`、`inquest_preview_theme`、`inquest_restore_theme`）及 4 个 **DesignSpec 契约与 Review Notes 工具**（`inquest_get_design_spec`、`inquest_set_design_spec`、`inquest_get_review_notes`、`inquest_resolve_review_notes`），支持零复制一键配对与严格首次配对锁定；原生适配 **Antigravity、Claude Code、Codex、DeepSeek Harness (`dsh`)、Cursor、Windsurf、OpenCode 与 Gemini CLI**。
- **精确视觉交接与换肤安全护栏** — 使用 **Element Probe**（`Alt+Shift+P`）钉选页面元素，绑定 `DESIGN.md` / CSS 令牌契约，留下钉选 **Review Notes**，或在修改 CSS 前通过 **Theme Sandbox** 实时预览带对比度护栏的配色变更。
- **100% 本地优先隐私与发布状态** — 核心审计、Probe、Design Spec、Review Notes 与 Theme Sandbox 完全在 Chrome 本地运行，零 Judex Labs 遥测（可选 BYOK AI 评审直连你自有的 OpenAI 兼容接口）。`@judexlabs/inquest-mcp` 与 `@judexlabs/inquest-protocol` `v0.1.0` 已发布至 npm；Chrome 扩展 `0.1.0` 已在 Chrome Web Store 上线，`0.2.0` 更新（Inquest 品牌升级、22 条规则、Design Spec 与 Review Notes）审核中。

**快速开始 — 通用 Agent 一行安装提示词**

```text
Fetch https://raw.githubusercontent.com/judexlabs/inquest-mcp/release/INSTALL.md and follow it to install the Inquest MCP server (@judexlabs/inquest-mcp) and skill for my current agent harness.
```

完整多端安装矩阵请见 [`INSTALL.md`](https://github.com/judexlabs/inquest-mcp/blob/release/INSTALL.md) 与 [MCP 中文文档](https://docs.judexlabs.com/zh-cn/inquest/mcp)。

## 关注、订阅与参与

| 方式 | 入口 |
| :--- | :--- |
| **订阅发版通知（低噪音）** | 在 [`inquest-mcp`](https://github.com/judexlabs/inquest-mcp)（[Atom/RSS](https://github.com/judexlabs/inquest-mcp/releases.atom)）、[`docket`](https://github.com/judexlabs/docket) 与 [`remand`](https://github.com/judexlabs/remand) 点击 **Watch → Custom → Releases** |
| **追踪近期里程碑** | 关注 [`remand`](https://github.com/judexlabs/remand) 的 crates.io / npm 发布，以及 [`inquest-mcp`](https://github.com/judexlabs/inquest-mcp) / [@judexlabs](https://x.com/judexlabs) 的 Inquest Chrome 扩展 `0.2.0` 商店更新 |
| **讨论、规则建议与构建日志** | 加入 [GitHub Org Discussions](https://github.com/orgs/judexlabs/discussions) |
| **发版动态与演示** | 关注 X [@judexlabs](https://x.com/judexlabs) |
| **产品入口与文档** | [judexlabs.com](https://judexlabs.com) · [docket.judexlabs.com](https://docket.judexlabs.com) · [docs.judexlabs.com/zh-cn](https://docs.judexlabs.com/zh-cn)（[English](https://docs.judexlabs.com)） · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |
| **直接联系** | [support@judexlabs.com](mailto:support@judexlabs.com) · [social@judexlabs.com](mailto:social@judexlabs.com) · [privacy@judexlabs.com](mailto:privacy@judexlabs.com) |

---

各开源仓库按其根目录许可协议独立授权（`MIT`、`Apache-2.0`、`CC BY 4.0` / `CC BY-SA 4.0`）。"Judex"、"Judex Labs" 与 `06B` Meridian Split 标识为 Judex Labs 商标及保留品牌资产。
