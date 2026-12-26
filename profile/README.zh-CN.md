<a href="https://judexlabs.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-light.svg" />
    <img alt="Judex Labs — AI 时代的质量与品味基础设施" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-light.svg" width="100%" />
  </picture>
</a>

<p align="center">
  <a href="https://github.com/judexlabs">English</a> &#183;
  <strong>简体中文</strong> &#183;
  <a href="https://github.com/judexlabs/.github/blob/release/CHARTER.zh-CN.md">组织宪章</a> &#183;
  <a href="https://judexlabs.com">官网</a> &#183;
  <a href="https://docket.judexlabs.com">Docket</a> &#183;
  <a href="https://assize.judexlabs.com">Assize</a> &#183;
  <a href="https://rubric.judexlabs.com">Rubric</a> &#183;
  <a href="https://judexlabs.com/zh-cn/docs">中文文档</a> &#183;
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a>
</p>

## 组织宗旨

AI 把生成创意、代码与界面的成本压到了地板，却天然把产出拉向**均值平庸（Slop）**。**Judex Labs** 打造 **AI 时代的质量与品味基础设施**——把大师级的标准、品味与工程纪律编码进可执行系统，帮助严肃的独立建造者与精干团队借助 AI 一次性交付经得起世界检验的作品。

- **确定性硬证据筑底** — 凡是能靠规范、真实环境、AST 与哈希在毫秒级零 Token 判明的硬伤，绝不交给大模型猜测。
- **锚定证据的对抗式评审** — 高阶产品、审美与语义判断必须站在硬证据之上，拒绝“好好先生”式夸夸，给出可执行纠偏。
- **人类品味主权与诚实伦理** — 基础设施守底线、露盲区，绝不搞算法审美独裁；坚持开放标准、诚实定价（零边际成本本地能力绝不收伪月租）与零追踪隐私。

## 验证架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" />
  <img alt="Judex Labs 验证架构：开发者与 AI Coding Agent 经由 Docket、Remand、Inquest + MCP 与共享开放基座形成闭环" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" width="100%" />
</picture>

| 阶段 | 项目 | 定位 | 入口 |
| :--- | :--- | :--- | :--- |
| `01 · 写代码前` | [`docket`](https://github.com/judexlabs/docket) | 面向创意的公开证据案卷——挂载外部证物、致命证伪条件与公开 Kill Log。 | [docket.judexlabs.com](https://docket.judexlabs.com) · [仓库](https://github.com/judexlabs/docket) |
| `02 · 交付门禁` | [`remand`](https://github.com/judexlabs/remand) | 独立运行的 Agent 优先静态校验与格式化门禁，内置托管工具链、防作弊守卫与单向棘轮。 | [remand.judexlabs.com](https://remand.judexlabs.com/zh-cn) · [仓库](https://github.com/judexlabs/remand) |
| `03 · 浏览器实景` | [**Inquest**](https://github.com/judexlabs/inquest) | 实景 DOM 审计公开旗舰仓、开源 MIT `127.0.0.1` 回环 MCP 服务（16 工具）与多客户端插件。 | [安装指南](https://github.com/judexlabs/inquest/blob/release/INSTALL.md) · [inquest.judexlabs.com](https://inquest.judexlabs.com/zh-cn) |
| `04 · 持续评测` | [`assize`](https://github.com/judexlabs/assize) | 面向 Agent、Skill、MCP、CLI 与 SDK 的受控 `(Driver × SUT)` 消融评测引擎。 | [assize.judexlabs.com](https://assize.judexlabs.com) · [仓库](https://github.com/judexlabs/assize) |
| `SVG 与动效` | [`miter`](https://github.com/judexlabs/miter) | 现代 SVG 与动效静态/Chrome `getBBox()` 几何审计器、安全自动修复与 MCP 服务。 | [安装指南](https://github.com/judexlabs/miter/blob/release/INSTALL.md) · [miter.judexlabs.com](https://miter.judexlabs.com/zh-cn) |
| `2D/3D 制片` | [`rostra`](https://github.com/judexlabs/rostra) | Agent 优先的本地 2D/3D 确定性制片、参数化建模、18 条连续性门禁、5 通道 Control Pack 与 MCP 服务。 | [rostra.judexlabs.com](https://rostra.judexlabs.com/zh-cn) · [仓库](https://github.com/judexlabs/rostra) |
| `UI 组件库` | [`rubric`](https://github.com/judexlabs/rubric) | 基于 Base UI、Motion、Tailwind CSS v4 与 OKLCH 令牌的独立 React 19 UI 注册表（`@rubric`）。 | [rubric.judexlabs.com](https://rubric.judexlabs.com) · [仓库](https://github.com/judexlabs/rubric) |
| `基础底座` | [`website`](https://github.com/judexlabs/website) | 组织门户、双语文档枢纽、`/ecosystem.json`、Inquest 隐私政策披露与 `/llms.txt`。 | [中文文档](https://judexlabs.com/zh-cn/docs) · [`llms.txt`](https://judexlabs.com/llms.txt) · [仓库](https://github.com/judexlabs/website) |

---

<p align="center">
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a> &#183;
  <a href="mailto:support@judexlabs.com">support@judexlabs.com</a> &#183;
  <a href="mailto:privacy@judexlabs.com">privacy@judexlabs.com</a>
</p>

<p align="center"><sub>各开源仓库按其根目录协议独立授权（MIT、Apache-2.0、CC BY 4.0 / CC BY-SA 4.0）。“Judex”、“Judex Labs”与 06B Meridian Split 标识为 Judex Labs 商标及保留品牌资产。</sub></p>
