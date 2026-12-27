---
name: bakas-hidden-object-design
description: "Authors a single BAKAS hidden-object scene: scene brief, object list, placement, visibility, tap areas and validation of the finished image. Use when planning what players search for in one scene, writing a scene brief, placing or naming objects, or checking whether a scene image is playable. Not for the order of levels in a case (bakas-level-design) or the look of the place (bakas-environment-design)."
---

# BAKAS hidden-object scene design

Decide the objects and their places before anyone makes the picture. A beautiful background with objects scattered on top fails.

## Purpose and scope

- Covers the scene brief, required objects, story evidence, placement, density, names, tap areas and checking the real image for play.
- Does not cover system rules, the place's architecture or image generation.

## Required project context

- The level's story job and difficulty, from the level plan.
- The place, region, period, time and weather, with research to support them.
- The smallest supported screen, once Q-008 is settled. Until then, state the size you assumed.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md), especially the object rules
- [Open Questions](../../../docs/management/open-questions.md) for setting, platform and image permission
- `docs/design/gameplay/` for the level plan and the requirements every scene must meet, and `docs/narrative/cases/` for the evidence, when they exist
- `docs/art/art-bible.md` and `docs/art/environments/`, when they exist
- `docs/research/`, when it exists, for period objects
- Section 15 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Design rules below that go beyond the master prompt are `PROPOSED`. Use them as the working baseline and label them. A reasoned alternative is not a failure.
- Every object has a reason to be there: someone owns it, uses it, dropped it or hid it.
- One name matches one object. If two similar objects are visible, count both or make the name separate them.
- Each object is recognizable by shape at the default zoom on the smallest screen, or the scene clearly invites a closer look.
- Hide by position, overlap, context and grouping. Never hide by blur, near-invisible color or darkness.
- Spread objects over the whole scene and over near, middle and far depth. Avoid clusters and an empty third.
- Respect physics. For example, wet footprints on concrete are muddy marks on the surface, not dents in it.
- The story evidence is visible from the start and does not look like a glowing game item.
- A tap area follows the visible shape, with extra room for small objects and no overlap that steals a tap.

## Workflow

1. Write the scene brief with every field in section 15.1. Mark a field unknown instead of inventing canon.
2. Describe who uses this place and what happened here. Draw the object list from that story.
3. Give each object its ID and the fields in section 15.2. Use the ID formats in [bakas-documentation](../bakas-documentation/SKILL.md).
4. Sketch the placement as a grid or labelled layout. Check spread, depth, overlaps and sight lines.
5. Add natural clutter that supports the place without matching an object's name.
6. Have the brief reviewed before any image is made. If the task brief names no reviewer, ask the Project Manager to name one.
7. When an image exists, open it at full size and at the smallest screen size. Find every object yourself, then compare with the brief.
8. Mark the tap areas from the final image, not from the plan.
9. Ask someone who has not seen the list positions to find the objects.

## Deliverables

- A scene brief with its object table and layout, saved in `docs/design/scenes/`. The Hidden-Object Scene Designer owns this folder; other roles return findings or requests.
- After an image exists: a validation report that lists each object as found, unclear, missing or wrong, with coordinates, and gives a result for every check in section 15.4. Name the checks left to another reviewer.
- Tap area data in the format the Technical Architect defines

## Quality checklist

- [ ] All fields in sections 15.1 and 15.2 are filled in or marked unknown.
- [ ] Every object belongs to the region and period, with a source where it is unusual.
- [ ] No listed name fits a second visible object.
- [ ] Interface panels cover no required object.
- [ ] For a finished image: I inspected the image itself, and the objects can still be told apart in grayscale.

## Collaboration

- Agree the evidence with the Story Orchestrator and the space with the Environment Design Specialist.
- Ask the Cultural Authenticity Reviewer about objects and names.
- Give the Accessibility Specialist the smallest and lowest-contrast objects to check.

## Approval and escalation

- Making a scene image needs Joff's permission (Q-003) before production is approved. A written layout does not.
- Escalate when a scene cannot be both truthful and fairly searchable. Offer another view of the same place.

## Documentation updates

- If you own the scene brief, record moved, renamed or removed objects as soon as the image changes. Otherwise send the change to its owner.
- Tell the level plan's owner when the object count or difficulty changes.
