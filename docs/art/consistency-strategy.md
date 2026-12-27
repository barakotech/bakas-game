# Keeping people and places recognizable

**Art Director · Topic 13 · PROPOSED · 27 Dec 2026.** D-007 requires continuity. The method below is untested. No option has been seen as an image. The late 1990s to early 2000s are a working assumption (D-028). The [1998 road](../management/master-prompt.md#17-sample-scene-for-creative-testing) is a non-canon test only (D-030). [Q-002, Q-003, Q-005, Q-014, Q-015 and Q-022](../management/open-questions.md) remain OPEN.

## Give each shot a reference and a state (PROPOSED)

Before a return visit, record the subject ID, reference version, story time, last appearance, camera, light, what changed and why, and what must still match. Compare with the original reference **and** the preceding shot. Matching only the last shot lets a small error become the new design. A missing slipper after collection needs a story reason: finding it need not remove it.

| Owner and record | Keep fixed across episodes | Record separately for each appearance |
|---|---|---|
| Character Design: unique ID and approved sheet | Front, profile, back and three-quarter views, face landmarks, height against a shared scale, build, hairline, distinguishing features and their anatomical sides, palette, clothing and accessory construction | Pose, expression, wetness, light, approved outfit ID and permitted variations. Compare underlying proportions even when clothes change. |
| Creature Design with Story: ID and sheet tied to art and lore rules | Anatomy, proportions, human scale, silhouette, materials, markings and regional sources, distinguishing documented influence from fiction | Movement, expressions, allowed transformations and their narrative limits. Never infer a new power from a drawing. |
| Environment Design: place ID, measured plan, elevations and views | Orientation, geography, architecture, openings, furniture, vegetation, prop IDs, human scale, dated regional sources and camera stations | Weather, light sources, time, damage, moved props and sight lines. Track a vehicle as a separate construction reference within the plan. |

These are future requirements under [§14](../management/master-prompt.md#14-art-direction-and-visual-identity). Until approvals exist, use test IDs only. For each cutscene, the Cutscene Director should count reused views, crops, changed layers, new poses and new angles separately. Reuse the established view for dialogue where the geography stays visible. A reverse angle needs a new view check. Never flip a plate to save a shot: it switches the sidecar and the character's asymmetries. Check subtitle clearance and the first and last frames of any proposed move.

## RB-07: one road, one person, one direction (PROPOSED)

**No image work or spending is authorized.** The Project Manager must confirm the creator and obtain Joff's approval for the exact scope, tool, use, edits, output count and fixed spend. D-032 does not grant this. No existing concept is an approved reference. Style comparison and production need separate decisions.

**Blind testing requires Joff's approval of independent human oversight. Nobody has been arranged.** The alternative is a separately approved six-view continuity study without controls. It can show where these images drift and what they cost. It cannot check whether a reviewer detects known differences or falsely reports changes on verified clean pairs. Q-022 stays OPEN.

### Freeze the benchmark before spending

1. **Sources.** RB-05 is OPEN. Select one locality for a remote Philippine provincial road in 1998. Require dated, rights-cleared regional evidence for the road, shed, utilities, vegetation, clothing and the same passenger tricycle construction from multiple sides. Record provenance and have cultural and historical reviewers check the fit. Missing required evidence blocks the run.
2. **Place.** Proposed fiction: looking up the rain-soaked concrete road, the weathered waiting shed stands on the right shoulder, an ancient balete behind it and an aging concrete electrical post farther along. The abandoned tricycle faces down-road beside the shed, headlight on. Freeze coordinates in road-width units, camera stations, lens, framing, light directions and weather. Keep dense tropical vegetation, restrained mist and moonlight, the road disappearing into darkness and a supernatural presence only implied in the night view.
3. **Minimum visible evidence in every road view.** Require the shed opening and a particular weathering patch, balete root fork, post base, outlines of two persistent vegetation masses and a bent cluster, vehicle contact points and sidecar attachment, driver's slipper, broken mirror and muddy footprints. Predict visibility of the remaining wheels, canopy supports, mirror stems, seating, headlight and reflected beam as a connected system. Check the prints sit on the surface. A vehicle silhouette alone cannot pass.
4. **Minimum visible evidence in every witness view.** Use one fictional adult outside the road frames. Require the near brow and nose relationship, jaw contour, hairline and part, shoulder proportions and garment construction. Freeze build, anatomical sides, pose, expression and outfit. Clothing alone cannot establish identity.
5. **Feature table.** Before any output, assign each feature a unique ID and fill one row per view: fixed property, permitted change, predicted visibility (full, partial, occluded or out of frame), required visible portion, measurement and acceptance rule. Require exact categorical relationships. For each projected distance or proportion, record units, camera-specific expected range and numeric tolerance derived from the plan or reference. Compare contacts and sight lines rather than screen left. Check shadow direction and material response against the light plan, never identical RGB values across lighting. Freeze rendering, dimensions and format. Do not start with blank tolerances or a hidden minimum feature.

### Fit the search before making the views

Use the UI/UX Designer's **PROPOSED, in-review** `docs/ui/object-size.md` (RB-03, “Proposed checks for a scene brief”). Freeze the exact version and its trial criteria, candidate displays, density, distance, default zoom, scaling, safe insets and fitted picture dimensions after interface space. Calculate the required source spans per layout before spending. If the wide view fails, frame the shed and tricycle closer before reducing density. Do not shrink finds to preserve a vista.

On the fitted R1 export check each exposed identifying shape and secondary cue against that version, discounting low-contrast portions. Repeat in grayscale and color-vision simulations. Require recognition without color alone. The Hidden-Object Scene Designer checks selection squares, spacing, inset clearance and overlap separately. A padded region cannot rescue an unreadable shape.

At the smallest agreed view, give two independent readers the three target names without hints or coordinates. Lock each reader's first unaided locations and confusions before revealing positions or comparing answers. Both must locate all three unambiguously at starting scale. Use fresh readers for a repaired anchor. This does not validate taps, player difficulty, accessibility or a full list.

### Validate parents first and make controls last

| Subject | Anchor | Angle only | Light only |
|---|---|---|---|
| Road | R1: close searchable night view up-road at the shed | R2: camera on opposite shoulder looking obliquely toward shed, same lens and moment | R3: R1 camera, diffuse dawn replaces moonlight, headlight unchanged |
| Witness | W1: frontal, waist up, neutral expression, R1 light | W2: camera at three-quarter view showing the left side, pose and lighting fixed | W3: W1 camera and pose, R3 light |

1. Validate both anchors against the frozen inputs, including the R1 search checks, before making any variant. Cultural and historical reviewers must compare both actual clean anchors with the dated regional sources before variants start, then compare each actual clean variant with those sources before the set is frozen. After any repair, both reviewers repeat the affected image-to-source checks. Creative Quality checks rendering, originality and whether the empty vehicle and traces suggest an interrupted journey without a visible monster or artificial clue glow.
2. Supply each validated anchor directly to its variants. Hold wetness, mist distribution and vegetation fixed at dawn. This is a change of illumination only. Record uncontrolled changes as confounds and withhold an isolated result for that pair.
3. Visual Consistency and, for the witness, Character Continuity inspect actual full-size files side by side. Score **R1/R2, R1/R3, W1/W2 and W1/W3 separately**. Sibling comparisons change both variables and are exploratory only. Enter match, mismatch, planned occlusion or unclear per feature with version, location, measurement and reviewer. Planned occlusions and out-of-frame portions are untested. Every required visible part must match. An unclear essential cue, unexpected obstruction, duplicate, physical error or unexplained drift blocks a pass. Record disagreements for independent adjudication.
4. Preserve first attempts. Repair one cause at a time within authorization and repeat affected checks. Any parent change invalidates all dependent versions, controls and scores. Rebuild and recheck only within the remaining allowance. Freeze the exact verified clean set before making any controls. Never discard a failed view from the results.
5. Only in the authorized blind branch, prepare and independently verify controls last. Never reuse them as references. If clean status or intended differences cannot be independently verified, report calibration inconclusive.

### Keep reviewer calibration separate (Q-022)

An independent human privately chooses and holds the two undisclosed changes and the scoring key. Keep them out of every document, thread and commit, even after scoring. Use only an approved private process that can meet this condition. A different independent human verifies the actual pairs and grades the locked answers under the custodian's supervision. Nobody who prepared a control may grade it. **Anyone who saw the superseded draft, including the Art Director, Project Manager and original reviewer thread, may neither take nor grade this test.** They may review the written protocol.

Present each of four clean and two altered anchor–candidate pairs anonymously in randomized order, each in a fresh isolated Astra at High context. Supply only that pair and neutral instructions naming the permitted change of camera or illumination. Exclude other examples, creator notes, source metadata, prior replies and feedback. Lock all raw answers before any scoring. Require four correct clean judgments and both actual differences identified and localized without false reports. Report observed outcomes separately from art quality. Broken isolation, missing records or uncertain ground truth make calibration inconclusive.

The two altered examples cover different subjects under different conditions. Two combinations lack positive controls. A miss cannot distinguish subject from condition. Limit all claims to these examples: no general reliability, drift rate, causal diagnosis or evidence about simultaneous changes, other outfits or transformations. Q-022 remains OPEN.

### Stop limits and audit records

**PROPOSED ceiling: 10 outputs** including six clean views, two controls and at most two single-output repairs. Count every output, including rejects, extra candidates and failed edits that return files. Count charges even for calls without outputs. Stop before an operation could exceed either limit. Reaching either cap stops further outputs and spending. Report incomplete only if required work remains outstanding. A run with all required work and checks finished can be complete at exactly six of six or ten of ten outputs, or at the exact spend limit. Stop and escalate after two failed reviews for the same reason. Do not silently reduce the scope.

Before approval, sum documented maximum charges for the chosen views, controls and repairs at applicable rates plus bounded reference, Orb, oversight, storage and review fees. Record currency, rate source, date, billable units and time limits. **Rates, total cost and labor time are unknown.** Without enforceable bounds do not spend. Report creation, repairs, controls and review time separately, plus inclusive cost and time per accepted clean view, or totals only if none pass.

Before starting, agree a durable authorized store and access rules. Preserve these records:

- Approval, exact source files or immutable versions, input order, checksums, rights, frozen plan, feature table, camera and light specifications, RB-03 version, fitted display assumptions and reader responses.
- For each attempt: ID, parent and child versions, original and rejected outputs, checksums, dimensions, format, actual submitted prompts, tool, provider, model, configuration, reference strength, masks, edit instructions, image-to-image settings, charges and time. Mark unexposed fields explicitly. [Painter exposes no seed](../management/onboarding.md). This supports audit, not pixel-identical regeneration.
- Keep sensitive control inputs, settings and raw blind responses in restricted, human-controlled storage outside documents, threads and commits. Preserve anonymous pair IDs, isolation and locking evidence, reviewer identity, model and effort, raw answers and adjudication separately from creator access. Never publish the private changes or key. If the available tools cannot separate these records, omit calibration only under a revised approval.

Send the Project Manager and Cutscene Director a non-revealing report: first-attempt versus repaired results per pair, invalidated versions, remaining gaps, costs and failure causes (geometry, identity, rendering, visibility, historical detail or collateral change). Report calibration separately. Persistent drift favors reuse and fewer new angles. No test result promotes an image to production.
