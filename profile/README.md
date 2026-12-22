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
  <a href="https://docket.judexlabs.com">Docket</a> &#183;
  <a href="https://docs.judexlabs.com">Docs</a> &#183;
  <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a> &#183;
  <a href="https://x.com/judexlabs">X (@judexlabs)</a>
</p>

## Why Judex Labs Exists

AI coding agents collapsed the cost of generating ideas, code, and interfaces — turning **unverified output** into the bottleneck. **Judex Labs** builds deterministic falsification, verification gating, and live-DOM inspection tools so developers and coding agents catch flawed assumptions and real defects with hard evidence *before* burning tokens or shipping to users.

- **Deterministic before probabilistic** — Run zero-token, spec-backed checks in milliseconds before asking an LLM for subjective opinion.
- **Built for real environments** — Inspect real `localhost` tabs, authenticated sessions, and verifiable external evidence instead of synthetic guesses.
- **Open protocols, zero-tracking privacy** — MIT and Apache-2.0 protocols, loopback MCP bridges, and multi-harness agent plugins with zero Judex Labs tracking telemetry across both open web tools and local-first workflows.

## The Verification Stack

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" />
  <img alt="Judex Labs Verification Stack: Docket before code, Remand at the gate, Inquest + MCP in the browser" src="https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/stack-light.svg" width="100%" />
</picture>

| Stage | Project | Focus | Current Status | License | Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01 · Before Code` | [`docket`](https://github.com/judexlabs/docket) | Open evidence docket for ideas — SHA-256 external exhibits, kill criteria, structured panel reviews, and a public Kill Log across Web, CLI, and 7 MCP tools. | **Live · `v0.1.0` on npm** *(Web live at `docket.judexlabs.com`)* | Apache-2.0 / CC BY-SA 4.0 | [docket.judexlabs.com](https://docket.judexlabs.com) · [Repository](https://github.com/judexlabs/docket) |
| `02 · At the Gate` | [`remand`](https://github.com/judexlabs/remand) | Agent-first verification gate wrapping native linters, formatters, and tests (TS/JS, Rust, Python, Go) with 35 rules, BLAKE3 test receipts, unidirectional ratchets, and 5 read-only MCP tools. | **Public Preview · `v0.1.0`** *(Build from source; crates.io & npm coming soon)* | MIT | [Repository](https://github.com/judexlabs/remand) |
| `03 · In the Browser` | [**Inquest** (`inquest-mcp`)](https://github.com/judexlabs/inquest-mcp) | Loopback `127.0.0.1` stdio MCP server (14 tools), 22 deterministic rules (layout, contrast, design drift, anti-slop), DesignSpec contracts, Review Notes, and multi-harness plugin for live Chrome UI auditing. | **Live · `v0.1.0` on npm** *(Chrome Extension `0.1.0` live; `0.2.0` update in store review)* | MIT | [Install Guide](https://github.com/judexlabs/inquest-mcp/blob/release/INSTALL.md) · [Website](https://judexlabs.com) |
| `Reference` | [`docs`](https://github.com/judexlabs/docs) | Bilingual (EN / ZH-CN) documentation portal with W3C/WCAG rule specs, MCP setup guides, and agent-ready `/llms.txt`. | **Live** | CC BY 4.0 / MIT | [docs.judexlabs.com](https://docs.judexlabs.com) · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |

## Products & Quick Start

### 01 · Docket — Falsify Ideas Before Code (Live)

- **Structured falsification flow** — File **Cases**, attach external **Exhibits** with SHA-256 fingerprints and minimal attributed excerpts, submit `EVIDENCE` / `HYPOTHESIS` **Challenges** with explicit kill criteria, run multi-role evidence-ledger **Panel Reviews** (`VERIFIED_FACT`, `COMPUTED`, `INFERENCE`, `UNSUPPORTED`), link **Precedents**, and record dismissed ideas in the searchable public **Kill Log** (`cases/` under `CC BY-SA 4.0`).
- **Web, CLI & 7 MCP tools** — Use [docket.judexlabs.com](https://docket.judexlabs.com), the `@judexlabs/docket` CLI, `@judexlabs/docket-mcp` stdio server + `/api/mcp` (`docket_search_cases`, `docket_search_kill_log`, `docket_get_case` for anonymous reads; `docket_file_case`, `docket_add_exhibit`, `docket_add_challenge`, `docket_add_precedent` for scoped writes), and `@judexlabs/docket-protocol` — all `v0.1.0` on npm.
- **Untrusted-data trust boundary & plugins** — Read responses wrap external excerpts in random `<<<DOCKET_UNTRUSTED_*>>>` Spotlighting delimiters with `content_trust: "untrusted_external_data"`, enforce SSRF URL guards, and ship multi-harness plugin manifests (`plugins/docket` for **Antigravity, Claude Code, and Codex**).

**Quick Start**

```bash
# Search public cases & the Kill Log from the CLI
npx -y @judexlabs/docket search --dismissed

# Launch the local stdio MCP server (anonymous reads work out of the box)
npx -y @judexlabs/docket-mcp
```

### 02 · Remand — The Agent-First Verification Gate (Public Preview · `v0.1.0`)

- **Wraps native toolchains without replacing them** — Orchestrates existing linters, formatters, and test runners across TS/JS (`vp` / Oxlint / ESLint / Vitest), Rust (`clippy` / `rustfmt` / `nextest`), Python (`ruff` / `pytest`), and Go (`golangci-lint` / `gofmt` / `go test`), failing closed (`RMD-ENV-001`) when a required binary is missing.
- **35 canonical rules (`catalog/rules.json`) & zero-waiver agent discipline** — 20 core + Tree-sitter guards block locked-config edits (`RMD-CFG-001`), inline suppressions & agent `WAIVER(...)` (`RMD-WVR-001`), test tampering / sleeps / retries (`RMD-TST-001..005`), silent errors, and entropy caps; plus **15 deep JS/TS rules** in `@judexlabs/remand-lint` (Oxlint & ESLint v9+ `recommended`, `strict`, `layout`, and `all` presets).
- **BLAKE3 test receipts, ratchets & 5 read-only MCP tools** — `remand test` binds `.remand/receipt.json` to the workspace tree hash; unidirectional `[ratchet.*]` baselines shrink downward only; deterministic `Why / Fix / Do NOT` + `ESCALATE_TO_HUMAN` (exit `2`) diagnostics emit in Compact / JSON / SARIF and through `remand mcp` (`remand_check`, `remand_diff_audit`, `remand_ratchet_status`, `remand_test_receipt`, `remand_explain_rule`) with `plugins/remand` for **Antigravity, Claude Code, and Codex**.

**Quick Start *(Build from Source — crates.io & npm releases coming soon)***

```bash
git clone https://github.com/judexlabs/remand.git && cd remand
cargo install --path crates/remand-cli
remand init --harness claude,cursor,codex,antigravity,git --preset standard
remand check --mode agent --require-evidence
```

### 03 · Inquest + MCP — Deterministic Live-DOM Verification (Live)

- **Zero-token, `<20ms` live-DOM audits** — **22 deterministic rules across 5 groups**: **Hard Defects** (`Veto`, 4: horizontal overflow, silent text clipping, hit-test occlusion, element collision), **Visual Order** (`Warn`, 6: WCAG contrast, distorted images, palette disorder, spacing rhythm, micro-misalignment, weak hierarchy), **Interaction Craft** (`Warn`, 4: small touch targets, stacking `z-index`, missing state feedback, form usability), **Design Drift** (`Warn`, 4: color token bypass, typography drift, radius scale drift, forbidden patterns), and **Anti-Slop** (`Warn`, 4: placeholder/dead affordances, fake live telemetry, eyebrow pill spam, heavy AI decoration).
- **14 `inquest_*` MCP tools over `127.0.0.1` loopback stdio** — Core audit, dossier, probe, capture, focus, overlay & theme tools (`inquest_list_tabs`, `inquest_get_page_state`, `inquest_run`, `inquest_get_dossier`, `inquest_probe_element`, `inquest_capture_viewport`, `inquest_focus_target`, `inquest_clear_overlay`, `inquest_preview_theme`, `inquest_restore_theme`) plus **DesignSpec contracts & Review Notes** (`inquest_get_design_spec`, `inquest_set_design_spec`, `inquest_get_review_notes`, `inquest_resolve_review_notes`), with zero-copy one-click pairing, a strict first-pair lock, and native plugins & skills for **Antigravity, Claude Code, Codex, DeepSeek Harness (`dsh`), Cursor, Windsurf, OpenCode, and Gemini CLI**.
- **Precision visual handoff & theme safety** — Pin any element with **Element Probe** (`Alt+Shift+P`), bind `DESIGN.md` / CSS token contracts, leave pinned **Review Notes**, or preview WCAG-guarded palette edits in **Theme Sandbox** before modifying CSS.
- **100% local-first privacy & release status** — Core audits, Probe, Design Specs, Review Notes, and Theme Sandbox run completely inside Chrome with zero Judex Labs telemetry (optional BYOK AI Critique connects strictly to your own OpenAI-compatible endpoint). `@judexlabs/inquest-mcp` & `@judexlabs/inquest-protocol` `v0.1.0` are live on npm; Chrome Extension `0.1.0` is live on the Chrome Web Store, and the `0.2.0` update (Inquest rebrand, 22 rules, Design Specs & Review Notes) is in store review.

**Quick Start — Universal Agent Install Prompt**

```text
Fetch https://raw.githubusercontent.com/judexlabs/inquest-mcp/release/INSTALL.md and follow it to install the Inquest MCP server (@judexlabs/inquest-mcp) and skill for my current agent harness.
```

See the [full harness installation matrix (`INSTALL.md`)](https://github.com/judexlabs/inquest-mcp/blob/release/INSTALL.md) and [MCP documentation](https://docs.judexlabs.com/inquest/mcp).

## Stay in the Loop

| How to Follow | Where |
| :--- | :--- |
| **Subscribe to releases (low noise)** | Watch → Custom → Releases on [`inquest-mcp`](https://github.com/judexlabs/inquest-mcp) ([Atom/RSS](https://github.com/judexlabs/inquest-mcp/releases.atom)), [`docket`](https://github.com/judexlabs/docket), and [`remand`](https://github.com/judexlabs/remand) |
| **Track upcoming milestones** | Follow [`remand`](https://github.com/judexlabs/remand) for crates.io & npm publication, and [`inquest-mcp`](https://github.com/judexlabs/inquest-mcp) / [@judexlabs](https://x.com/judexlabs) for the Inquest Chrome Extension `0.2.0` store update |
| **Discussions, rule ideas & build logs** | Join [GitHub Org Discussions](https://github.com/orgs/judexlabs/discussions) |
| **Release notes & visual demos** | Follow [@judexlabs on X](https://x.com/judexlabs) |
| **Product portals & documentation** | [judexlabs.com](https://judexlabs.com) · [docket.judexlabs.com](https://docket.judexlabs.com) · [docs.judexlabs.com](https://docs.judexlabs.com) ([简体中文](https://docs.judexlabs.com/zh-cn)) · [`llms.txt`](https://docs.judexlabs.com/llms.txt) |
| **Direct contact** | [support@judexlabs.com](mailto:support@judexlabs.com) · [social@judexlabs.com](mailto:social@judexlabs.com) · [privacy@judexlabs.com](mailto:privacy@judexlabs.com) |

---

Open-source repositories are licensed individually (`MIT`, `Apache-2.0`, `CC BY 4.0` / `CC BY-SA 4.0`). "Judex", "Judex Labs", and the `06B` Meridian Split mark are trademarks of Judex Labs.
