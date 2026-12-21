# Security Policy

Judex Labs takes security and privacy seriously across all public repositories, packages, and integrations.

## Reporting a Vulnerability

**Do not open a public GitHub Issue for an active security vulnerability.**

Please report security issues privately through one of these channels:

1. **GitHub Security Advisories** — Open a private advisory draft under the affected repository's **Security** tab.
2. **Email** — Send details to [support@judexlabs.com](mailto:support@judexlabs.com) with the subject prefix `[SECURITY]`.

Include affected repository/version, reproduction steps, and impact assessment. We aim to acknowledge reports within **5 business days**.

## Local Pairing & Credential Hygiene

- Never commit, paste, log, or attach `~/.judex/mcp-bridge.json`, pairing tokens, API keys, `.env` files, or bearer credentials in issues, discussions, or pull requests.
- If a local pairing token is ever exposed or you switch browsers/profiles, click **Unpair** in the extension or reset pairing locally with:

```bash
npx -y @judexlabs/browser-extension-mcp --reset-pairing
```

## Supported Versions

Security fixes are released on the latest published minor/patch line of each active package or repository.
