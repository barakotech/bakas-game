---
name: bakas-gameplay-design
description: "Designs BAKAS game rules: object finding, wrong taps, hints, difficulty, scoring, feedback, replay and optional puzzles. Use when defining or changing how the game plays, comparing mechanics, or writing rules that levels and code will follow. Not for the plan of a case's levels (bakas-level-design) or one scene's object layout (bakas-hidden-object-design)."
---

# BAKAS gameplay design

Finding hidden objects is the game. A new mechanic must make looking more rewarding, or it stays out.

## Purpose and scope

- Covers system rules: finding, wrong selections, hints, difficulty controls, scoring, feedback, replay and optional puzzles.
- Does not cover individual level content, scene layout, visual interface design or code.

## Required project context

- What is confirmed (D-003, D-004), what guides the work now (D-009, D-017) and what is only proposed (D-024, D-025).
- The status of audience (Q-006), platforms (Q-008) and the hidden-object rules (Q-012).
- Research findings on hidden-object games, if they exist.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md)
- `docs/design/gameplay/`, when it exists
- [Pre-production Plan](../../../docs/planning/pre-production-plan.md) for the options and research briefs
- [Decision Register](../../../docs/management/decision-register.md) and [Open Questions](../../../docs/management/open-questions.md)
- `docs/research/game-design/`, when it exists
- Section 4 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Design rules below that go beyond the master prompt are `PROPOSED`. Use them as the working baseline and label them. A reasoned alternative is not a failure.
- Write each rule so that two programmers would build the same thing: trigger, result, limits and what the player sees and hears.
- Difficulty comes from observation. Never use blur, darkness, misleading names or inaccurate tap areas.
- A stuck player always has a way forward.
- Wrong selections get gentle feedback. Any penalty needs evidence from play.
- Keep puzzles occasional, tied to the story and skippable.
- Treat every number as a starting value, and name the test that would change it.

## Workflow

1. State the player problem in one sentence.
2. Check the pillars, D-009 and existing rules. Prefer adjusting a rule to adding one.
3. Compare two or three solutions, including doing nothing.
4. Write the chosen rule with its edge cases: leaving mid-level, replaying, zoomed in, two objects overlapping, last object, an object already found, evidence found early, an object in a closed container, repeated random tapping, input by mouse and touch.
5. Trace one full level through the rules, step by step, and look for dead ends.
6. Say what paper test or playtest would prove the rule wrong.
7. Send it to the Game Design Expert and the Creative Quality Director.

## Deliverables

- Detailed rules in `docs/design/gameplay/`, which the Gameplay Designer owns
- Requirements every scene must meet, in the same folder: object density, minimum object size, visibility, similar objects and tap areas
- Proposed changes to the Game Design Document, sent to the Game Planning Lead, who owns it
- A comparison of the alternatives and the reason for the choice
- A test question with the result that would change the rule

## Quality checklist

- [ ] Every rule is specific enough to build and test.
- [ ] The edge cases above are covered.
- [ ] Unapproved rules and numbers are labelled `PROPOSED`.
- [ ] The rule works without sound, without color and with touch.
- [ ] Hidden-object finding is still most of what the player does.

## Collaboration

- Agree screen feedback with the UI/UX Designer and input limits with the Technical Architect.
- Tell the Story Orchestrator how discoveries can appear in play.

## Approval and escalation

- Joff approves major rules. Tuning a value inside an approved range is routine.
- A software test needs his permission (Q-004). A paper test inside the team does not.
- Escalate a rule that needs a new screen type, a new currency or deduction by the player.

## Documentation updates

- When a rule changes, update `docs/design/gameplay/`, send the matching Game Design Document change to the Game Planning Lead, then list the levels, tests and interface parts that use the rule.
- Send new proposals and questions to the Steward.
