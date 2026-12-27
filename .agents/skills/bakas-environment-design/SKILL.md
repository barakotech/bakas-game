---
name: bakas-environment-design
description: "Designs BAKAS locations (layout, architecture, props, vegetation, light, weather and period detail) and their environment reference sheets. Use when creating a place, planning how a location looks from other angles or at another time, or documenting a recurring environment. Not for choosing hidden objects and tap areas (bakas-hidden-object-design)."
---

# BAKAS environment design

Plan the place as real space before you compose a picture of it. A location must survive a second camera angle.

## Purpose and scope

- Covers floor plans, architecture, furniture, props, vegetation, light, weather, camera positions and changed versions of a place.
- Does not cover the searchable object list, characters or the overall art style.

## Required project context

- The region, period, season and time of day, with research. If the setting is only proposed, state it as an assumption.
- Who built, uses and repairs the place, and what they can afford.
- The levels and cutscenes that will show it, and from which directions.

## Documents to consult

- `docs/research/history/` and `docs/research/culture/`, when they exist
- `docs/narrative/cases/`, when it exists
- `docs/art/art-bible.md` and `docs/art/environments/`, when they exist
- [Game Design Document](../../../docs/design/game-design-document.md) for visibility and returning places
- [Open Questions](../../../docs/management/open-questions.md) for the setting (Q-005) and image permission (Q-003)
- Sections 14.5, 15.3 and 17 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Draw a top view with sizes, north, doors, windows, light sources and camera positions.
- Check construction: how the roof drains, where wires run, which way doors open and how a vehicle is assembled. For a passenger tricycle, verify the sidecar side, mirrors, wheels and seats against local references.
- Use plants, materials, signs and objects that belong to that region and year.
- Explain every light source. Night scenes need believable light that keeps objects searchable.
- Show wear that has a cause, such as rain, hands, smoke or repair.
- Leave places where objects can naturally rest: shelves, ledges, hooks, corners and floors.
- For a changed version, list exactly what changed and why. Everything else stays where it was.

## Workflow

1. Collect dated references for the place type, region and period. Record their sources.
2. Write who uses the place and what a normal day looks like there.
3. Draw the top view and mark the camera positions.
4. List the fixed features that identify the place from any angle.
5. Describe light, weather and sound at each time of day the story needs.
6. Check that the Hidden-Object Scene Designer can place the objects without crowding.
7. Build the environment sheet. If images are permitted, brief the role Joff approved to make them, normally the Asset Creator.
8. Test it: describe the view from a second camera, and confirm that every fixed feature lands in the right place.
9. Send it for cultural, historical and visual review.

## Deliverables

- An environment sheet in `docs/art/environments/` with an `EN-` number: top view, sizes, fixed features, materials, light states, camera positions, references and changed versions. The Environment Design Specialist saves it.
- A list of details that still need research

## Quality checklist

- [ ] The top view and every camera description agree.
- [ ] Doors, windows, furniture and light sources stay in place between views.
- [ ] Unusual period and regional details have a source.
- [ ] Scale is checked against a person and a door.
- [ ] Vehicles, wiring and structures could work in reality.

## Collaboration

- Agree searchable surfaces with the Hidden-Object Scene Designer and story changes with the Story Orchestrator.
- Give the Audio and Sound Designer the materials, weather and surroundings.

## Approval and escalation

- Joff approves the setting, the art style and the main recurring places. A minor location inside approved direction is routine after review.
- Images need his permission (Q-003) before production is approved. A plain layout diagram does not.
- Escalate when references conflict, or when the only references show a different region or period.

## Documentation updates

- Get the environment sheet updated by its owner before anyone draws a new view that adds a feature.
- List the affected scenes and cutscenes when a layout changes.
