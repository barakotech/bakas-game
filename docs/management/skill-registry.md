# BAKAS Skill Registry

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

**No BAKAS skill exists yet.** The master prompt requires at least the 29 skills below (§11), and Stage 3 creates them. Until a skill is `VALIDATED`, work from `AGENTS.md` and the documents it links.

## Status words

- `PLANNED`: named in the master prompt; no file exists.
- `DEFINED`: `SKILL.md` is on `main` but has not been proven in a new thread.
- `VALIDATED`: a newly started thread listed the skill, loaded it and used it on a task. Link the evidence.
- `RETIRED`: no longer used; keep the row.

## Planned skills

The skill names come from the master prompt. The lead roles are the Steward's suggestions and are `PROPOSED`. The lead writes the skill, and someone else reviews it.

| Skill | Suggested lead | Status |
|---|---|---|
| `bakas-project-management` | Project Manager | `PLANNED` |
| `bakas-game-planning` | Game Planning Lead | `PLANNED` |
| `bakas-canon-management` | Canon and Documentation Steward | `PLANNED` |
| `bakas-documentation` | Canon and Documentation Steward | `PLANNED` |
| `bakas-research-methodology` | Research Lead | `PLANNED` |
| `bakas-folklore-research` | Folklore Researcher | `PLANNED` |
| `bakas-cultural-authenticity` | Cultural Authenticity Reviewer | `PLANNED` |
| `bakas-story-orchestration` | Story Orchestrator | `PLANNED` |
| `bakas-narrative-continuity` | Story Orchestrator | `PLANNED` |
| `bakas-cutscene-design` | Cutscene Director | `PLANNED` |
| `bakas-gameplay-design` | Gameplay Designer | `PLANNED` |
| `bakas-level-design` | Gameplay Designer | `PLANNED` |
| `bakas-hidden-object-design` | Hidden-Object Scene Designer | `PLANNED` |
| `bakas-game-design-review` | Game Design Expert | `PLANNED` |
| `bakas-mystery-and-puzzle-review` | Mystery and Puzzle Expert | `PLANNED` |
| `bakas-creative-quality-review` | Creative Quality Director | `PLANNED` |
| `bakas-art-direction` | Art Director | `PLANNED` |
| `bakas-asset-generation` | Asset Creator | `PLANNED` |
| `bakas-character-design` | Character Design Specialist | `PLANNED` |
| `bakas-character-continuity` | Character Continuity Specialist | `PLANNED` |
| `bakas-environment-design` | Environment Design Specialist | `PLANNED` |
| `bakas-visual-consistency-review` | Visual Consistency Reviewer | `PLANNED` |
| `bakas-ui-ux-design` | UI/UX Designer | `PLANNED` |
| `bakas-audio-design` | Audio and Sound Designer | `PLANNED` |
| `bakas-technical-architecture` | Technical Architect | `PLANNED` |
| `bakas-engineering` | Software Engineer | `PLANNED` |
| `bakas-code-review` | Code Reviewer | `PLANNED` |
| `bakas-game-testing` | QA and Playtesting | `PLANNED` |
| `bakas-accessibility` | Accessibility Specialist | `PLANNED` |

## Overlaps and gaps to settle in Stage 3

- **Two skills fall to the Steward.** The proposed split is that `bakas-canon-management` covers what is approved and how decisions change, while `bakas-documentation` covers how documents are written and kept current.
- **Four planned agents have no matching skill:** Historical Accuracy Reviewer, Cinematic Direction Specialist, Game UX Expert and Performance Optimization Specialist. The proposal is to assign them existing skills first, and to add a skill only if a real task shows a gap.

## Rules for skills

- Save each skill as `.agents/skills/<name>/SKILL.md`, with `name` and `description` in its front matter. Amp's [skill documentation](https://ampcode.com/docs/customize/skills) describes this location; BAKAS has not tested it.
- Cover the ten parts listed in §11 of the master prompt.
- Link to the documents that hold project facts. Do not copy decisions, model assignments or canon into a skill, because the copies go stale.
- Update the status here in the same change that adds, validates or retires a skill.
