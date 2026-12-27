# BAKAS Skill Registry

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

**All 29 skills that the master prompt requires (§11) are written, and a new thread sees all of them. Fifteen are proven in use, and the other 14 stay `DEFINED`.** On 27 Dec 2026, in Stage 3:

- A [new thread](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c) listed all 29. It then chose `bakas-project-management` without being told its name and used it to check Stage 3.
- The `bakas-design-review` agent used `bakas-game-design-review`, which its brief named, and `bakas-gameplay-design`, which only its definition names, in a [design review](https://ampcode.com/threads/T-01a2b5c5-729c-7256-a4ab-2cc514e95189).
- The `bakas-visual-review` agent used `bakas-visual-consistency-review`, which its brief named, in an [image review](https://ampcode.com/threads/T-01a2b5d5-c300-768d-8fa6-67fa2b6e9ca5).
- The `bakas-code-reviewer` agent used `bakas-code-review`, which its brief named, in a [code review](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79).

The first thread is the evidence that a new thread lists these skills.

Ten more were proven the same day in Stage 4 planning. Each thread loaded the skill with the `skill` tool, and its draft shows the skill's own method:

| Skill | What the draft shows |
|---|---|
| `bakas-folklore-research` | Traits listed by place, source and date, conflicting versions side by side, and BAKAS inventions kept apart |
| `bakas-research-methodology` | A short answer, a confidence level for each lean, numbered and rated sources, and conflicts between sources |
| `bakas-level-design` | A level table with a story job, discovery, object count, difficulty and minutes for each level, with totals and an explained curve |
| `bakas-art-direction` | Two directions compared on the same subjects, with production risks and unknown costs stated |
| `bakas-ui-ux-design` | Flows from first launch to resume, layouts for the smallest and largest screens, and states with feedback |
| `bakas-game-testing` | Expected results written before any test, awkward and recovery cases, and human tests kept apart from agent checks |
| `bakas-accessibility` | Requirements that each have a way to check them, and known limits written for players |
| `bakas-technical-architecture` | Three engines compared on the same needs, memory sums with labelled inputs, a worked example level, and tests that only a prototype can answer |
| `bakas-audio-design` | Near and far sounds for each place and hour, one family of interaction sounds with priorities, a source and rights table, and a statement that nothing was heard |
| `bakas-cutscene-design` | Seven formats compared on the same job and criteria, new pictures counted against a limit, and reuse planned before new art |

Nine of the ten drafts are now on `main` after independent review, and their recommendations are still `PROPOSED`. The exception is the comparison of two art directions, which waits for Joff's answer on the license ([Q-027](open-questions.md#q-027-which-license-should-cover-the-story-art-and-design-work)). For every row, the evidence shows that the skill was used, not that the draft is right.

Some agents also loaded skills that stay `DEFINED`, because the result does not show the skill's own method. No image was made with `bakas-asset-generation`, no scene brief or validation report came from `bakas-hidden-object-design`, and `bakas-character-continuity` had no character to compare.

Load the one that matches your task with the `skill` tool. If Amp does not list it, read `.agents/skills/<name>/SKILL.md` and tell the Project Manager.

## Status words

- `PLANNED`: named in the master prompt; no file exists.
- `DEFINED`: `SKILL.md` is on `main`, but no new thread has used it yet. Being listed or loaded is not enough.
- `VALIDATED`: a newly started thread loaded the skill and used it on a task, and the result shows the skill's own method. Link the evidence.
- `RETIRED`: no longer used; keep the row.

The Steward tightened the `VALIDATED` rule on 27 Dec 2026, because an agent can load a skill that its task does not need. It no longer requires the same thread to have listed the skill.

## Skills

The Steward owns `.agents/skills/` and wrote the first version of every skill. From now on, the main role drafts changes to its skill, someone else reviews them, and the Steward saves them. Other agents may load a skill too; each [agent definition](../../.amp/plugins/bakas-agents/index.ts) lists the skills it needs.

| Skill | Main role | Status |
|---|---|---|
| [`bakas-project-management`](../../.agents/skills/bakas-project-management/SKILL.md) | Project Manager | `VALIDATED` ([evidence](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c)) |
| [`bakas-game-planning`](../../.agents/skills/bakas-game-planning/SKILL.md) | Game Planning Lead | `DEFINED` |
| [`bakas-canon-management`](../../.agents/skills/bakas-canon-management/SKILL.md) | Canon and Documentation Steward | `DEFINED` |
| [`bakas-documentation`](../../.agents/skills/bakas-documentation/SKILL.md) | Canon and Documentation Steward | `DEFINED` |
| [`bakas-research-methodology`](../../.agents/skills/bakas-research-methodology/SKILL.md) | Research Lead | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5ee-6527-70aa-8611-924045586996)) |
| [`bakas-folklore-research`](../../.agents/skills/bakas-folklore-research/SKILL.md) | Folklore Researcher | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5ee-744c-7691-952a-25dbfe366176)) |
| [`bakas-cultural-authenticity`](../../.agents/skills/bakas-cultural-authenticity/SKILL.md) | Cultural Authenticity Reviewer | `DEFINED` |
| [`bakas-story-orchestration`](../../.agents/skills/bakas-story-orchestration/SKILL.md) | Story Orchestrator | `DEFINED` |
| [`bakas-narrative-continuity`](../../.agents/skills/bakas-narrative-continuity/SKILL.md) | Story Orchestrator | `DEFINED` |
| [`bakas-cutscene-design`](../../.agents/skills/bakas-cutscene-design/SKILL.md) | Cutscene Director | `VALIDATED` ([evidence](https://ampcode.com/threads/T-6e7db122-aa1b-4b0e-9e60-47bb76ece7af)) |
| [`bakas-gameplay-design`](../../.agents/skills/bakas-gameplay-design/SKILL.md) | Gameplay Designer | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5c5-729c-7256-a4ab-2cc514e95189)) |
| [`bakas-level-design`](../../.agents/skills/bakas-level-design/SKILL.md) | Gameplay Designer | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5ee-8271-77f2-a93b-496abfdf4bc1)) |
| [`bakas-hidden-object-design`](../../.agents/skills/bakas-hidden-object-design/SKILL.md) | Hidden-Object Scene Designer | `DEFINED` |
| [`bakas-game-design-review`](../../.agents/skills/bakas-game-design-review/SKILL.md) | Game Design Expert | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5c5-729c-7256-a4ab-2cc514e95189)) |
| [`bakas-mystery-and-puzzle-review`](../../.agents/skills/bakas-mystery-and-puzzle-review/SKILL.md) | Mystery and Puzzle Expert | `DEFINED` |
| [`bakas-creative-quality-review`](../../.agents/skills/bakas-creative-quality-review/SKILL.md) | Creative Quality Director | `DEFINED` |
| [`bakas-art-direction`](../../.agents/skills/bakas-art-direction/SKILL.md) | Art Director | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5ee-b1d3-7780-9873-c7639c01e09b)) |
| [`bakas-asset-generation`](../../.agents/skills/bakas-asset-generation/SKILL.md) | Asset Creator | `DEFINED` |
| [`bakas-character-design`](../../.agents/skills/bakas-character-design/SKILL.md) | Character Design Specialist | `DEFINED` |
| [`bakas-character-continuity`](../../.agents/skills/bakas-character-continuity/SKILL.md) | Character Continuity Specialist | `DEFINED` |
| [`bakas-environment-design`](../../.agents/skills/bakas-environment-design/SKILL.md) | Environment Design Specialist | `DEFINED` |
| [`bakas-visual-consistency-review`](../../.agents/skills/bakas-visual-consistency-review/SKILL.md) | Visual Consistency Reviewer | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5d5-c300-768d-8fa6-67fa2b6e9ca5)) |
| [`bakas-ui-ux-design`](../../.agents/skills/bakas-ui-ux-design/SKILL.md) | UI/UX Designer | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5ee-8f05-724f-b2f7-c6fa87f410d5)) |
| [`bakas-audio-design`](../../.agents/skills/bakas-audio-design/SKILL.md) | Audio and Sound Designer | `VALIDATED` ([evidence](https://ampcode.com/threads/T-c21905c4-56da-4a5f-8b70-bff147036008)) |
| [`bakas-technical-architecture`](../../.agents/skills/bakas-technical-architecture/SKILL.md) | Technical Architect | `VALIDATED` ([evidence](https://ampcode.com/threads/T-46f8c225-58b7-45bb-baf8-6d90bb6437ff)) |
| [`bakas-engineering`](../../.agents/skills/bakas-engineering/SKILL.md) | Software Engineer | `DEFINED` |
| [`bakas-code-review`](../../.agents/skills/bakas-code-review/SKILL.md) | Code Reviewer | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79)) |
| [`bakas-game-testing`](../../.agents/skills/bakas-game-testing/SKILL.md) | QA and Playtesting | `VALIDATED` ([evidence](https://ampcode.com/threads/T-a3cf1051-68f5-44ca-acef-2ef1ec75e16a)) |
| [`bakas-accessibility`](../../.agents/skills/bakas-accessibility/SKILL.md) | Accessibility Specialist | `VALIDATED` ([evidence](https://ampcode.com/threads/T-01a2b5ee-9b13-73a7-8e7a-354ddb11eaa2)) |

Four agents have no skill of their own and use existing ones:

- Historical Accuracy Reviewer: `bakas-research-methodology`, `bakas-cultural-authenticity`
- Cinematic Direction Specialist: `bakas-cutscene-design`, `bakas-art-direction`, `bakas-visual-consistency-review`
- Game UX Expert: `bakas-game-design-review`, `bakas-ui-ux-design`, `bakas-accessibility`
- Performance Optimization Specialist: `bakas-engineering`, `bakas-technical-architecture`

Add a skill for one of them only if a real task shows a gap.

## Rules for skills

- Save each skill as `.agents/skills/<name>/SKILL.md`, with `name` and `description` in its front matter. Amp's [skill documentation](https://ampcode.com/docs/customize/skills) describes this location.
- Cover the ten parts listed in §11 of the master prompt, under the same ten headings as the existing skills.
- In the description, say what the skill does, when to use it and which similar skill to use instead.
- Link to the documents that hold project facts. Do not copy decisions, model assignments or canon into a skill, because the copies go stale.
- Update the status here in the same change that adds, validates or retires a skill.
