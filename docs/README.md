# Team hub

This repository is the shared place for a small founding team. Each person may use a different assistant (Grok in Cursor, Claude / Claude Code, ChatGPT / Codex). Work arrives as a branch and a pull request. Jamie ([@SIDev26](https://github.com/SIDev26)) reviews it before it reaches `main`. Lovable stays on its own prototyping lane. See [TEAM_ONBOARDING.md](TEAM_ONBOARDING.md).

`main` holds **Saige**, the Next.js app at the repository root, plus this hub. Saige is the product: parent accounts, a short diagnostic, mastery practice, a no-login example, and a printable home-education portfolio.

The folder `k5-tutor-demo/` is an earlier phone-first prototype. It stays in the repo. It is not the product, and its deployment is left in place.

| What | Where |
| --- | --- |
| Saige. Parent accounts, diagnostic, mastery practice, example path, portfolio. Next.js, Prisma, Postgres. | Repository root |
| Earlier K-5 prototype. Mocked data, no backend. TanStack Start. | `k5-tutor-demo/` |

## Read these first

| Doc | What it is |
| --- | --- |
| [PRODUCT_BRIEF.md](PRODUCT_BRIEF.md) | Who it is for, what it does, and which parts are still a proposal. |
| [DECISIONS.md](DECISIONS.md) | Decisions we have already made, with the date and the reason. |
| [TASKS.md](TASKS.md) | Now / Next / Later, with an owner. |
| [TEAM_ONBOARDING.md](TEAM_ONBOARDING.md) | How to join the repo, connect an assistant, and use the Lovable lane. |
| [../CONTRIBUTING.md](../CONTRIBUTING.md) | Branch, pull request, and assistant rules. |
| [../AGENTS.md](../AGENTS.md) | The same rules, loaded automatically by assistants. |

## How a change moves

1. Read the docs above.
2. Branch from an up-to-date `main`. Name it `yourname/short-topic`.
3. Keep the pull request small. If a decision changed, or a task moved, update `DECISIONS.md` and `TASKS.md` in that same pull request.
4. Open the pull request against `main`. The template asks which assistant did the work.
5. Jamie reviews. Someone with write access merges after approval.

Do not push commits straight to `main`.
