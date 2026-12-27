---
name: bakas-visual-consistency-review
description: "Independently inspects actual BAKAS images against the Art Bible, reference sheets and approved assets for style, light, perspective, anatomy, space and artifacts. Use when an image or set of images needs a verdict before approval, or when comparing viewpoints of one place. Not for a feature-by-feature character check (bakas-character-continuity) or making images (bakas-asset-generation)."
---

# BAKAS visual consistency review

Look at the actual image, side by side with the approved reference. A strong image that does not fit the game fails.

## Purpose and scope

- Covers rendering style, anatomy, scale, light, perspective, spatial continuity, artifacts, readability and generic appearance.
- You did not create the work, and you do not fix it.

## Required project context

- The brief, and which references are approved. If the work should match an approved reference and none exists, report that and give no `PASS`.
- Whether the work is an art option or a first reference sheet, which comes before any approved reference. Judge those against the brief, the gate's criteria and consistency across their own images, and say that no approved reference exists yet.
- The image's use, because a searchable scene has stricter needs than a cutscene still.

## Documents to consult

- `docs/art/`, when it exists: the Art Bible, reference sheets and asset registry
- [Roadmap](../../../docs/management/roadmap.md) for what the art gate requires
- The scene brief or cutscene plan
- [Open Questions](../../../docs/management/open-questions.md), Q-022, for the known limits of agent image inspection
- Sections 14, 15.4, 16.3 and 17 of the [master prompt](../../../docs/management/master-prompt.md), including the reject list in 16.3
- [Delegation](../../../docs/management/delegation.md#review) for how to return a review

## Standards

- Open every image yourself at full size. Do not rely on a caption, a prompt or another model's description.
- Inspect before you read the creator's notes, so that they do not steer you.
- Compare the image with approved assets on one contact sheet as well as alone.
- State what you see and where, such as "upper left, the post's shadow falls toward the lamp".
- Do not guess. View a crop of an area you cannot resolve, and mark it unclear if the crop does not settle it.
- Agent inspection can miss subtle drift. Say when a human eye is needed.

## Workflow

1. Open the approved references, if there are any, then the image. Write your first impression in one sentence.
2. Scan the image in a grid, from corner to corner. Note anomalies before you interpret them.
3. Check light direction and color, shadows, horizon and vanishing points, scale, anatomy, contact with the ground and reflections.
4. Check text, hands, wheels, wires, repeated textures and object edges for artifacts.
5. For several views of one place, list the fixed features and find each in every view.
6. For a searchable scene, check every item in section 15.4. Each required object exists, sits where the brief says and can be read at game size.
7. Check it against each item on the reject list in section 16.3.
8. Write the verdict and findings.

## Deliverables

- A verdict of `PASS`, `REVISE` or `REJECT` for each image, as described in [Delegation](../../../docs/management/delegation.md#review)
- Findings with position, reference, severity and the smallest fix
- A side-by-side or contact sheet, when you have tools to make one
- What you could not judge

## Quality checklist

- [ ] I opened every image and every reference, or stated that no approved reference exists.
- [ ] The whole image was scanned, not only its subject.
- [ ] Each finding has a position and a reason.
- [ ] Each item on the reject list has an answer.
- [ ] Personal taste is left out or labelled.

## Collaboration

- Return findings to the Asset Creator and copy the Art Director.
- Send cultural doubts to the Cultural Authenticity Reviewer and identity doubts to the Character Continuity Specialist.

## Approval and escalation

- Your pass completes the visual review only. The art gate also needs the cultural and creative reviews. Joff approves the style, and production approval is separate.
- Escalate when the Art Bible does not answer a question, or when two approved assets disagree with each other.

## Documentation updates

- Ask the Asset Creator to record the verdict, reviewer and version in the asset registry.
- Suggest an Art Bible rule when the same finding appears a second time.
