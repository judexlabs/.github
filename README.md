# Judex Labs `.github`

This repository hosts the public organization profile, dual-theme brand visuals, and shared community health defaults for **[Judex Labs](https://github.com/judexlabs)**.

## Contents

- `profile/README.md` — English organization homepage rendered at [github.com/judexlabs](https://github.com/judexlabs)
- `profile/README.zh-CN.md` — Simplified Chinese mirror
- `profile/assets/` — Dual-theme (`light` / `dark`) pure-vector SVGs aligned with `judexlabs.com` and `docs.judexlabs.com`
- `SECURITY.md`, `SUPPORT.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` — Organization-wide defaults inherited by repositories without local overrides
- `scripts/verify-profile.mjs` — Zero-dependency contract, SVG hygiene, link, and public-safety verifier

## Verification

Prerequisites: Node.js `>=22.18.0`.

```bash
node scripts/verify-profile.mjs
```

## Licensing & Trademarks

- Repository templates and verification scripts are licensed under [MIT](./LICENSE).
- "Judex", "Judex Labs", and the `06B` Meridian Split visual marks under `profile/assets/` are reserved trademarks and brand assets; see [NOTICE](./NOTICE).
