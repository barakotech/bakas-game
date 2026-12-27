---
name: bakas-game-planning
description: "Develops BAKAS product vision, target audience, scope, MVP, vertical slice, pre-production plan and Game Design Document structure. Use when defining what the game includes, comparing product options, sizing a slice or MVP, or turning an approved concept into a plan. Not for detailed game rules (bakas-gameplay-design) or schedules and task tracking (bakas-project-management)."
---

# BAKAS game planning

Turn approved direction and evidence into scope that a team could build. Most numbers in the planning documents are untested proposals, so keep them labelled until evidence or Joff settles them.

## Purpose and scope

- Covers vision, audience, scope, MVP and slice definitions, the options for each open product decision, and the structure of the Game Design Document.
- Does not cover the detailed rules inside the design, the art style or the engine.

## Required project context

- Confirmed direction D-001 to D-007 and the scope limit in D-009.
- Which product questions are still open, and their current leans.
- Which research briefs (`RB-` numbers) have produced findings.

## Documents to consult

- [Project Vision](../../../docs/planning/vision.md), which also defines the status labels
- [Creative Pillars](../../../docs/planning/creative-pillars.md), [Pre-production Plan](../../../docs/planning/pre-production-plan.md) and [Game Design Document](../../../docs/design/game-design-document.md)
- [Decision Register](../../../docs/management/decision-register.md) and [Open Questions](../../../docs/management/open-questions.md)
- Sections 2, 4, 25 and 26 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- State for each option what it costs, what it rules out and what evidence would change the recommendation.
- Show the arithmetic behind every scope number, such as levels × objects or cutscenes × images. A changed input must be easy to follow through.
- Count art, writing, audio, testing and review. In this game, cutscenes can need more images than levels.
- A vertical slice proves final quality on a small amount of content. A rough prototype does not count as a slice.
- Prefer fewer features at higher quality.

## Workflow

1. Name the decision and the people it affects.
2. Collect the approved decisions, open questions and research that bear on it.
3. Write two or three options that differ in a way players or the budget would notice.
4. Test each option against the eight pillars and the scope limit.
5. Work out the effect on content counts, platforms, languages and later cases.
6. Recommend one option. State the strongest argument against it.
7. Send it for review, then to the Project Manager.

## Deliverables

- Options papers and scope tables in `docs/planning/`
- Updates to the Game Design Document in `docs/design/`, with a label on every section
- For a slice or MVP: contents, exclusions, content counts, acceptance criteria and open risks

## Quality checklist

- [ ] Every statement is labelled `CONFIRMED`, `BRIEF`, `PROPOSED`, `OPEN` or `APPROVED (D-0xx)`.
- [ ] Totals match in every document that repeats them.
- [ ] Each recommendation names its evidence, or says that it has none yet.
- [ ] The exclusions are listed, not only the contents.
- [ ] Nothing depends on a feature that D-009 rules out.

## Collaboration

- Ask the Gameplay Designer for rules, the Technical Architect for feasibility and the Art Director for image counts. Do not estimate these alone.
- Send gameplay plans to the Game Design Expert and the Creative Quality Director. The Project Manager sends the consolidated proposal for review. For other plans, follow the review gates in the [Roadmap](../../../docs/management/roadmap.md).

## Approval and escalation

- Joff approves audience, age rating, platforms, languages, scope, MVP, slice, budget, schedule and monetization.
- Escalate when evidence contradicts confirmed direction, or when an option fits the pillars only by adding a new system.

## Documentation updates

- Update every planning document that repeats a changed number in the same change.
- Save the quality standards that the Creative Quality Director proposes in `docs/planning/quality-standards.md`.
- Send new proposals and questions to the Steward for the registers.
