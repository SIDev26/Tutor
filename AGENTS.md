# Agent instructions

Shared context for every assistant that opens this repo: Grok in Cursor, Claude, Claude Code, ChatGPT, Codex, and GitHub Copilot. [CLAUDE.md](CLAUDE.md) and [.github/copilot-instructions.md](.github/copilot-instructions.md) point here. If a tool loads only one of those files, follow that pointer and read this file.

## What this repo is

A founding-team hub for **Saige**, a K–5 math mastery tutor for Florida home-education families. The name decision is in [docs/DECISIONS.md](docs/DECISIONS.md).

`main` holds the hub docs and the Saige app (Next.js, Prisma, Postgres/Neon). The no-login example is `/demo`.

Read [docs/README.md](docs/README.md) and then the product brief, the decision log, and the task board before you edit.

## Hard rules

- Never push to `main`. Branch from an up-to-date `main` unless the task is to continue one of the pull requests above.
- Branch names: `name/short-topic` for a person. Agent branches may use the `cursor/` prefix this repo already uses.
- Small pull requests. Use [.github/pull_request_template.md](.github/pull_request_template.md).
- Jamie ([@SIDev26](https://github.com/SIDev26)) reviews. [.github/CODEOWNERS](.github/CODEOWNERS) lists that owner for every file.
- In the pull request body, name the assistant that produced the work.
- Update [docs/DECISIONS.md](docs/DECISIONS.md) and [docs/TASKS.md](docs/TASKS.md) in the same pull request when a decision or a task changes.
- No secrets in commits or in the pull request. Do not add `.env` files. Do not invent API keys.
- Do not change application code for a docs-only task.
- Mark anything the code does not implement as **Inferred**. Bilingual English/Spanish is inferred. Parent pages show the decided plan: a free placement check, the Saige plan at $399/year or $39/month per child, and $199/year or $19/month for each additional child. Schools and home-education groups are “contact us.” Nothing charges a card. The Next.js app covers Florida B.E.S.T. benchmarks for grades 2–5, plus the placement check, mastery practice, and the parent dashboard. The earlier grades 2–4 Common Core slice remains in leftover skill-map code.

## Product facts that are easy to get wrong

- Saige does not show model-written text to a child and has no chat. Mastery is Bayesian Knowledge Tracing over logged attempts. The parent approves the plan before practice. The public example uses pre-written problems for Leo, grade 4, and is labeled example data.
- The public example is `/demo` (Leo, grade 4). It uses pre-written problems and does not call a live model.

Fuller detail, including what is inferred: [docs/PRODUCT_BRIEF.md](docs/PRODUCT_BRIEF.md). The human-facing workflow: [CONTRIBUTING.md](CONTRIBUTING.md). Teammate setup: [docs/TEAM_ONBOARDING.md](docs/TEAM_ONBOARDING.md).
