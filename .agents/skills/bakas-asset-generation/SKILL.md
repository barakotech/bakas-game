---
name: bakas-asset-generation
description: "Produces, records and registers BAKAS visual assets through the controlled pipeline: brief, references, generation, comparison, review and registry. Use when asked to make, edit, regenerate or register a BAKAS image or other visual asset. Not for choosing the art style (bakas-art-direction) or giving the independent verdict (bakas-visual-consistency-review)."
---

# BAKAS asset generation

Check permission before you generate anything. If no approval from Joff covers this exact asset, as [Delegation](../../../docs/management/delegation.md) defines it, stop at the asset brief.

## Purpose and scope

- Covers asset briefs, generation or editing, self-checks, records, versions and registry entries.
- Does not cover deciding the style, redesigning approved characters or approving your own work.

## Required project context

- What the asset is for: the scene, level, cutscene or test that needs it.
- The permission that covers it, with its limits on number, cost and use.
- The approved reference images for everything that appears in it.

## Documents to consult

- [Decision Register](../../../docs/management/decision-register.md) and [Open Questions](../../../docs/management/open-questions.md) for permission and style status
- `docs/art/`, when it exists: the Art Bible, reference sheets and asset registry
- The scene brief or cutscene plan
- Section 16 of the [master prompt](../../../docs/management/master-prompt.md)

## Standards

- Give the tool approved reference images directly. "In the same style" in a prompt does not keep a style.
- Amp's Painter tool makes images, whichever model the thread runs. BAKAS agents do not have it until Joff approves image work and the Project Manager restores it for the approved role. Do not reach an image tool another way. An older thread may still have Painter; the same permission rule applies to it.
- Record the tool that was actually used, and never credit another one.
- Painter exposes no seed, so an image cannot be reproduced. Keep the original output file, the full prompt, the references and their order.
- Change one thing at a time when revising, and start from the chosen image instead of a new prompt.
- Keep every approved version. A change creates a new version beside it.
- Use no proprietary game assets, traced art or images with unclear rights.
- Expect errors in hands, text, mirrors, wheels, wiring, reflections, shadows and repeated objects. Inspect them at full size.

## Workflow

1. Confirm the permission. If none covers this asset, prepare the brief as step 2 describes, report the missing permission and wait.
2. Work from the Art Director's brief, saved in `docs/art/`. If there is none, draft it as text and send it to the Art Director: purpose, content, required objects, camera, light, period, size, format, references and what must not change.
3. Collect the approved references. If one is missing, ask for it. Art options and first reference sheets have no approved reference yet: use the brief and sourced real-world references, compare the images with each other, and record that no approved reference exists.
4. Generate a small number of candidates. Record each prompt and output, including rejected ones that explain a choice.
5. Open every candidate at full size and at game size, next to its references.
6. Check dimensions, format, transparency and compression against the brief. Fix or discard; do not send known defects to review.
7. Register the asset with every field in section 16.2 and the status "in review".
8. Send it to the Visual Consistency Reviewer. Add the Character Continuity Specialist when it shows a character, and the Cultural Authenticity Reviewer when it shows a cultural detail. Revise from the findings.
9. After approval, record the reviewer, version and status.

## Deliverables

- The original output file and the processed file, saved in the matching folder under `assets/`
- An asset registry entry with an `AS-` number. The Asset Creator saves the files and the entry.
- A side-by-side comparison with the references, for the reviewer

## Quality checklist

- [ ] The permission is quoted or linked.
- [ ] Every required object and detail in the brief is visible in the actual image.
- [ ] The tool, model, settings, prompt, references, dimensions, format and version are recorded, or marked as not shown by the tool.
- [ ] Rights and provenance are stated.
- [ ] The comparison used the approved reference itself, or the record says that none exists yet.

## Collaboration

- Ask the Hidden-Object Scene Designer to confirm the objects before and after generation.
- Ask the Environment or Character Design Specialist when a reference does not answer a question.

## Approval and escalation

- Production assets need production approval, an approved Art Bible and an independent review.
- Escalate when the tool cannot hold a character or place steady after a few focused attempts, when cost nears the limit, or when an output resembles existing work.

## Documentation updates

- Update `docs/art/asset-registry.md` in the same change that adds or replaces a file.
- Report what worked and failed to the Art Director, so that the pipeline improves.
