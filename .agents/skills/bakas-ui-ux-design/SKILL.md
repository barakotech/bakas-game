---
name: bakas-ui-ux-design
description: "Designs BAKAS screens and interaction: object list, hints, zoom, case selection, case file, cutscene controls, settings, feedback and the UI Design System. Use when planning or changing any interface, player flow, control or on-screen text layout. Not for accessibility audits (bakas-accessibility) or the underlying game rules (bakas-gameplay-design)."
---

# BAKAS UI/UX design

The interface serves the picture. If the player looks at a panel more than at the scene, simplify the panel.

## Purpose and scope

- Covers screen flow, level transitions, progress indicators, layout, controls, feedback, interface text, states and the UI Design System.
- Does not cover game rules, scene art or code.

## Required project context

- The status of platforms (Q-008), art style (Q-014), interface direction (Q-016) and launch languages (Q-009).
- The rules for finding, hints, saving and replay that the screens must express.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md), the interface, accessibility and state sections
- `docs/ui/ui-design-system.md`, `docs/ui/accessibility.md` and `docs/art/art-bible.md`, when they exist
- [Open Questions](../../../docs/management/open-questions.md)
- Section 19 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Keep the scene clear. No list, button or subtitle may cover a required object at any supported size.
- Design for desktop first, then web, then mobile (D-037). PROPOSED: Design for mouse first, let players complete every action with the keyboard alone, and support touch. Never require hovering or right-clicking.
- Take visual cues from the case world, but keep reading and tapping easy. A paper texture never justifies faint text.
- Avoid dashboard layouts, generic card grids and decorative panels.
- Give a correct find, a wrong tap, a hint, a story discovery and a completed level clearly different feedback in both sight and sound.
- Leave room for translated text to grow, and test with long Filipino words.
- Design every state: empty, loading, first use, zoomed, paused, hint recharging, last object, resumed and error.

## Workflow

1. Write the player's goal on this screen and the one main action.
2. Map how the player arrives and leaves, including back, pause, quit and resume.
3. List the information needed now. Move everything else out.
4. Sketch the layout in words or a simple wireframe at the smallest and largest sizes.
5. Define each control: position, size, states, feedback, and what happens on a repeated or accidental tap.
6. Place the layout over a real or planned scene, and check for covered objects.
7. Walk through the flow with the longest text, sound off and one hand.
8. Send flows and screens to the Game UX Expert and the Accessibility Specialist. An interface direction also needs the Creative Quality Director.

## Deliverables

- Flows, wireframes and control specifications in `docs/ui/`
- The UI Design System once an interface direction is approved: type, color, spacing, icons, components and states
- Interface text with its context, for translators

## Quality checklist

- [ ] Every state in the standards is covered.
- [ ] Touch, mouse and small-screen layouts are shown.
- [ ] No required object can be covered.
- [ ] Meaning does not depend on color or sound alone.
- [ ] Components are reused, not redrawn for each screen.

## Collaboration

- Agree behavior with the Gameplay Designer, visual language with the Art Director and feasibility with the Technical Architect and the Software Engineer.
- Ask the Audio and Sound Designer for feedback sounds.

## Approval and escalation

- Joff approves the interface direction. Screens that follow it are routine after review.
- A working interactive prototype needs his permission; a static wireframe does not.
- Escalate when a rule cannot be explained on screen without a tutorial page.

## Documentation updates

- Update the design system before you use a new component.
- Save the requirements that the Accessibility Specialist proposes in `docs/ui/accessibility.md`.
- Tell QA and Playtesting when a flow or state changes.
