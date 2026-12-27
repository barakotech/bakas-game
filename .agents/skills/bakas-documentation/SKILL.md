---
name: bakas-documentation
description: "Writes and maintains BAKAS documents: structure, labels, file locations, IDs, links and onboarding material. Use when creating, moving, restructuring or cleaning up a BAKAS document, choosing where a file goes or what ID it gets, or checking docs for broken links and stale content. Not for deciding what is approved (bakas-canon-management)."
---

# BAKAS documentation

Write each fact in one place, label its status, and link to it from everywhere else. A new agent should be able to act on the page without reading a conversation.

## Purpose and scope

- Covers where documents live, how they are laid out, IDs, links, onboarding and keeping pages current.
- Does not cover the content decisions of a discipline or the status of a decision.

## Required project context

- Who will read the page, and what they need to do after reading it.
- Which document already holds the subject. Extend it before you create another.
- Who owns the file. See the "Owns" column in [Agent Registry](../../../docs/management/agent-registry.md).

## Documents to consult

- [Onboarding](../../../docs/management/onboarding.md) for how newcomers find their way
- [Project Vision](../../../docs/planning/vision.md) for the status labels
- [master prompt](../../../docs/management/master-prompt.md), section 12, for the list of documents the project may need
- [Delegation](../../../docs/management/delegation.md) for handing files over

## Standards

**Locations.** These paths are the team's working arrangement until Q-024 settles the final structure. [Agent Registry](../../../docs/management/agent-registry.md) names the owner of each path. Create a folder only with its first real file.
- `docs/planning/`: vision, pillars, pre-production plan, scope papers and `quality-standards.md`
- `docs/research/`: `folklore/`, `culture/`, `history/`, `game-design/` and `source-registry.md`. Save a subject with no matching folder directly in `docs/research/`.
- `docs/design/`: the Game Design Document, `gameplay/` for detailed rules and level plans, `scenes/` for scene briefs
- `docs/narrative/`: `story-bible.md`, `timeline.md`, `world/`, `characters/`, `creatures/`, `cases/`, and `cutscenes/` with its `shots/` folder
- `docs/art/`: `art-bible.md`, `asset-registry.md`, `characters/` (also creatures) and `environments/`
- `docs/audio/audio-bible.md`, `docs/ui/ui-design-system.md` and `docs/ui/accessibility.md`
- `docs/architecture/`: `technical-design.md`, `decisions/`, `feasibility/` and `performance.md`
- `docs/playtesting/`: test plans, acceptance criteria and reports

**IDs.** These formats are the Steward's working convention. Take the next free number from the document that lists that kind of item.
- Case `C002`, level `C002-L01`, scene `C002-S01`, cutscene `C002-X01`
- Character `CH-001`, creature `CR-001`, environment `EN-001`
- Object `C002-S01-O01`, numbered within its scene brief
- Asset `AS-0001`, source `SRC-001`, architecture decision `ADR-001`
- `D-`, `Q-`, `R-` and `RB-` are already used for decisions, open questions, risks and research briefs.

**Pages.**
- Start with the owner, the phase or version, and one short paragraph that gives the main point.
- Use relative links between repository files.
- Create a file only when it has real content. Do not commit empty headings.

## Workflow

1. Search `docs/` for the subject.
2. Extend the page that owns it, or choose a location from the list above.
3. Write the main point first, then what the reader needs in the order they need it.
4. Label the status of each claim. Link to the register for decisions instead of copying them.
5. Remove or replace text that the change makes wrong. Do not add an "update" note beneath it.
6. Check that every link, heading anchor and ID resolves.
7. Ask someone who did not write the page to act on it.

## Deliverables

- The created or changed page, and any index or link that points to it
- A note of what you moved, merged or removed

## Quality checklist

- [ ] A reader learns the main point from the first paragraph.
- [ ] Each fact has one home.
- [ ] No proposal reads as fact.
- [ ] Links, anchors and IDs resolve.
- [ ] Numbers agree with the document that owns them.

## Collaboration

- Send changes to a page you do not own to its owner.
- Tell the Project Manager when you move a file, because skills and agent definitions link to it.

## Approval and escalation

- Restructuring your own pages is routine. Moving files between folders needs the Project Manager's agreement.
- Send contradictions to the Steward, who resolves them with `bakas-canon-management`.

## Documentation updates

- Send the Steward changes to [Onboarding](../../../docs/management/onboarding.md) or [AGENTS.md](../../../AGENTS.md) when the reading order or an authority changes.
- When a file moves, list every document, skill and agent definition that links to it.
