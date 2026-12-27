# BAKAS Agent Registry

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026, 03:30 UTC.

**Three role threads and the older Assets Generator thread exist. No reusable agent has been defined or tested.** Everything marked `PLANNED` is a name from the master prompt, so do not try to call it.

A thread holds ongoing work and accountability. A reusable agent carries out one specialized assignment. A skill is a reusable workflow, listed in the [Skill Registry](skill-registry.md).

## Status words

- `PLANNED`: named in the master prompt; nothing exists yet.
- `ACTIVE`: a thread exists, and its model and effort were read from Amp.
- `DEFINED`: a reusable agent's definition is on `main` but has not been proven in a new thread.
- `VALIDATED`: a newly started thread found the agent and completed a task with it. Link the evidence.
- `RETIRED`: no longer used; keep the row.

## Role threads

The full responsibilities are in §9 of the [master prompt](master-prompt.md). "Opus" is Claude Opus 5.6 (`anthropic/claude-opus-5-6`), and "Astra" is GPT-6.3 Astra (`openai/gpt-6.3-astra`). Joff made every assignment in this table (D-014).

| Role | Assigned | Status | Owns |
|---|---|---|---|
| [Project Manager](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c) | Opus, Medium | `ACTIVE`, runs as assigned | `docs/management/roadmap.md`; Stage 2 pushes to `main` |
| [Game Planning Lead](https://ampcode.com/threads/T-cf854e0c-cf96-48b3-9a30-3bed6504ff90) | Opus, High | `ACTIVE`, runs as assigned | `docs/planning/`, `docs/design/` |
| [Canon and Documentation Steward](https://ampcode.com/threads/T-01a2b588-e6f7-7414-a54b-79f5df428644) | Opus, High | `ACTIVE`, runs as assigned | `AGENTS.md`, `docs/management/` except the roadmap |
| Story Orchestrator | Opus, High | `PLANNED` | Story Bible, cutscene scripts |
| Research Lead | Opus, High | `PLANNED` | Research knowledge base |
| Folklore Researcher | Opus, Medium | `PLANNED` | Folklore references |
| Gameplay Designer | Opus, High | `PLANNED` | Gameplay rules and scene requirements |
| Game Design Expert | Opus, High | `PLANNED` | Independent design reviews |
| Creative Quality Director | Opus, High | `PLANNED` | Creative quality gate; can reject work |
| Technical Architect | Opus, High | `PLANNED` | Architecture options and technical standards |
| Software Engineer | Opus, High | `PLANNED` | Approved prototypes and systems only |
| Art Director and Asset Creator | Astra, Medium | `PLANNED` | Art Bible, Asset Registry |
| UI/UX Designer | Astra, Medium | `PLANNED` | UI Design System |
| Audio and Sound Designer | Astra, Medium | `PLANNED` | Audio Bible |
| QA and Playtesting | Opus, Medium | `PLANNED` | Test plans and acceptance criteria |

[Assets Generator](https://ampcode.com/threads/T-01a29cad-af64-748e-9d22-fb9e0b27360b) is `ACTIVE` outside this list. Joff named it on 22 Dec 2026 (D-023), and it runs on Astra at Medium. It owns no files. Whether it becomes the Art Director and Asset Creator is [Q-002](open-questions.md#for-joff-before-specific-work-starts).

A thread works only when someone messages it. The Project Manager must message the Steward when an approved decision needs recording.

## Reusable agents

The master prompt names 30 reusable agents (§10.1), and **all 30 are `PLANNED`**. Sixteen of them cover the 15 role threads above and take the same model and effort. The extra name is there because the prompt lists Art Director and Asset Creator as two agents that share one thread.

These six have an assignment in the master prompt and no thread of their own:

| Agent | Assigned | Source |
|---|---|---|
| Mystery and Puzzle Expert | Opus, High | §18.1 |
| Code Reviewer | Opus, High | §10.2, code review |
| Character Design Specialist | Astra, Medium | §10.2, character design |
| Environment Design Specialist | Astra, Medium | §10.2, environment design |
| Cinematic Direction Specialist | Astra, Medium | §10.2, cinematic concepts |
| Visual Consistency Reviewer | Astra, High | §10.2, if it can inspect images; untested ([Q-022](open-questions.md#for-the-team-before-or-during-stage-3)) |

These eight have no clear assignment. The suggestions are the Steward's and are `PROPOSED` ([Q-021](open-questions.md#for-the-team-before-or-during-stage-3)):

| Agent | Suggested | Why |
|---|---|---|
| Historical Accuracy Reviewer | Opus, High | Matches "thorough research" |
| Cultural Authenticity Reviewer | Opus, High | Matches "thorough research"; it guards two of the eight pillars |
| Cutscene Director | Opus, High | Matches "story orchestration"; the Cinematic Direction Specialist covers visuals |
| Character Continuity Specialist | Astra, High | Compares images, like the Visual Consistency Reviewer |
| Hidden-Object Scene Designer | Astra, Medium | Closest to "environment design" |
| Game UX Expert | Opus, High | Reviews the Astra designer's work on a different model |
| Performance Optimization Specialist | Opus, High | Matches "complex engineering" |
| Accessibility Specialist | Opus, High | Reviews both design and engineering |

## Rules for definitions

Stage 3 writes the definitions. Amp's [plugin documentation](https://ampcode.com/docs/plugin-api) describes custom agents written in TypeScript with a model, effort, instructions and tool list, and project plugins live in `.amp/plugins/`. BAKAS has not tested this.

- Each definition contains the 15 fields in §10.3. Approval and escalation rules are written instructions that Amp does not enforce, so limit the agent's tools where a rule must hold.
- The Steward's thread runs at High (§9.3). Routine documentation tasks it delegates use Opus at Medium (§10.2).
- Before proposing a new agent, name the need and show that no existing agent can meet it (§10.4). The Project Manager proposes it, and the Steward registers it.
- Update the status here in the same change that adds, validates or retires an agent.
