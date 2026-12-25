# AGENTS.md — Judex Labs `.github`

`judexlabs/.github` is a **PUBLIC** repository hosted on default branch `release`. Every file, SVG, and commit message is publicly visible.

## Repository Scope

- `CHARTER.md` / `CHARTER.zh-CN.md` — Public bilingual organization charter (mission, goals, methodology, and non-negotiable red lines).
- `brand/` — Official `06B` Meridian Split Brand Kit (5 vector SVG masters, 5 PNG exports, and `brand/README.md`).
- `profile/README.md` — English organization homepage rendered at `https://github.com/judexlabs`.
- `profile/README.zh-CN.md` — Simplified Chinese mirror.
- `profile/assets/` — Dual-theme (`light` / `dark`) pure-vector SVGs (`hero-*.svg`, `stack-*.svg`).
- Root community health defaults: `SECURITY.md`, `SUPPORT.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `LICENSE`, `NOTICE`, `README.md`.
- `scripts/verify-profile.mjs` — Zero-dependency verifier (`node >=22.18.0`).

## Public Hygiene & Security Boundaries

- **Strictly self-contained:** never reference, link, or depend on private repositories, proprietary packages, internal domains, unpublished designs, secrets, pairing tokens, or local absolute filesystem paths.
- **Camo-safe SVGs:** pure vector SVG only with inline hex colors (`Paper Light` / `Obsidian Dark` + `Vermilion`). Zero `<script>`, `<foreignObject>`, external `http(s)://` URLs, `@import`, or CSS custom properties (`var(--...)`).
- **Canonical URLs in profile READMEs:** use full `https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets/...` URLs inside `<picture>` blocks and canonical HTTPS links for cross-file navigation.
- **No dead links or badge walls:** avoid placeholder links (`href="#"`, `javascript:void(0)`) and third-party animated/status badge walls.

## Verification

Before committing or pushing to `release`:

```bash
node scripts/verify-profile.mjs
git status
git diff
```
