# CLAUDE.md

The marketing site of Lumio, a multi-tenant cloud point of sale for retail and counter-service F&B in Indonesia. One landing page and a few small pages, rendered to static files. Registration and sign-in are in `lumio-web`.

@CONTRIBUTING.md

## Fixed

Decided by the owner on 24 December 2026:

- The site is served at `lumiopos.com`, and `www.lumiopos.com` redirects to it.
- Cloudflare serves the files. Publishing a GitHub Release deploys them.
- Lumio costs Rp 50.000 a month or Rp 500.000 a year for each outlet. A year costs ten months.
- The site is live before the back office and before the legal texts. Until then `/daftar` and `/masuk` say that they are not open yet, and `/syarat-layanan` and `/kebijakan-privasi` say that the text is being written.
- Until 0.1.0 is live, a Claude Code session may squash merge its own work pull requests into `develop` once the checks pass. Release and back-merge pull requests stay with the owner. Here this takes precedence over `CONTRIBUTING.md`, "Roles" and "Pull requests".

The repository is public. No secret, server address or personal data goes into it.

## Docs

The index is [docs/README.md](docs/README.md). [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) has the stack and the rules for styles, text, motion and code. It stands in for the `docs/stack.md` of the other repositories. Read it before a change to a page.

## UI language

Indonesian, exactly as in Figma ([docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), "Copy").

## Checks

CI runs these on Linux (`.github/workflows/ci.yml`), once without `VITE_BACKOFFICE_URL` and once with it. A change to one list changes the other in the same pull request.

```
bun ci
bun run lint
bun run build
git diff --exit-code src/routeTree.gen.ts
bun run test:e2e
```

- `bun run build` checks the types first. The tests use the build in `dist/`, so build before them, with the same variables.
- The build writes `src/routeTree.gen.ts` again when the routes changed. The `git diff` fails until that file is staged or committed.
- The tests need `bun --bun x playwright install chromium` once per machine, and again when the version of `@playwright/test` changes.

## Releases

Tag `vX.Y.Z`, release name `vX.Y.Z`. The version is `version` in `package.json`. The GitHub Release carries no files. Publishing it deploys it to Cloudflare through `.github/workflows/deploy.yml`, and the release is done when that run is green ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).

## Claude Code

- Always loaded: `.claude/rules/git-workflow.md`, `code-quality.md`, `subagents.md`.
- No path rules yet. A path rule is added when the code it governs exists.
- Agents: researcher, research-lead, implementer, designer, reviewer. When to use each is in `.claude/rules/subagents.md`.
