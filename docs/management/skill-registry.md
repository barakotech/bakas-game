# BAKAS Skill Registry

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

**All 29 skills that the master prompt requires (§11) are written, and none is proven in a new thread yet.** Load the one that matches your task with the `skill` tool. If Amp does not list it, read `.agents/skills/<name>/SKILL.md` and tell the Project Manager.

## Status words

- `PLANNED`: named in the master prompt; no file exists.
- `DEFINED`: `SKILL.md` is on `main` but has not been proven in a new thread.
- `VALIDATED`: a newly started thread listed the skill, loaded it and used it on a task. Link the evidence.
- `RETIRED`: no longer used; keep the row.

## Skills

The Steward owns `.agents/skills/` and wrote the first version of every skill. From now on, the main role drafts changes to its skill, someone else reviews them, and the Steward saves them. Other agents may load a skill too; each [agent definition](../../.amp/plugins/bakas-agents/index.ts) lists the skills it needs.

| Skill | Main role | Status |
|---|---|---|
| [`bakas-project-management`](../../.agents/skills/bakas-project-management/SKILL.md) | Project Manager | `DEFINED` |
| [`bakas-game-planning`](../../.agents/skills/bakas-game-planning/SKILL.md) | Game Planning Lead | `DEFINED` |
| [`bakas-canon-management`](../../.agents/skills/bakas-canon-management/SKILL.md) | Canon and Documentation Steward | `DEFINED` |
| [`bakas-documentation`](../../.agents/skills/bakas-documentation/SKILL.md) | Canon and Documentation Steward | `DEFINED` |
| [`bakas-research-methodology`](../../.agents/skills/bakas-research-methodology/SKILL.md) | Research Lead | `DEFINED` |
| [`bakas-folklore-research`](../../.agents/skills/bakas-folklore-research/SKILL.md) | Folklore Researcher | `DEFINED` |
| [`bakas-cultural-authenticity`](../../.agents/skills/bakas-cultural-authenticity/SKILL.md) | Cultural Authenticity Reviewer | `DEFINED` |
| [`bakas-story-orchestration`](../../.agents/skills/bakas-story-orchestration/SKILL.md) | Story Orchestrator | `DEFINED` |
| [`bakas-narrative-continuity`](../../.agents/skills/bakas-narrative-continuity/SKILL.md) | Story Orchestrator | `DEFINED` |
| [`bakas-cutscene-design`](../../.agents/skills/bakas-cutscene-design/SKILL.md) | Cutscene Director | `DEFINED` |
| [`bakas-gameplay-design`](../../.agents/skills/bakas-gameplay-design/SKILL.md) | Gameplay Designer | `DEFINED` |
| [`bakas-level-design`](../../.agents/skills/bakas-level-design/SKILL.md) | Gameplay Designer | `DEFINED` |
| [`bakas-hidden-object-design`](../../.agents/skills/bakas-hidden-object-design/SKILL.md) | Hidden-Object Scene Designer | `DEFINED` |
| [`bakas-game-design-review`](../../.agents/skills/bakas-game-design-review/SKILL.md) | Game Design Expert | `DEFINED` |
| [`bakas-mystery-and-puzzle-review`](../../.agents/skills/bakas-mystery-and-puzzle-review/SKILL.md) | Mystery and Puzzle Expert | `DEFINED` |
| [`bakas-creative-quality-review`](../../.agents/skills/bakas-creative-quality-review/SKILL.md) | Creative Quality Director | `DEFINED` |
| [`bakas-art-direction`](../../.agents/skills/bakas-art-direction/SKILL.md) | Art Director | `DEFINED` |
| [`bakas-asset-generation`](../../.agents/skills/bakas-asset-generation/SKILL.md) | Asset Creator | `DEFINED` |
| [`bakas-character-design`](../../.agents/skills/bakas-character-design/SKILL.md) | Character Design Specialist | `DEFINED` |
| [`bakas-character-continuity`](../../.agents/skills/bakas-character-continuity/SKILL.md) | Character Continuity Specialist | `DEFINED` |
| [`bakas-environment-design`](../../.agents/skills/bakas-environment-design/SKILL.md) | Environment Design Specialist | `DEFINED` |
| [`bakas-visual-consistency-review`](../../.agents/skills/bakas-visual-consistency-review/SKILL.md) | Visual Consistency Reviewer | `DEFINED` |
| [`bakas-ui-ux-design`](../../.agents/skills/bakas-ui-ux-design/SKILL.md) | UI/UX Designer | `DEFINED` |
| [`bakas-audio-design`](../../.agents/skills/bakas-audio-design/SKILL.md) | Audio and Sound Designer | `DEFINED` |
| [`bakas-technical-architecture`](../../.agents/skills/bakas-technical-architecture/SKILL.md) | Technical Architect | `DEFINED` |
| [`bakas-engineering`](../../.agents/skills/bakas-engineering/SKILL.md) | Software Engineer | `DEFINED` |
| [`bakas-code-review`](../../.agents/skills/bakas-code-review/SKILL.md) | Code Reviewer | `DEFINED` |
| [`bakas-game-testing`](../../.agents/skills/bakas-game-testing/SKILL.md) | QA and Playtesting | `DEFINED` |
| [`bakas-accessibility`](../../.agents/skills/bakas-accessibility/SKILL.md) | Accessibility Specialist | `DEFINED` |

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
