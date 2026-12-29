---
name: bakas-story-orchestration
description: "Develops the BAKAS world, protagonist, recurring characters, supernatural rules, cases, story arcs and cutscene scripts, and maintains the Story Bible. Use when creating or changing plot, lore, dialogue, characters, motives, case outlines or how story and levels fit together. Not for checking finished work for contradictions (bakas-narrative-continuity) or planning cutscene shots (bakas-cutscene-design)."
---

# BAKAS story orchestration

Write mysteries the player can uncover by looking. Everything you create is `PROPOSED` until Joff approves it.

## Purpose and scope

- Covers the world, supernatural rules, characters, case outlines, arcs and cutscene scripts, and how discoveries carry the story.
- Does not cover level rules, shot design or independent review of the mystery.

## Required project context

- The status of the setting (Q-005), age rating (Q-007), launch languages (Q-009), supernatural rules (Q-010), protagonist (Q-011) and larger story (Q-031). Until they are approved, write options that state their assumptions.
- Folklore findings for the region and being involved.
- What each level can reveal, and how many cutscenes a case has, from the Game Design Document.

## Documents to consult

- `docs/narrative/story-bible.md` and the rest of `docs/narrative/`, when they exist
- `docs/research/folklore/`, when it exists
- [Game Design Document](../../../docs/design/game-design-document.md), including what gameplay needs from the story
- [Creative Pillars](../../../docs/planning/creative-pillars.md), including the narrative principles
- [Decision Register](../../../docs/management/decision-register.md) and [Open Questions](../../../docs/management/open-questions.md)
- Sections 5, 6, 7 and 18 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Decide what truly happened before you write what the player sees. Keep this "truth timeline" for every case.
- The player learns by finding objects. If a major revelation arrives only through dialogue, move its evidence into a scene.
- A case may have a human cause, a supernatural cause or both. The found evidence must support the ending.
- Mysteries need no suspect menu or theory screen. D-009 rules out a complex detective simulator.
- Every case relates to one big narrative (D-042). Resolve the case's own mystery, and state what it changes in the larger story.
- A supernatural rule binds every later case. State what a being can do, cannot do and would never do.
- Give people wants that exist without the mystery. A witness is someone with a day to get through.
- Do not present invention as tradition.

## Workflow

1. Read the approved canon and the folklore findings. List the constraints.
2. Write the truth timeline: who did what, when, where and why.
3. Choose the discoveries that let a player reach that truth. Place at least one in each level.
4. Order them so that early discoveries support a believable wrong explanation, and later ones overturn it fairly.
5. Outline the cutscenes around what changes after each discovery.
6. Record who knows what at each point.
7. Test the outline: remove each discovery in turn. Cut or strengthen it if the player would understand nothing less without it. Keep a second clue that supports a major revelation.
8. Send it to the Mystery and Puzzle Expert for logic and continuity, to the Cultural Authenticity Reviewer, and to the Creative Quality Director.

## Deliverables

- Case outlines in `docs/narrative/cases/`: truth timeline, discovery list by level, character knowledge, cutscene list, folklore basis and inventions. Use the ID formats in [bakas-documentation](../bakas-documentation/SKILL.md).
- A separate player-only file for each case: what is shown, said and found, in order, with no solution. Save it beside the outline with `player-only` in its file name, so a blind reader can be sent that file alone.
- Character pages in `docs/narrative/characters/`, creature pages in `docs/narrative/creatures/` and world rules in `docs/narrative/world/`
- Cutscene scripts, handed to the Cutscene Director, who saves them in `docs/narrative/cutscenes/`
- The Story Bible and narrative timeline, which hold approved canon separately from proposals

## Quality checklist

- [ ] The ending follows from evidence the player found.
- [ ] Each level changes what the player knows.
- [ ] The outline says what the case changes in the larger story.
- [ ] Every character acts on what they know at that moment.
- [ ] New supernatural rules are checked against every other case.
- [ ] Folklore and invention are labelled.
- [ ] The story does not resemble a known game, film or novel in plot or characters.

## Collaboration

- Agree each discovery with the Gameplay Designer, because it must be a findable object in a believable place.
- Ask the Folklore Researcher before giving a being a new trait.
- Give the Mystery and Puzzle Expert a player-only version first, without the solution.

## Approval and escalation

- Joff approves setting, protagonist, supernatural rules, cases and arcs before they become canon.
- Escalate when research undermines a case, when a story needs a new mechanic, or when two cases need conflicting rules.

## Documentation updates

- Move an item into the approved part of the Story Bible only after the Decision Register records it.
- When canon changes, list every script, level and reference sheet that used the old version.
