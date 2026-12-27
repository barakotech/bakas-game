# BAKAS Agent Registry

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

**All 30 agents are written, and none is proven in a new thread yet.** Three role threads and the older Assets Generator thread are active. A role marked `PLANNED` has no thread.

A thread holds ongoing work and accountability. A reusable agent carries out one specialized assignment. A skill is a reusable workflow, listed in the [Skill Registry](skill-registry.md).

## Status words

- `PLANNED`: named in the master prompt; no thread exists yet. Its agent definition may already exist.
- `ACTIVE`: a thread exists, and its model and effort were read from Amp.
- `DEFINED`: a reusable agent's definition is on `main` but has not been proven in a new thread.
- `VALIDATED`: a newly started thread found the agent and completed a task with it. Link the evidence.
- `RETIRED`: no longer used; keep the row.

## Role threads

The full responsibilities are in §9 of the [master prompt](master-prompt.md). "Opus" is Claude Opus 5.6 (`anthropic/claude-opus-5-6`), and "Astra" is GPT-6.3 Astra (`openai/gpt-6.3-astra`). Joff made every assignment in this table (D-014).

| Role | Assigned | Thread | Owns |
|---|---|---|---|
| [Project Manager](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c) | Opus, Medium | `ACTIVE`, runs as assigned | `docs/management/roadmap.md`, `docs/management/delegation.md`, `.amp/plugins/bakas-agents/`; Stage 2 and Stage 3 pushes to `main` |
| [Game Planning Lead](https://ampcode.com/threads/T-cf854e0c-cf96-48b3-9a30-3bed6504ff90) | Opus, High | `ACTIVE`, runs as assigned | `docs/planning/`; `docs/design/` except `gameplay/` and `scenes/` |
| [Canon and Documentation Steward](https://ampcode.com/threads/T-01a2b588-e6f7-7414-a54b-79f5df428644) | Opus, High | `ACTIVE`, runs as assigned | `AGENTS.md`, `.agents/skills/`, the rest of `docs/management/` |
| Story Orchestrator | Opus, High | `PLANNED` | `docs/narrative/` except `cutscenes/`; writes the cutscene scripts, which the Cutscene Director saves |
| Research Lead | Opus, High | `PLANNED` | `docs/research/` except `folklore/` |
| Folklore Researcher | Opus, Medium | `PLANNED` | `docs/research/folklore/` |
| Gameplay Designer | Opus, High | `PLANNED` | `docs/design/gameplay/` |
| Game Design Expert | Opus, High | `PLANNED` | No files; returns independent design reviews |
| Creative Quality Director | Opus, High | `PLANNED` | No files; returns quality gate reviews and can reject work |
| Technical Architect | Opus, High | `PLANNED` | `docs/architecture/` except `feasibility/` and `performance.md` |
| Software Engineer | Opus, High | `PLANNED` | `docs/architecture/feasibility/`; all code and tests, inside an approved scope |
| Art Director and Asset Creator | Astra, Medium | `PLANNED` | Art Director: `docs/art/` except `characters/`, `environments/` and `asset-registry.md`. Asset Creator: `docs/art/asset-registry.md`; `assets/` inside an approved scope |
| UI/UX Designer | Astra, Medium | `PLANNED` | `docs/ui/` |
| Audio and Sound Designer | Astra, Medium | `PLANNED` | `docs/audio/` |
| QA and Playtesting | Opus, Medium | `PLANNED` | `docs/playtesting/`; edits only the test files the Software Engineer hands over |

Six agents without a thread of their own also own files:

- Hidden-Object Scene Designer: `docs/design/scenes/`
- Cutscene Director: `docs/narrative/cutscenes/` except `shots/`, which belongs to the Cinematic Direction Specialist
- Character Design Specialist: `docs/art/characters/`, including creatures. Environment Design Specialist: `docs/art/environments/`
- Performance Optimization Specialist: `docs/architecture/performance.md`; edits only the code the Software Engineer hands over

The folders for later work are the Project Manager's working arrangement, not an approved structure ([Q-024](open-questions.md#for-the-team-before-or-during-stage-3)). Create a folder only with its first real file.

[Assets Generator](https://ampcode.com/threads/T-01a29cad-af64-748e-9d22-fb9e0b27360b) is `ACTIVE` outside this list. Joff named it on 22 Dec 2026 (D-023), and it runs on Astra at Medium. It owns no files. Whether it becomes the Art Director and Asset Creator is [Q-002](open-questions.md#for-joff-before-specific-work-starts).

A thread works only when someone messages it. The Project Manager must message the Steward when an approved decision needs recording.

## Reusable agents

All 30 agents from §10.1 are `DEFINED`. Their definitions are in [`.amp/plugins/bakas-agents/`](../../.amp/plugins/bakas-agents/index.ts), which holds each agent's full responsibilities, limits, skills and tools. The plugin loads in the Project Manager's Orb, but **no new thread has found or used an agent yet** ([Q-023](open-questions.md#for-the-team-before-or-during-stage-3)). The four existing threads do not run these definitions and keep all their tools, so the limits apply to them as instructions.

"§" sources are Joff's assignments from the master prompt. The Project Manager made the other eight on 27 Dec 2026, checked against §10.2. **Those eight are not Joff's own assignments, and he can change them.**

| Agent | ID | Assigned | Source |
|---|---|---|---|
| **Management** | | | |
| Project Manager | `bakas-project-manager` | Opus, Medium | §9 |
| Game Planning Lead | `bakas-planning-lead` | Opus, High | §9 |
| Canon and Documentation Steward | `bakas-canon-steward` | Opus, High | §9 |
| **Research** | | | |
| Research Lead | `bakas-research-lead` | Opus, High | §9 |
| Folklore Researcher | `bakas-folklore` | Opus, Medium | §9 |
| Historical Accuracy Reviewer | `bakas-history-review` | Opus, High | Project Manager: thorough research |
| Cultural Authenticity Reviewer | `bakas-culture-review` | Opus, High | Project Manager: thorough research |
| **Creative** | | | |
| Creative Quality Director | `bakas-quality-director` | Opus, High | §9 |
| Story Orchestrator | `bakas-story` | Opus, High | §9 |
| Gameplay Designer | `bakas-gameplay` | Opus, High | §9 |
| Game Design Expert | `bakas-design-review` | Opus, High | §9 |
| Mystery and Puzzle Expert | `bakas-mystery-review` | Opus, High | §18.1 |
| Cutscene Director | `bakas-cutscene-director` | Opus, High | Project Manager: story orchestration and creative planning |
| **Visual and audio** | | | |
| Art Director | `bakas-art-director` | Astra, Medium | §9 |
| Asset Creator | `bakas-asset-creator` | Astra, Medium | §9 |
| Character Design Specialist | `bakas-char-designer` | Astra, Medium | §10.2 |
| Character Continuity Specialist | `bakas-character-review` | Astra, High | Project Manager: exception 1 |
| Environment Design Specialist | `bakas-env-designer` | Astra, Medium | §10.2 |
| Hidden-Object Scene Designer | `bakas-scene-designer` | Astra, Medium | Project Manager: environment design |
| Visual Consistency Reviewer | `bakas-visual-review` | Astra, High | §10.2, if it can inspect images; see below |
| Cinematic Direction Specialist | `bakas-cinematic` | Astra, Medium | §10.2 |
| UI/UX Designer | `bakas-ui-ux` | Astra, Medium | §9 |
| Game UX Expert | `bakas-game-ux` | Opus, High | Project Manager: independent game design reviews; it does not design the interface |
| Audio and Sound Designer | `bakas-audio` | Astra, Medium | §9 |
| **Engineering** | | | |
| Technical Architect | `bakas-architect` | Opus, High | §9 |
| Software Engineer | `bakas-engineer` | Opus, High | §9 |
| Code Reviewer | `bakas-code-reviewer` | Opus, High | §10.2 |
| Performance Optimization Specialist | `bakas-performance` | Opus, High | Project Manager: complex engineering |
| Accessibility Specialist | `bakas-access-review` | Opus, High | Project Manager: exception 2 |
| QA and Playtesting Specialist | `bakas-qa` | Opus, Medium | §9 |

- **Exception 1, Character Continuity Specialist:** §10.2 gives Astra at High only to Visual Consistency Review. This role does the same work on characters: it compares images and does not draw them.
- **Exception 2, Accessibility Specialist:** no §10.2 category fits. It reviews design and engineering, so the closest are independent game design reviews and code review.
- **Visual Consistency Reviewer:** a small image inspection test passed. Matching across angles and lighting is untested ([Q-022](open-questions.md#for-the-team-before-or-during-stage-3)).

Neither exception replaces a model Joff named.

## Rules for definitions

- Each definition contains the 15 fields in §10.3. Amp enforces the model, effort and removed tools. It does not enforce the written limits, so check results against them.
- The Steward's thread runs at High (§9.3). Routine documentation tasks it delegates use Opus at Medium (§10.2).
- Before proposing a new agent, name the need and show that no existing agent can meet it (§10.4). The Project Manager proposes it, and the Steward registers it.
- An agent ID must not match a skill name.
- Update the status here in the same change that adds, validates or retires an agent.
