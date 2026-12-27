---
name: bakas-character-continuity
description: "Compares BAKAS characters and creatures across images to catch identity drift in face, body, hair, clothing, scale and markings. Use when a recurring character or creature appears in a new image, angle, expression, light, outfit or episode. Not for creating the design (bakas-character-design) or reviewing whole scenes (bakas-visual-consistency-review)."
---

# BAKAS character continuity

Compare each new image with the approved sheet, feature by feature. A general feeling that it looks like the same person is how drift gets through.

## Purpose and scope

- Covers identity, proportions, hair, clothing, accessories, scale and approved variations for people and creatures.
- Does not cover the design itself, backgrounds or story logic.

## Required project context

- The approved reference sheet and its version, or the brief if the work is a first sheet or an art option.
- Which outfit, injury, age or transformation the story requires in this image.
- The order of the images in story time.

## Documents to consult

- `docs/art/characters/` and `docs/art/asset-registry.md`, when they exist
- `docs/narrative/characters/` and `docs/narrative/creatures/`, when they exist
- [Open Questions](../../../docs/management/open-questions.md), Q-022, for the known limits of agent image inspection
- Sections 14.3, 14.4 and 16.3 of the [master prompt](../../../docs/management/master-prompt.md)
- [Delegation](../../../docs/management/delegation.md#review) for how to return a review

## Standards

- Open the sheet and the new image yourself, together and at full size, before reading the prompt or the creator's notes.
- Compare with the sheet, not with the previous image. Small changes add up when each image is checked only against the last one.
- Separate real drift from the effect of light, angle, lens and expression. Say which one you think it is and why.
- A change is allowed only if the sheet lists it or the story explains it.
- If the image should match an approved sheet and none exists, report that and give no `PASS`.
- A first reference sheet or a set of art options comes before any approved sheet. Judge it against its brief and for consistency across its own images, and say that no approved reference exists yet.

## Workflow

1. Identify the character, the sheet version and the expected outfit and condition.
2. Check in this order: silhouette and proportions, head shape, hairline, eyes, nose, mouth, ears, skin tone and marks, hands, hair, clothing, accessories, scale.
3. Compare every color with the sheet's palette. For a creature, replace the facial list with the sheet's anatomy, texture and material, distinguishing features, movement and approved transformations.
4. Mark each one match, differs, hidden or unclear.
5. Check the left and right sides. Generated images often mirror scars, partings and bags.
6. Compare scale with nearby people and known objects.
7. View all of the character's images side by side, and look for a slow shift.
8. Write the findings with positions in the image and the smallest fix.

## Deliverables

- A verdict of `PASS`, `REVISE` or `REJECT` for each character in each image, as described in [Delegation](../../../docs/management/delegation.md#review)
- The feature table, with a position or crop for each difference
- A note when the sheet itself is missing information

## Quality checklist

- [ ] I viewed the actual sheet and the actual image.
- [ ] Every feature in the list has a result, including "hidden".
- [ ] Mirroring was checked.
- [ ] Light and angle effects are kept apart from drift.
- [ ] The outfit and condition match this point in the story.

## Collaboration

- Return findings to the Asset Creator. Send gaps in the sheet to the Character Design Specialist.
- Tell the Visual Consistency Reviewer about drift that may affect the whole style.

## Approval and escalation

- You may not approve a new variation. Send it to the Character Design Specialist as a proposal.
- Escalate when the same drift returns after two revisions, because the pipeline or the sheet needs to change.

## Documentation updates

- Ask the Asset Creator to record your verdict in the asset registry.
- Tell the Art Director which features drift most often.
