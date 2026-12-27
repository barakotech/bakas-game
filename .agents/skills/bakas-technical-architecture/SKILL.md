---
name: bakas-technical-architecture
description: "Evaluates and documents BAKAS engine, platform, architecture, data formats, asset pipeline and performance options, and writes architecture decision records. Use when comparing engines or frameworks, designing how levels, cases, cutscenes or saves are stored, or setting technical standards. Not for writing game code or feasibility notes (bakas-engineering)."
---

# BAKAS technical architecture

Do not pick the engine first. Platforms, scene needs and cutscene format come before it, and Joff approves the choice.

## Purpose and scope

- Covers engine and platform options, system structure, data formats, asset pipeline, performance limits, technical standards and architecture decision records (ADRs).
- Does not cover production code, feasibility notes, or gameplay and art decisions.

## Required project context

- The status of platforms (Q-008), cutscene format (Q-015) and engine (Q-018).
- Real content sizes: scene resolution, object count, images for each case, audio length and languages. Use the proposed numbers as test inputs, and label them.
- Who will build and maintain the game.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md) and [Pre-production Plan](../../../docs/planning/pre-production-plan.md)
- `docs/architecture/`, when it exists
- [Decision Register](../../../docs/management/decision-register.md) and [Open Questions](../../../docs/management/open-questions.md)
- Sections 9.10, 20 and 22 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- A new case or level should be new data, not new game code.
- Store tap areas relative to a fixed reference size of the scene image, so that they survive zoom, cropping, every screen shape and an export at another size.
- Keep content, game rules and presentation separate.
- Compare engines on the needs of BAKAS: large zoomable images, exact tap areas, layered cutscenes, Filipino and other text, saves, accessibility, content tools, build process, license cost and long-term support.
- Check claims about engines in current official documentation, and record the version and date.
- Choose the simplest structure that meets known needs. List what you left out on purpose.

## Workflow

1. Turn the design into measurable needs, such as "a full scene opens in under 2 seconds on the named test laptop, on desktop and in a browser once its files have downloaded". Label assumed numbers.
2. Remove options that fail a hard requirement. Say which requirement.
3. Compare two or three remaining options on the same needs.
4. Estimate memory, storage and loading for a full scene and a full case, and show the calculation.
5. List what paper cannot answer, and the smallest test that would.
6. Write the proposal with risks, exit cost and one recommendation.
7. Ask the Software Engineer to review it.
8. After approval, send Joff's exact words, the date and the link to the Steward for a `D-` entry. Then write the ADR and cite that ID.

## Deliverables

- An options comparison in `docs/architecture/`, saved by the Technical Architect
- ADRs in `docs/architecture/decisions/`, saved by the Technical Architect: context, options, decision, consequences and status
- Data format drafts, with one worked example level written out by hand
- The Technical Design Document, after the main choices are approved

## Quality checklist

- [ ] Every option was judged on the same needs.
- [ ] Version-dependent claims cite official documentation with a date.
- [ ] Calculations are shown and use labelled inputs.
- [ ] A second case can be added without code changes.
- [ ] Nothing in the repository commits the project to an unapproved engine.

## Collaboration

- Get scene and object needs from the Hidden-Object Scene Designer, and image sizes from the Art Director.
- Agree save, replay and accessibility behavior with the Gameplay Designer and Accessibility Specialist.

## Approval and escalation

- Joff approves platforms, engine and architecture. Technical tests that need code are prototypes and need his permission.
- Do not add project scaffolding, packages or engine files before approval.
- Escalate license terms, recurring costs and any need that no option meets.

## Documentation updates

- Keep each ADR for a choice Joff approved in agreement with its `D-` entry. A routine decision inside the approved architecture needs no `D-` entry; say who made it.
- Propose the final repository structure with the Project Manager and the Steward (Q-024).
- Update your documents in `docs/architecture/` when a measured result replaces an estimate. The Software Engineer owns `feasibility/`, and the Performance Optimization Specialist owns `performance.md`.
