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
  <a href="https://judexlabs.com/zh-cn/docs">中文文档</a> &#183;
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a>
</p>

## 组织宗旨

AI Coding Agent 把生成创意、代码与界面的成本压缩到了地板，**未经验证的产出**由此成为真正的瓶颈。**Judex Labs** 打造确定性证伪、验证门禁与浏览器实景 DOM 审计工具，帮助开发者与 Coding Agent 在消耗 Token 或交付给用户之前，先用可复核的硬证据暴露错误假设与真实缺陷。

- **确定性先于概率判断** — 在请大模型给出主观意见之前，先用 0 Token、基于规范的检查在毫秒级拦截硬伤。
- **立足真实运行环境** — 直接审查真实的 `localhost` 标签页、实时状态与可署名外部证物，而非脱离上下文的臆测。
- **开放协议与零追踪隐私** — 采用 MIT / Apache-2.0 开放协议与本地回环 MCP 桥接，在本地优先工作流中保持零 Judex Labs 追踪遥测。

## 验证架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" />
  <img alt="Judex Labs 验证架构：开发者与 AI Coding Agent 经由 Docket、Remand、Inquest + MCP 与共享开放基座形成闭环" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" width="100%" />
</picture>

| 阶段 | 项目 | 定位 | 入口 |
| :--- | :--- | :--- | :--- |
| `01 · 写代码前` | [`docket`](https://github.com/judexlabs/docket) | 面向创意的公开证据案卷——挂载外部证物、致命证伪条件与公开 Kill Log。 | [docket.judexlabs.com](https://docket.judexlabs.com) · [仓库](https://github.com/judexlabs/docket) |
| `02 · 交付门禁` | [`remand`](https://github.com/judexlabs/remand) | 面向 Agent 优先的验证门禁，包裹原生 Linter、Formatter 与测试器，提供凭证与单向棘轮。 | [仓库](https://github.com/judexlabs/remand) |
| `03 · 浏览器实景` | [**Inquest** (`inquest-mcp`)](https://github.com/judexlabs/inquest-mcp) | 本机 `127.0.0.1` 回环 MCP 服务与 Chrome 审计流，实现 0 Token 实景 DOM 验证。 | [安装指南](https://github.com/judexlabs/inquest-mcp/blob/release/INSTALL.md) · [官网](https://judexlabs.com) |
| `基础底座` | [`website`](https://github.com/judexlabs/website) | 统一官网、中英双语文档门户、规则规范、MCP 指南与面向 Agent 的 `/llms.txt`。 | [中文文档](https://judexlabs.com/zh-cn/docs) · [`llms.txt`](https://judexlabs.com/llms.txt) · [仓库](https://github.com/judexlabs/website) |

---

<p align="center">
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a> &#183;
  <a href="mailto:support@judexlabs.com">support@judexlabs.com</a> &#183;
  <a href="mailto:privacy@judexlabs.com">privacy@judexlabs.com</a>
</p>

<p align="center"><sub>各开源仓库按其根目录协议独立授权（MIT、Apache-2.0、CC BY 4.0 / CC BY-SA 4.0）。“Judex”、“Judex Labs”与 06B Meridian Split 标识为 Judex Labs 商标及保留品牌资产。</sub></p>
