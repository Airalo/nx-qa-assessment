---
description: Run this repo's checks before a commit or PR (workflow lint, PR title, Off Limits, secrets)
allowed-tools: Bash(git ls-files:*), Bash(git diff:*), Bash(git status:*), Bash(git log:*), Bash(yq:*)
---
Run the checks below and report each one as pass or fail. Don't fix anything unless asked.
Run each command as its own Bash call (no `;`, `&&` or pipes), so it matches `allowed-tools`.

1. **Workflow YAML**: list files with `git ls-files -co --exclude-standard '.github/workflows/*.yml'`, then run
   `yq 'select(false)' <files>`. It prints nothing when all files parse. Needs mikefarah yq.
2. **Workflow lint**: `actionlint` (no arguments, it reads `.github/workflows`). If it is not installed, say so.
3. **PR title**: the CI job `check-pr-title.yml` needs a Conventional Commit, plus a Jira key `(ABC-123)` when it sets
   `require_jira_ticket: true`. Read `git log -1 --format=%s` and say whether it fits.
4. **Off Limits**: read `git diff origin/main...` plus uncommitted changes. Flag as "needs approval" any change to
   `.github/workflows/`, `.github/CODEOWNERS`, `.github/renovate.json`, `.claude/settings.local.json` or `.claude/settings.json` (see AGENTS.md).
5. **Security**: in the same diff, flag secrets or tokens, `.env` files, widened workflow `permissions:`,
   `secrets: inherit` outside `airalo/plx-workflows`, and changed `@v1` pins.

End with one line: ready to commit, or what to fix first.
