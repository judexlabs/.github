<div align="center">
  <a href="https://judexlabs.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/brand/judex-mark-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/judexlabs/.github/release/brand/judex-mark-light.svg" />
      <img alt="Judex Labs" src="https://raw.githubusercontent.com/judexlabs/.github/release/brand/judex-mark-light.svg" width="48" height="48" />
    </picture>
  </a>
  <h1>Judex Labs <code>.github</code></h1>
  <p><strong>Public organization profile, bilingual charter, <code>06B</code> Meridian Split brand kit, and community health defaults.</strong></p>
  <p>
    <a href="https://github.com/judexlabs">Org Profile</a> &#183;
    <a href="./CHARTER.md">Charter (EN)</a> &#183;
    <a href="./CHARTER.zh-CN.md">组织宪章 (ZH)</a> &#183;
    <a href="./brand/README.md">Brand Kit</a> &#183;
    <a href="https://judexlabs.com">judexlabs.com</a> &#183;
    <a href="https://github.com/orgs/judexlabs/discussions">Discussions</a>
  </p>
</div>

This repository hosts the public organization profile, dual-theme brand visuals, and shared community health defaults for **[Judex Labs](https://github.com/judexlabs)**.

## Contents

- `CHARTER.md` / `CHARTER.zh-CN.md` — Public bilingual organization charter (mission, goals, methodology, and red lines)
- `brand/` — Official `06B` Meridian Split Brand Kit (vector SVG masters, PNG exports, and usage specs)
- `profile/README.md` — English organization homepage rendered at [github.com/judexlabs](https://github.com/judexlabs)
- `profile/README.zh-CN.md` — Simplified Chinese mirror
- `profile/assets/` — Dual-theme (`light` / `dark`) pure-vector SVGs aligned with `judexlabs.com`
- `SECURITY.md`, `SUPPORT.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` — Organization-wide defaults inherited by repositories without local overrides
- `scripts/verify-profile.mjs` — Zero-dependency contract, SVG hygiene, link, and public-safety verifier

## Verification

Prerequisites: **Node.js `>=22.18.0`**.

```bash
node scripts/verify-profile.mjs
```

## Licensing & Trademarks

- Repository templates and verification scripts are licensed under [MIT](./LICENSE).
- &ldquo;Judex&rdquo;, &ldquo;Judex Labs&rdquo;, and the `06B` Meridian Split visual marks under `profile/assets/` and `brand/` are reserved trademarks and brand assets; see [NOTICE](./NOTICE).

---

<p align="center">
  <strong>Judex Labs Ecosystem:</strong>
  <a href="https://judexlabs.com">judexlabs.com</a> &#183;
  <a href="https://github.com/judexlabs/docket">docket</a> &#183;
  <a href="https://github.com/judexlabs/remand">remand</a> &#183;
  <a href="https://github.com/judexlabs/inquest">inquest</a> &#183;
  <a href="https://github.com/judexlabs/assize">assize</a> &#183;
  <a href="https://github.com/judexlabs/miter">miter</a> &#183;
  <a href="https://github.com/judexlabs/rubric">rubric</a> &#183;
  <a href="https://github.com/judexlabs/website">website</a>
</p>
