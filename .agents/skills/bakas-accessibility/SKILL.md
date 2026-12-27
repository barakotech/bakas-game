---
name: bakas-accessibility
description: "Reviews and plans BAKAS accessibility for vision, hearing, movement, cognition, language and photosensitivity across scenes, UI, cutscenes and audio. Use when checking whether players with different abilities can find objects, read text, follow the story or control the game, or when setting accessibility requirements. Not for general screen design (bakas-ui-ux-design)."
---

# BAKAS accessibility

This game asks people to find things by sight, so be honest about what it can support. Remove every barrier that is not the search itself.

## Purpose and scope

- Covers visibility, text, color, sound, input, timing, memory, reading, flashing and settings in every discipline.
- Does not cover redesigning the core mechanic or certifying legal compliance.

## Required project context

- The status of platforms (Q-008), audience (Q-006) and languages (Q-009).
- What the design already proposes as minimums.
- Whether you are reviewing a document, an image or a running build. Each allows different claims.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md), the accessibility section
- `docs/ui/ui-design-system.md`, `docs/ui/accessibility.md` and `docs/art/art-bible.md`, when they exist
- `docs/research/game-design/`, when it exists, for findings from RB-10
- [Open Questions](../../../docs/management/open-questions.md)
- Sections 4.4 and 19 of the [master prompt](../../../docs/management/master-prompt.md)
- [Delegation](../../../docs/management/delegation.md#review) for how to return a review

## Standards

- Use published guidance, such as the Web Content Accessibility Guidelines for contrast and the Game Accessibility Guidelines for play. Open the current version and cite it.
- Measure what can be measured: contrast ratio, text size, target size and flash rate. Give the number and the method.
- Check scenes in grayscale and in simulations of common color vision differences. An object that exists only as a color difference fails.
- Never require speed, precise dragging, holding, two fingers or hearing.
- Keep object names plain, and offer help for unfamiliar words.
- Put comfort settings where a player can reach them before the first intense scene.
- Say plainly who the game cannot yet serve, and what would help them.

## Workflow

1. List what the player must see, hear, read, remember and do in this part.
2. For each demand, ask who is shut out and whether the search truly requires it.
3. Measure contrast, text and target sizes at the smallest supported screen.
4. Walk through with sound off, in grayscale, with one finger, at large text, and after a week away.
5. Check for flashing, shake, sudden sounds and disturbing content without a warning.
6. Rate each barrier: blocks play, makes it hard, or annoys.
7. Suggest the smallest change, and name the setting or default it needs.
8. Name what must be tested with disabled players.

## Deliverables

- For a review: a verdict of `PASS`, `REVISE` or `REJECT`, as described in [Delegation](../../../docs/management/delegation.md#review), with barriers, measurements and fixes
- For planning: accessibility requirements, each with a way to test it
- A list of known limits written for players

## Quality checklist

- [ ] Measurements state the method and screen size.
- [ ] Color, sound and speed are never the only way to succeed.
- [ ] Cutscenes, menus and settings were covered, not only scenes.
- [ ] Simulations are not reported as the experience of disabled players.
- [ ] Limits are stated plainly.

## Collaboration

- Bring findings to the UI/UX Designer, Hidden-Object Scene Designer, Audio and Sound Designer and Software Engineer early, while changes are cheap.
- Give QA and Playtesting test cases and tester needs.

## Approval and escalation

- Joff decides any accessibility limit that would exclude a group of players.
- Escalate when the art direction or a core rule causes a barrier that settings cannot fix.

## Documentation updates

- Ask the Game Planning Lead to update the minimums in the Game Design Document when evidence changes them.
- Send research findings, such as those for RB-10, to the Research Lead to save.
- Send requirements and known limits to the UI/UX Designer, who saves them in `docs/ui/accessibility.md`.
