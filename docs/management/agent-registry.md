# BAKAS Agent Registry

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

**All 30 agents are written, and three have run: `bakas-design-review` and `bakas-code-reviewer` on Opus, and `bakas-visual-review` on Astra.** The other 27 have not been started, and Amp's model list shows none of the 30. Three role threads and the older Assets Generator thread are active. A role marked `PLANNED` has no thread.

A thread holds ongoing work and accountability. A reusable agent carries out one specialized assignment. A skill is a reusable workflow, listed in the [Skill Registry](skill-registry.md).

## Status words

- `PLANNED`: named in the master prompt; no thread exists yet. Its agent definition may already exist.
- `ACTIVE`: a thread exists, and its model and effort were read from Amp.
- `DEFINED`: a reusable agent's definition is on `main`, but no new thread has run on it yet.
- `VALIDATED`: a newly started thread ran on the agent and completed a task, and Amp recorded the assigned model and effort. Link the evidence.
- `RETIRED`: no longer used; keep the row.

The Steward changed the `VALIDATED` rule on 27 Dec 2026. It used to say that the thread "found the agent". Amp's model list does not show the agents, so the Project Manager starts them by ID with a plugin tool. The new thread runs on the agent from the start and does not have to find it. `VALIDATED` does not mean that every limit in the definition has been tested.

## Role threads

The full responsibilities are in §9 of the [master prompt](master-prompt.md). "Opus" is Claude Opus 5.6 (`anthropic/claude-opus-5-6`), and "Astra" is GPT-6.3 Astra (`openai/gpt-6.3-astra`). Joff made every assignment in this table (D-014).

| Role | Assigned | Thread | Owns |
|---|---|---|---|
| [Project Manager](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c) | Opus, Medium | `ACTIVE`, runs as assigned | `docs/management/roadmap.md`, `docs/management/delegation.md`, `.amp/plugins/bakas-agents/`; all pushes to `main` through Stage 5 |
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

Of the 30 agents from §10.1, **`bakas-design-review`, `bakas-visual-review` and `bakas-code-reviewer` are `VALIDATED`, and the other 27 are `DEFINED`**. Their definitions are in [`.amp/plugins/bakas-agents/`](../../.amp/plugins/bakas-agents/index.ts), which holds each agent's full responsibilities, limits, skills and tools. Amp's model list does not show them, so the Project Manager starts an approved one with the plugin's `start_bakas_agent` tool; see the [Delegation Guide](delegation.md).

A new thread can find the agents. On 27 Dec 2026, [one](https://ampcode.com/threads/T-891c4f06-ff4c-4b7c-a070-1a97b5b9238d) was asked which project agents it could start, without being given an ID, a tool name or a place to look. It found all 30 IDs in the plugin files and in the live tool. The launcher has changed since then, and this check has not been repeated.

| Agent | Task completed on 27 Dec 2026 | Model and effort Amp recorded |
|---|---|---|
| `bakas-design-review` | [Review of the proposed hint rule](https://ampcode.com/threads/T-01a2b5c5-729c-7256-a4ab-2cc514e95189) | Opus, High, as assigned |
| `bakas-visual-review` | [Review of one existing, unapproved image](https://ampcode.com/threads/T-01a2b5d5-c300-768d-8fa6-67fa2b6e9ca5) | Astra, High, as assigned |
| `bakas-code-reviewer` | [Review of the agent launcher's code](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79) | Opus, High, as assigned |

What the runs show about the limits:

- **Direct tools:** all three agents listed the same 27 tools, without `painter`, `create_thread`, `manage_amp`, `create_file`, `edit_file` or `Task`. The Steward's thread runs Opus without a definition and lists those 27 and these six. All of these lists are the threads' own reports.
- **`apply_patch`:** it was missing from all three agents, but no comparison shows that either model would otherwise have it. That removal is unproven.
- **Other routes:** the shell, `code_exec` and schedules can reach some forbidden actions. Only the written instructions stop an agent from using them.

**Only the Project Manager's thread may use `start_bakas_agent`.** Two separate barriers keep BAKAS agents from it, and `bakas-code-reviewer` [checked both](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79) on 27 Dec 2026:

- **The tool is absent.** Every definition removes it. It was not in the list of direct tools the agent reported, while the Project Manager's thread, on Opus without a definition, called it directly. That comparison supports the removal but does not prove it, because a `Task` subagent without a definition did not have the tool either. The agent also could not find the tool with `tool_search` or import it in `code_exec`, but that says nothing about removal: the launcher is now a direct tool, so no thread can import it. In the version before, `bakas-visual-review` could still [find and import it](https://ampcode.com/threads/T-01a2b5d5-c300-768d-8fa6-67fa2b6e9ca5), though it did not call it.
- **Permission is refused.** The launcher's code refuses every thread except the Project Manager's, including threads on a plain model. The agent called a temporary test tool that ran the same check but could not start a thread, and it was refused. The same tool returned "allowed" in the [Project Manager's thread](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c).

Some limits are only written rules. The launcher cannot check that a thread was approved. Who may approve one is in the [Delegation Guide](delegation.md) and [Q-026](open-questions.md#q-026-should-the-guide-recognize-joffs-direct-approval-of-an-agent-thread). Threads on a plain model keep `create_thread`. The Project Manager's own `Task` subagents share its thread ID and pass the check.

These points are untested:

- The launcher itself has refused calls only in a mock test.
- No plain-model thread or Astra agent has tried the current version.
- An Orb that still has the plugin from commit 3ef595e has the older check, which refused only BAKAS agents. Nobody has checked which Orbs do.

[Q-023](open-questions.md#for-the-team-before-or-during-stage-3) tracks what remains untested. The four existing threads do not run these definitions and keep all their tools, so the limits apply to them as instructions.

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

- Each definition contains the 15 fields in §10.3. In all three runs so far, Amp applied the model and effort, and tools the definition removes were missing from the agent's direct tools. Amp does not enforce the written limits, so check results against them.
- The Steward's thread runs at High (§9.3). Routine documentation tasks it delegates use Opus at Medium (§10.2).
- Before proposing a new agent, name the need and show that no existing agent can meet it (§10.4). The Project Manager proposes it, and the Steward registers it.
- An agent ID must not match a skill name.
- Update the status here in the same change that adds, validates or retires an agent.
