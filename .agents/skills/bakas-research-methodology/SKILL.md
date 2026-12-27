---
name: bakas-research-methodology
description: "Runs BAKAS research on games, players, history, production, markets and technology with checkable sources and stated limits. Use when a BAKAS decision needs evidence, when working a research brief (RB- number), comparing other games, checking period facts, or judging whether a source is reliable. Not for creature lore and traditions (bakas-folklore-research)."
---

# BAKAS research methodology

Every finding must trace to a source you opened. If you could not open it, say so and do not cite it.

## Purpose and scope

- Covers research questions, sources, conflicting evidence, findings and what they mean for BAKAS. It includes historical accuracy checks.
- Folklore has extra rules about region and tradition; use `bakas-folklore-research` for it.

## Required project context

- The decision the research will inform, and the brief that asks for it.
- The current lean, so you can look for evidence against it.
- For historical work, the candidate region and years. If they are not approved, cover each candidate.

## Documents to consult

- [Pre-production Plan](../../../docs/planning/pre-production-plan.md) for the research briefs
- [Open Questions](../../../docs/management/open-questions.md) for what each answer affects
- `docs/research/`, when it exists, for earlier findings and the source registry
- Section 13 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Prefer primary sources, academic work, historical records, developer talks and postmortems, and direct observation of the game or object.
- Use several independent sources for a claim that will shape a decision. Two articles that repeat one press release are one source.
- Rate each source: who made it, how they know, when, and what they gain from the claim.
- Separate what the source says, what you infer and what you suggest.
- Date everything about markets, devices, prices, engines and services.
- Study other games for principles. Do not copy text, art, puzzles or interface layouts into the repository.
- Report "not found" and "sources conflict" as findings.

## Workflow

1. Write the question so that an answer could prove the current lean wrong.
2. List the kinds of source that could answer it, best first.
3. Open and read each source. Record the title, author, date, link or archive, and the passage or page.
4. Write a reliability note for each source. The Research Lead adds it to the source registry and assigns its `SRC-` number; other roles send the entry.
5. Compare the sources. Write down where they disagree and why.
6. State the findings with a confidence level and the evidence for it.
7. Say what the findings mean for BAKAS and what they do not settle.
8. Send folklore, culture and history to the Cultural Authenticity Reviewer and the Historical Accuracy Reviewer. For other subjects, if the task brief names no reviewer, ask the Project Manager to name one. The reviewer opens at least the sources behind the main claims.

## Deliverables

- A findings document in the matching folder under `docs/research/`: question, short answer, findings with `SRC-` references, conflicts, limits, use for BAKAS and next questions
- New entries for `docs/research/source-registry.md`
- The Research Lead saves these files, and the Folklore Researcher saves pages in `docs/research/folklore/`. Reviewers return findings as text.

## Quality checklist

- [ ] Each factual claim has a source or is marked as an inference.
- [ ] Each quotation was copied from the opened source.
- [ ] Evidence against the recommendation is included.
- [ ] Dates, regions and sample sizes are stated.
- [ ] The short answer is supported by the findings and is no stronger than they are.

## Collaboration

- Give findings to the discipline that will use them, with the decision they affect.
- For a period detail that artists will draw, supply several dated visual references and the region of each.

## Approval and escalation

- Findings need review, not Joff's approval. Recommendations based on them stay `PROPOSED`.
- Escalate when evidence undermines confirmed direction, when a key source costs money, or when real people would need to be interviewed.

## Documentation updates

- Tell the Steward which open question gained evidence.
- Correct or retire an earlier finding that new evidence contradicts, and tell the documents' owners who used it.
