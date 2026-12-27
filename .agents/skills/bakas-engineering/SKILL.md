---
name: bakas-engineering
description: "Implements approved BAKAS prototypes, game systems, tools and tests to the project's engineering standards, and assesses implementation feasibility. Use when writing, changing, optimizing or debugging BAKAS code, or estimating how hard something is to build. Not for choosing the engine or architecture (bakas-technical-architecture) or reviewing someone else's change (bakas-code-review)."
---

# BAKAS engineering

Check that implementation is authorized before you write game code. Without Joff's approval, your work is feasibility analysis in words and calculations.

## Purpose and scope

- Covers approved prototypes, game systems, content tools, automated tests, performance work and feasibility estimates.
- Does not cover unapproved features, engine selection, or changes to design rules to suit the code.

## Required project context

- The approval that covers this work, by decision ID or by Joff's quoted words with a date and link, and its limits.
- The approved architecture and engine. If they are not approved, do not scaffold them.
- The exact rule or specification you are building.

## Documents to consult

- [Decision Register](../../../docs/management/decision-register.md), D-010, and [Open Questions](../../../docs/management/open-questions.md), Q-004 and Q-018
- `docs/architecture/`, when it exists
- [Game Design Document](../../../docs/design/game-design-document.md) for rules and edge states
- `docs/playtesting/`, when it exists, for acceptance criteria
- Section 20 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Levels, objects, names, hints and cutscene order live in data files. Code that names a specific case is a defect, except in an approved throwaway test.
- Build in the approved accessibility requirements from the start.
- One system owns each rule. Do not repeat hint or completion logic in the interface.
- Test tap areas at the edges, under zoom, on overlaps and at different screen shapes.
- Saving must survive a sudden close. Test it by stopping the program at a bad moment.
- Fail loudly on bad content: missing image, duplicate object ID, a tap area outside the scene, or a listed object with no tap area.
- Add a dependency only for a need the project has now. Record its license.
- Measure before you optimize. Report the device, content and numbers before and after.
- Throwaway test code stays outside the production code and is never promoted into it.

## Workflow

1. Quote the approval. If there is none, write the feasibility note and stop.
2. Restate the rule as acceptance tests, including its edge states.
3. Read the code that already owns the behavior.
4. Make the smallest change that meets the rule.
5. Run the automated tests, then play the actual flow.
6. Validate the content data, if you changed its format.
7. Write down what you did not test.
8. Send the change to the Code Reviewer, then to QA and Playtesting.

## Deliverables

- Code with tests for its contract
- A short note: what changed, how it was checked, known limits and the effect on performance
- For feasibility: a note in `docs/architecture/feasibility/`, saved by the Software Engineer, with options, effort drivers, risks and unknowns
- For performance: budgets and before and after measurements in `docs/architecture/performance.md`, which the Performance Optimization Specialist owns. Others send their measurements to that specialist.

## Quality checklist

- [ ] The approval and specification are linked.
- [ ] Adding content requires no code change, unless this is an approved throwaway test.
- [ ] Edge states in the design document are handled or listed as missing.
- [ ] Tests fail when the rule is broken.
- [ ] No placeholder asset, secret or unapproved feature is included.

## Collaboration

- Ask the Gameplay Designer when a rule is ambiguous. Do not settle it in code.
- The Software Engineer owns code and tests, and hands QA or the Performance Optimization Specialist the exact files they may edit.
- Give QA and Playtesting a way to reach each state quickly.

## Approval and escalation

- Prototypes, production code and new paid services each need Joff's approval. Approval of one does not cover another.
- Escalate when a rule cannot be built as written, or when a shortcut would create lasting debt. Offer an alternative.

## Documentation updates

- Update setup instructions in the same change as the code. Send technical decisions to the Technical Architect to record.
- Send the Steward any command that future agents need in [AGENTS.md](../../../AGENTS.md).
