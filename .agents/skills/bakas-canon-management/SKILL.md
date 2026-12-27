---
name: bakas-canon-management
description: "Records and maintains BAKAS decisions, statuses, open questions and registries, and resolves conflicts between documents. Use when Joff approves, rejects or changes something, when someone asks whether an idea is approved or canon, when documents disagree, or when an agent or skill changes status. Not for general document writing and formatting (bakas-documentation)."
---

# BAKAS canon management

Record what Joff decided, in his words, and nothing more. The costly mistake here is an entry that makes a proposal look approved.

## Purpose and scope

- Covers the Decision Register, Open Questions, Agent Registry and Skill Registry, and finding contradictions between documents.
- Does not cover making the decision or writing the story, design or art it concerns.

## Required project context

- The source of the claimed decision: who said it, when, where, and in answer to what question.
- Existing entries on the same subject, including rejected and superseded ones.

## Documents to consult

- [Decision Register](../../../docs/management/decision-register.md), including its label mapping and change rules
- [Open Questions](../../../docs/management/open-questions.md), [Agent Registry](../../../docs/management/agent-registry.md) and [Skill Registry](../../../docs/management/skill-registry.md)
- Sections 9.3 and 12 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- An `APPROVED` or `REJECTED` entry needs Joff's exact words about that specific thing. An agent's summary, a passing review, a push to `main` or his silence is not approval.
- Read the original message. Quotes shorten as they are relayed, and the missing part can change the meaning.
- Record what he did not say when people might assume it, in a "Limits" line.
- Keep an agent's working arrangement apart from Joff's decisions, and name who made it.
- An ID belongs to one item for life. Never reuse or renumber one.
- Registry status describes evidence. `DEFINED` means the file is on `main`. `VALIDATED` means a newly started thread used it on a task and met the rule in its registry, with a link to prove it.

## Workflow

1. Open the source message. Copy the exact words, the UTC time and the link.
2. Decide what kind of item it is: Joff's decision, a team arrangement, a proposal or an open question.
3. Search every document for the subject and any ID it touches.
4. Write the entry with every field in section 12.1. Write "None recorded" where the source gives nothing; do not infer a rationale.
5. If it replaces an entry, mark the old one `SUPERSEDED`, link both ways and keep its text.
6. Close or narrow the related open question.
7. Correct the documents you own. Ask the other owners to correct theirs.
8. Check that every ID and relative link resolves.
9. Ask the Project Manager to check the entry against the source message before it is pushed.

## Deliverables

- Updated register and registry entries
- A list of affected documents, skills, agent definitions and threads
- For a conflict: both statements with their locations, which one wins, and why

## Quality checklist

- [ ] The quote matches the source character for character.
- [ ] Status, approver, date, rationale, alternatives, discipline, affected documents, related decisions and references are present.
- [ ] No document still states the old position as current.
- [ ] No question is both open and answered.
- [ ] Every claim of `VALIDATED` links to evidence.

## Collaboration

- Send each affected discipline the decision ID and the specific change it must make.
- Ask the Project Manager to notify threads you cannot reach.

## Approval and escalation

- Recording a decision needs no approval. Interpreting an unclear one does: record the literal words, open a question and tell the Project Manager.
- Escalate when Joff's latest words conflict with an `APPROVED` entry. His latest words win, and the register must say so.

## Documentation updates

- Update the "Last checked" date only after you checked the whole file.
- Change a skill or agent status in the same change that adds, proves or retires it.
