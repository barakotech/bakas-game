---
name: bakas-cutscene-design
description: "Designs BAKAS cutscenes: format, pacing, shot lists, staging, image counts, subtitles and links to levels. Use when planning, storyboarding or restructuring a cutscene, comparing stills, motion comics and dialogue scenes, or estimating cutscene art. Not for writing the plot or script (bakas-story-orchestration) or making the images (bakas-asset-generation)."
---

# BAKAS cutscene design

Each cutscene changes what the player knows and sends them to the next search. Count its images before you settle its shots.

## Purpose and scope

- Covers format, beats, shots, staging, timing, transitions, subtitles, sound cues and the number of new images.
- Does not cover the plot, final illustration or playback code.

## Required project context

- The status of the cutscene format (Q-015) and art direction (Q-014). Until they are approved, storyboard in words or simple layout notes.
- What the player has just found, and what the next level needs them to understand.
- The proposed limit on new images in the Game Design Document.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md), the cutscene section
- `docs/narrative/cases/` and `docs/narrative/cutscenes/`, when they exist
- `docs/art/art-bible.md`, when it exists
- [Open Questions](../../../docs/management/open-questions.md)
- Section 5 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Design rules below that go beyond the master prompt are `PROPOSED`. Use them as the working baseline and label them. A reasoned alternative is not a failure.
- Give each cutscene one job, such as introduce, reveal, turn or resolve.
- Reuse approved environments, portraits and close views. Justify each new image by what it shows that nothing existing can.
- Keep searchable objects honest. A cutscene may not show an object or layout that contradicts the level.
- Imply a being through its effect on people and places before showing it.
- Every cutscene can be paused and skipped and has subtitles with speaker names. A skipped one leaves a summary.
- Keep required information out of sound alone.
- Leave safe space for subtitles in every shot.

## Workflow

1. Write one sentence: "After this, the player knows X and wants to do Y."
2. List the beats that achieve it. Remove any that repeat what the level showed.
3. Choose the cheapest format that carries each beat.
4. Write the shot list: shot, purpose, framing, characters, place, light, movement, dialogue, sound, duration, and new or reused image.
5. Add up the running time and new images. Compare them with the limit.
6. Check character positions, props, weather and time against the levels before and after.
7. Estimate the reading time of each subtitle, and lengthen shots that are too short for it.
8. Send it to the Mystery and Puzzle Expert for story and continuity, and to the Creative Quality Director.

## Deliverables

- A cutscene plan in `docs/narrative/cutscenes/` with its ID, purpose, script reference, shot list, time and image count. The Cutscene Director owns this folder; other roles send changes. Use the ID formats in [bakas-documentation](../bakas-documentation/SKILL.md).
- Detailed visual shot descriptions in `docs/narrative/cutscenes/shots/`, which the Cinematic Direction Specialist owns
- A list of new images for the Art Director, with the approved references each needs
- For a format comparison: the same scene planned in each format and judged on all eight criteria in section 5, with image counts

## Quality checklist

- [ ] The one-sentence purpose is met without outside explanation.
- [ ] Time and new-image totals are stated and within the limit, or the excess is justified.
- [ ] It matches the adjacent levels.
- [ ] It works with the sound off.
- [ ] The skip summary is written.

## Collaboration

- Agree beats with the Story Orchestrator and discoveries with the Gameplay Designer.
- Agree framing with the Cinematic Direction Specialist and cues with the Audio and Sound Designer.

## Approval and escalation

- Joff approves the presentation format. Approval of a format, art direction or shot plan does not authorize images; those need his permission (Q-003) or production approval.
- Escalate when a story beat cannot fit the image limit, or when it needs full animation.

## Documentation updates

- Update the image totals in the cutscene plan when a shot list changes, and tell the Art Director.
- Tell the Project Manager when real counts differ from the roadmap's estimate.
