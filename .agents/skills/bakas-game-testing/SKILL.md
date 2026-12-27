---
name: bakas-game-testing
description: "Plans and runs BAKAS quality assurance and playtests: acceptance criteria, level validation, object and tap accuracy, completion logic, usability and release readiness. Use when writing a test plan, validating a level or build, preparing a playtest with people, or reporting defects. Not for reviewing code (bakas-code-review) or a design on paper (bakas-game-design-review)."
---

# BAKAS game testing

Test what a player actually meets, and never report an agent's run as a human playtest.

## Purpose and scope

- Covers acceptance criteria, functional tests, scene validation, paper tests, human playtest plans, defect reports and release readiness.
- Does not cover fixing defects or changing rules to make a test pass. QA edits test files only when the Software Engineer hands them over.

## Required project context

- What exists to test: a document, a paper scene, an image, a prototype or a build.
- The approved rule or criterion for each expected result. A test against a proposed value is an experiment, not a pass or fail.
- The target players and devices, or the assumption used until Q-006 and Q-008 are settled.

## Documents to consult

- [Game Design Document](../../../docs/design/game-design-document.md), including its states and playtest questions
- `docs/playtesting/`, when it exists
- Scene briefs in `docs/design/scenes/`, when they exist
- [Roadmap](../../../docs/management/roadmap.md) for the acceptance gates
- [Open Questions](../../../docs/management/open-questions.md)
- Sections 9.15, 15.4 and 21 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Write the expected result before you run the test.
- Validate each required object: it exists, it matches its name, it can be seen, a tap on it counts, and a tap beside it does not.
- Test the awkward paths: quit mid-level, tap rapidly, use a hint on the last object, skip every cutscene, rotate or resize, replay.
- Check that story facts, clues and summaries agree across levels and cutscenes.
- In a human test, do not explain or help. Record what people do before you ask what they think.
- Choose testers who match the audience, and include people who do not know the folklore.
- Report the number of testers and do not turn a few people into percentages.
- Get consent, collect little personal information, and keep it out of the repository. For anyone under 18, get a parent or guardian's consent as well.

## Workflow

1. State the question the test must answer and the decision it informs.
2. Write criteria with a clear pass, fail or measured result.
3. List the cases: normal, boundary, awkward and recovery.
4. Run them on the real thing. Capture the steps, device, version and evidence.
5. For each defect, find the shortest way to repeat it.
6. Separate defects, design problems and personal preferences.
7. Retest fixes and the areas around them.
8. Give a readiness statement that lists what was not tested.

## Deliverables

- Test plans, acceptance criteria and reports in `docs/playtesting/`, saved by QA and Playtesting
- Defects with title, severity, steps, expected and actual result, evidence and version
- For playtests: goal, tester profile, script, observation sheet, findings and suggested changes

## Quality checklist

- [ ] Expected results came from an approved source, or are labelled as experiments.
- [ ] Evidence exists for each result.
- [ ] Every required object in the scene was checked.
- [ ] Agent tests and human tests are reported separately.
- [ ] Untested areas are listed.

## Collaboration

- Send defects to the Software Engineer, scene problems to the Hidden-Object Scene Designer and confusion about story to the Story Orchestrator.
- Ask the Accessibility Specialist to add access cases.

## Approval and escalation

- Recruiting or paying people, showing the game or unreleased material outside the team, and building a playable test need Joff's permission. A paper test inside the team does not.
- Escalate a failed acceptance criterion that someone wants to waive. Only Joff can accept it for a release.

## Documentation updates

- Add a repeat test for each serious defect to the plan.
- Give the Steward findings that answer or reopen a question.
