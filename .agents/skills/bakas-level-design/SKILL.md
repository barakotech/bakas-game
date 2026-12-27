---
name: bakas-level-design
description: "Plans how BAKAS levels progress through a case: order, places, story job, difficulty curve, object counts, returning locations and unlocks. Use when mapping a case into levels, balancing difficulty across a case, or deciding what each level introduces. Not for the game's rules (bakas-gameplay-design) or placing objects inside a scene (bakas-hidden-object-design)."
---

# BAKAS level design

Every level answers one question and raises the next. Plan the whole case before you detail any level.

## Purpose and scope

- Covers the number and order of levels, each level's place and purpose, the difficulty curve, returning places, new ideas and unlocks.
- Does not cover system rules or detailed scene layout.

## Required project context

- The status of case length (Q-013) and hidden-object rules (Q-012). The level table in the Game Design Document is a proposal.
- The case's truth timeline and discovery list.
- The environment and image budget for the case.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md), the level flow, difficulty and case length sections
- `docs/narrative/cases/` and `docs/design/gameplay/`, when they exist
- [Pre-production Plan](../../../docs/planning/pre-production-plan.md) for slice and MVP scope
- [Open Questions](../../../docs/management/open-questions.md)
- Sections 4.1, 6 and 15.1 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Design rules below that go beyond the master prompt are `PROPOSED`. Use them as the working baseline and label them. A reasoned alternative is not a failure.
- Give each level a job in the story, a place, a mood, one main discovery and at most one new gameplay idea.
- Raise difficulty through density, overlap and object variety. Ease it before the climax, so a hard search does not stall the ending.
- Bring a place back only when it has visibly changed and the change means something.
- Vary the rhythm: inside and outside, crowded and sparse, calm and tense.
- A level that could be removed without changing the story should be removed.

## Workflow

1. List the discoveries in the order the player must understand them.
2. Assign each to a level and to a place where it could truly be found.
3. Fill in a table: level ID, place, story job, player question, discovery, new idea, object count, difficulty, expected minutes.
4. Mark which environments return and what changes in them.
5. Add up objects, minutes, environments and cutscenes. Compare them with the case budget.
6. Read the table from top to bottom as a player. Look for repetition, flat stretches and spikes.
7. Check that each cutscene leads naturally into the next place.
8. Send it to the Game Design Expert, the Mystery and Puzzle Expert and the Creative Quality Director, then hand the scenes over for briefs.

## Deliverables

- A level plan in `docs/design/gameplay/` with the table, totals and a short description of the difficulty curve. The Gameplay Designer owns this folder; other roles send changes. Use the ID formats in [bakas-documentation](../bakas-documentation/SKILL.md).
- A list of environments, including changed versions, for the Art Director
- Notes for each scene brief

## Quality checklist

- [ ] Each level changes what the player knows.
- [ ] Totals add up and match the case budget.
- [ ] New ideas are introduced one at a time and used again later.
- [ ] The difficulty curve is explained, including how hard the final search is and why.
- [ ] Unapproved counts are labelled `PROPOSED`.

## Collaboration

- Work with the Story Orchestrator on order and with the Hidden-Object Scene Designer on what each place can hold.
- Ask the Art Director what a returning, changed environment costs.

## Approval and escalation

- Joff approves case length and the overall progression structure. Reordering levels inside an approved case is routine if the story still holds.
- Escalate when the story needs more places than the budget allows.

## Documentation updates

- When a level changes, update the level plan and its totals. Send the change to the Hidden-Object Scene Designer for the scene briefs, and to the Story Orchestrator and Cutscene Director for the cutscenes.
- Report changed totals to the Game Planning Lead.
