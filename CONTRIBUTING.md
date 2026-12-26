# Contributing to Judex Labs

Thank you for contributing to Judex Labs open-source projects.

## Where to Start

- Browse active public repositories on [github.com/judexlabs](https://github.com/judexlabs).
- Share ideas, rule proposals, or open questions in [GitHub Org Discussions](https://github.com/orgs/judexlabs/discussions).
- Before opening a pull request, read the target repository's own `AGENTS.md`, `README.md`, and `LICENSE` — each repository defines its own tooling, verification commands, and license terms.

## Pull Request Hygiene

- Keep changes focused, minimal, and backed by tests or verification output.
- Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for commit messages (`feat:`, `fix:`, `docs:`, `chore:`, etc.).
- Never commit secrets, API keys, `.env` files, pairing tokens (`~/.inquest/mcp-bridge.json`), or local absolute filesystem paths.
- Respect each repository's trademark notice and `CODE_OF_CONDUCT.md`.

## Licensing

Contributions are accepted under the target repository's license (inbound = outbound). Review the repository-level `LICENSE` and `NOTICE` before submitting:

- `inquest` (protocol, MCP server, and agent plugin) and `remand` — MIT
- `docket` — Apache-2.0 (code) / CC BY-SA 4.0 (case exports)
- `docs` — CC BY 4.0 (prose) / MIT (code snippets & tooling)
- `.github` — MIT (templates & verification scripts)
