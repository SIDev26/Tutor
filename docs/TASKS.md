# Tasks

A short board. Move a row when the work moves. Put the owner in the last column. Jamie ([@SIDev26](https://github.com/SIDev26)) owns decisions and review. “Open” means a teammate can take it.

Update this file in the same pull request that starts or finishes the work.

## Now

| Task | Notes | Owner |
| --- | --- | --- |
| Review the Saige product pull request. | The Next.js app is Saige: Florida B.E.S.T. grades 2–5, placement-check hero, no-login demo under the hero, on-track parent view, collapsed public benchmarks. Auth and Neon stay. The earlier `k5-tutor-demo/` folder and its deployment are removed. | Jamie |
| Review the team-hub pull request and start using it as the source of truth. | Docs, contributing rules, assistant entry points, pull request template, code owners. | Jamie |
| Turn on branch protection for `main`: pull request required, one approval. | Manual path, if the API cannot do it: Settings → Rules. See the hub pull request for the exact API result. | Jamie |

## Next

| Task | Notes | Owner |
| --- | --- | --- |
| Align any future checkout with the decided plan. | Free placement check and gap report. Saige plan $399/year or $39/month per child. Each additional child $199/year or $19/month. Schools and home-education groups: contact us. Buttons go to registration. Nothing charges a card yet. | Jamie |
| Replace `prisma db push` with a reviewed migration history. | Before any real family data. Saige README. | Open |
| Teacher pass on every child-facing explanation. | Saige README. Required before a real pilot. | Open |
| K–1 practice, after the grades 2–5 map. | Grades 2–5 Florida B.E.S.T. benchmarks are seeded. K–1 practice is later. P0 only runs the K–1 gap probe inside placement. | Open |
| Email verification, password reset, and a deletion audit. | Saige README. Deletion today removes the rows and does not write a log. | Open |
| Install the Claude GitHub App and the ChatGPT Codex Connector on this repo, limited to the people who will use them. | Needs a repo admin. Steps in [TEAM_ONBOARDING.md](TEAM_ONBOARDING.md). Do this in its own pull request if it adds workflow files. No API keys in git. | Jamie |

## Later

| Task | Notes | Owner |
| --- | --- | --- |
| Bilingual English and Spanish. | **Inferred.** No language toggle or Spanish copy in either app. | Open |
| Florida ESA packaging and microschool seats. | **Inferred.** The demo portfolio mentions Florida home education evaluation s. 1002.41 only. | Jamie |
| A fuller diagnostic: two items on borderline skills, stop when the frontier is stable. | Saige README. | Open |
| Parent-configurable review load, and a way to send a stalled skill back to its prerequisite from the alert. | Saige README. | Open |
| Optional read-aloud that speaks the same pre-written strings. | Saige README. The demo already has a narration voice picker on mocked audio. | Open |
| Calibrate item difficulty on real attempts. | The Elo nudge in Saige does not drive mastery. | Open |
| Production headers, backup, and a screen-reader pass on the child player. | Saige README. | Open |
