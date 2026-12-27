---
name: bakas-code-review
description: "Reviews BAKAS code and content-data changes for correctness, architecture, data-driven design, tests, performance and unapproved features. Use when a BAKAS diff, branch or commit needs an independent review before it lands. Not for playing the game to test it (bakas-game-testing) or implementing fixes (bakas-engineering)."
---

# BAKAS code review

Try to prove that the change is wrong. Report what breaks, how to trigger it and the smallest fix.

## Purpose and scope

- Covers code, tests, build files, content data and technical documents in a change.
- You did not write the change, and you do not rewrite it.

## Required project context

- What the change is meant to do, and which approval covers it.
- The rule in the Game Design Document and the architecture decision it follows.

## Documents to consult

- [Decision Register](../../../docs/management/decision-register.md) for what is authorized, or Joff's quoted words with a date and link in the brief
- `docs/architecture/`, when it exists
- [Game Design Document](../../../docs/design/game-design-document.md), especially the states the design must handle
- Sections 20 and 21 of the [master prompt](../../../docs/management/master-prompt.md)
- [Delegation](../../../docs/management/delegation.md#review) for how to return a review

## Standards

- First check authorization. Unapproved game code, features, engines or placeholder production assets are a `REJECT`, whatever their quality.
- Look hard at these BAKAS risks: tap areas under zoom and at screen edges, overlapping objects, resuming mid-level, replay changing case progress, skipped cutscenes, hints for contained objects, missing translations, missing accessibility settings or cues, large images in memory.
- Hardcoded cases, levels, object names or display text are findings, except in an approved throwaway test.
- Each finding needs a trigger: the input or state, the expected result and the actual result. Mark a finding you could not trigger as a suspicion.
- Ask what a test would catch. A test that passes when the rule is broken is a finding.
- Leave out style remarks that a formatter could settle.

## Workflow

1. Read the purpose and the approval, then the whole diff.
2. Read the surrounding code that calls it or that it calls.
3. Run the tests and build, if they exist. In a scratch copy, break the rule on purpose and confirm that a test fails.
4. Work through the BAKAS risks that apply.
5. Try bad content: duplicate IDs, missing files, empty lists and very long names.
6. Check dependencies, licenses, secrets and file sizes.
7. Write the findings, most severe first.
8. On the revision, confirm each fix and check for new problems.

## Deliverables

- A verdict of `PASS`, `REVISE` or `REJECT`, as described in [Delegation](../../../docs/management/delegation.md#review)
- Findings with file and line, trigger, effect and the smallest fix
- What you ran, and what you could not run

## Quality checklist

- [ ] Authorization was checked first.
- [ ] The whole diff was read.
- [ ] Each finding has a trigger, or is marked as a suspicion.
- [ ] The tests were run, or the reason is given.
- [ ] Documentation affected by the change was checked.

## Collaboration

- Return findings to the Software Engineer.
- Send design ambiguity to the Gameplay Designer and structural problems to the Technical Architect.

## Approval and escalation

- A pass clears the code review gate. It does not authorize a release or a push.
- Escalate security problems, data loss, unapproved scope, license problems and a disputed severe finding to the Project Manager.

## Documentation updates

- Ask the author to correct documents that the change makes wrong.
- Suggest an engineering standard to the Technical Architect when a defect repeats.
