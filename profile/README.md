<a href="https://judexlabs.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-light.svg" />
    <img alt="Judex Labs — Deterministic falsification and verification for the AI Agent era" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/hero-light.svg" width="100%" />
  </picture>
</a>

<p align="center">
  <strong>English</strong> &#183;
  <a href="https://github.com/judexlabs/.github/blob/release/profile/README.zh-CN.md">简体中文</a> &#183;
  <a href="https://judexlabs.com">Website</a> &#183;
  <a href="https://docs.judexlabs.com">Docs</a> &#183;
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a>
</p>

## Why Judex Labs Exists

AI coding agents collapsed the cost of generating ideas, code, and interfaces — turning **unverified output** into the bottleneck. **Judex Labs** builds deterministic falsification, verification gating, and live-DOM inspection tools so developers and coding agents catch flawed assumptions and real defects with hard evidence *before* burning tokens or shipping to users.

- **Deterministic before probabilistic** — Run zero-token, spec-backed checks in milliseconds before asking an LLM for subjective opinion.
- **Built for real environments** — Inspect real `localhost` tabs, authenticated sessions, and verifiable external evidence instead of synthetic guesses.
- **Open protocols, local-first privacy** — MIT and Apache-2.0 protocols, loopback MCP bridges, and agent skills with zero Judex Labs telemetry.

## What We're Building

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" />
  <img alt="Judex Labs Verification Stack: Docket before code, Remand at the gate, Judex + MCP in the browser" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" width="100%" />
</picture>

| Stage | Project | Focus | Current Status | License | Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01 · Before Code` | [`docket`](https://github.com/judexlabs/docket) | Open evidence docket for ideas — external exhibits, kill criteria, and a searchable Kill Log to falsify before burning 99% tokens. | **In Development** *(M1 spec finalized, scaffolding)* | Apache-2.0 / CC BY-SA 4.0 | [Repository](https://github.com/judexlabs/docket) |
| `02 · At the Gate` | [`remand`](https://github.com/judexlabs/remand) | The Agent-First Verification Gate. | **Early Incubation** *(Repository initialized)* | MIT | [Repository](https://github.com/judexlabs/remand) |
| `03 · In the Browser` | [**Judex** (`browser-extension-mcp`)](https://github.com/judexlabs/browser-extension-mcp) | Loopback `127.0.0.1` stdio MCP server (10 tools), zero-dependency protocol, and multi-harness agent skill for live Chrome UI auditing. | **Active · `v0.2.0` on npm** *(Chrome Extension `0.1.0` in store review)* | MIT | [Install Guide](https://github.com/judexlabs/browser-extension-mcp/blob/release/INSTALL.md) · [Website](https://judexlabs.com) |
| `Reference` | [`docs`](https://github.com/judexlabs/docs) | Bilingual (EN / ZH-CN) documentation portal with W3C/WCAG rule specs, MCP setup guides, and agent-ready `/llms.txt`. | **Live** | CC BY 4.0 / MIT | [docs.judexlabs.com](https://docs.judexlabs.com) · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |

## What You Get

### Judex + MCP — Deterministic Live-DOM Verification (Available Now)

- **Zero-token, `<20ms` live-DOM audits** — 14 W3C / WCAG / WAI-ARIA rules organized into **Hard Defects** (`Veto`: horizontal overflow, silent text clipping, hit-test occlusion, element collision), **Visual Order** (`Warn`: WCAG contrast, distorted images, palette disorder, spacing rhythm, micro-misalignment, weak hierarchy), and **Interaction Craft** (`Warn`: touch targets, stacking z-index, missing state feedback, form usability).
- **Direct coding-agent loop over `127.0.0.1`** — 10 `judex_*` MCP tools (`judex_list_tabs`, `judex_get_page_state`, `judex_run_inquest`, `judex_get_dossier`, `judex_probe_element`, `judex_capture_viewport`, `judex_focus_target`, `judex_clear_overlay`, `judex_preview_theme`, `judex_restore_theme`) with zero-copy one-click pairing and a strict first-pair lock. Native plugins & skills for **Antigravity, Claude Code, Codex, DeepSeek Harness (`dsh`), Cursor, Windsurf, OpenCode, and Gemini CLI**.
- **Precision visual handoff & theme safety** — Pin any element with **Element Probe** (`Alt+Shift+P`) to pass exact box geometry, spacing, and tokens straight to your agent, or preview palette edits with **Theme Sandbox** contrast safeguards before modifying CSS.
- **100% local-first privacy** — Core audits, Probe, and Theme Sandbox run completely inside Chrome with zero Judex Labs telemetry; optional BYOK AI Critique connects directly to your own OpenAI-compatible endpoint.

**Quick Start — Universal Agent Install Prompt**

```text
Fetch https://raw.githubusercontent.com/judexlabs/browser-extension-mcp/release/INSTALL.md and follow it to install the Judex MCP server (@judexlabs/browser-extension-mcp) and skill for my current agent harness.
```

See the [full harness installation matrix (`INSTALL.md`)](https://github.com/judexlabs/browser-extension-mcp/blob/release/INSTALL.md) and [MCP documentation](https://docs.judexlabs.com/browser-extension/mcp).

### Docket & Remand — Upstream Falsification & Gating (In Progress)

- **`docket`** — Replaces ungrounded AI cheerleading with verifiable external pain-point exhibits, structured kill criteria, and a shared public Kill Log queryable via Web, CLI, and MCP — so teams and agents falsify weak ideas before writing code.
- **`remand`** — The Agent-First Verification Gate — currently in early public incubation. Star or watch the repository to track initial design and release milestones.

## Stay in the Loop

| How to Follow | Where |
| :--- | :--- |
| **Subscribe to releases (low noise)** | Open [`browser-extension-mcp`](https://github.com/judexlabs/browser-extension-mcp) → **Watch → Custom → Releases**, or subscribe via [Atom/RSS](https://github.com/judexlabs/browser-extension-mcp/releases.atom) |
| **Track upcoming launches** | **Star** [`docket`](https://github.com/judexlabs/docket) and [`remand`](https://github.com/judexlabs/remand) to follow their first public releases |
| **Discussions, rule ideas & build logs** | Join [GitHub Org Discussions](https://github.com/orgs/judexlabs/discussions) |
| **Release notes & visual demos** | Follow [@judexlabs on X](https://x.com/judexlabs) |
| **Product portal & documentation** | [judexlabs.com](https://judexlabs.com) · [docs.judexlabs.com](https://docs.judexlabs.com) ([简体中文](https://docs.judexlabs.com/zh-cn)) · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |
| **Direct contact** | [support@judexlabs.com](mailto:support@judexlabs.com) · [social@judexlabs.com](mailto:social@judexlabs.com) · [privacy@judexlabs.com](mailto:privacy@judexlabs.com) |

---

Open-source repositories are licensed individually (`MIT`, `Apache-2.0`, `CC BY 4.0` / `CC BY-SA 4.0`). "Judex", "Judex Labs", and the `06B` Meridian Split mark are trademarks of Judex Labs.
