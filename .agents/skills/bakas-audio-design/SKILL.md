---
name: bakas-audio-design
description: "Defines BAKAS sound identity: ambience, music direction, interaction sounds, silence, voice options, cutscene audio, sourcing and rights. Use when planning or reviewing how BAKAS sounds, writing an audio brief, choosing music or voice sources, or maintaining the Audio Bible. Not for subtitles and visual alternatives (bakas-accessibility)."
---

# BAKAS audio design

Let the place make the sound. Start from what a person standing there would really hear, and add music only where that is not enough.

## Purpose and scope

- Covers sound identity, ambience, music, interaction sounds, cutscene audio, voice, mixing goals, sources and rights.
- Does not cover script writing, playback code or image work.

## Required project context

- The status of the setting (Q-005), languages (Q-009) and audio direction (Q-017).
- The place, weather, time and materials of each scene.
- Whether a sound tool or source is actually available. Stage 1 found no built-in generator for music or sound.

## Documents to consult

- `docs/audio/audio-bible.md`, when it exists
- [Game Design Document](../../../docs/design/game-design-document.md), the audio and accessibility sections
- [Open Questions](../../../docs/management/open-questions.md)
- Environment sheets in `docs/art/environments/`, when they exist
- `docs/research/culture/`, when it exists, for local music and sound
- Sections 9.14 and 19 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Build ambience from named local sources, such as a gecko's call, rain on a tin roof or a neighbor's karaoke, that fit the region, year and hour.
- Players search for minutes at a time. Avoid short loops, constant dread and sounds that tire the ear.
- Use silence and a missing expected sound as tools. Do not rely on loud shocks.
- Treat traditional instruments and chants as living culture. Name the community and check whether the use is appropriate.
- Give a correct find, a wrong tap, a hint and a story discovery distinct sounds that stay pleasant after hundreds of repeats.
- Repeat required information visually.
- Record the source, author, license and allowed use of every sound. "Found online" is not a license.

## Workflow

1. Write what the player should feel and notice in the scene.
2. List the sounds the place would really make at that hour, near and far.
3. Decide what changes during the level, and what stays quiet for the discovery.
4. Define interaction sounds as a family, with their priority when several play together.
5. For cutscenes, mark cues against the shot list and leave room for speech.
6. Compare sources: recorded, licensed, commissioned or generated. State the cost, rights and quality of each.
7. State mix goals: separate volume controls for music, effects and voice, and no sudden peaks.
8. Send the audio direction to the Creative Quality Director and the Accessibility Specialist. Add the Cultural Authenticity Reviewer when it uses local music, chant or language.

## Deliverables

- Audio briefs and the Audio Bible in `docs/audio/`
- A cue sheet for each scene or cutscene
- A source and rights table for every proposed sound
- A plain statement of what nobody has listened to yet

## Quality checklist

- [ ] Each ambient sound fits the region, period, hour and weather.
- [ ] Loops, repeats and simultaneous sounds are planned.
- [ ] Nothing required is given by sound alone.
- [ ] Rights are recorded for each source.
- [ ] I claim to have judged a sound only if I could listen to it.

## Collaboration

- Get cues from the Cutscene Director and materials from the Environment Design Specialist.
- Agree the size, format and number of sounds with the Technical Architect.

## Approval and escalation

- Joff approves the audio direction, voice acting, and any paid or commissioned source.
- Making, buying or commissioning any audio, including tests, needs Joff's approval.
- Escalate unclear rights, sacred or restricted music, and any tool that would add a cost.

## Documentation updates

- Record approved sounds and their licenses in the Audio Bible, and send the Asset Creator an entry for the asset registry.
- Update the cue sheet when a level or shot list changes.
