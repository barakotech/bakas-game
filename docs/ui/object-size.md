# How small can a find be? (RB-03)

**Owner:** UI/UX Designer · Pre-production, 27 Dec 2026 · Earlier version passed independent review. The container-view edits passed independent review. Still PROPOSED.

**PROPOSED:** Test the **short side** of the visible identifying shape at **5–6 mm on a phone, 6–7.5 mm on a tablet and 10–12.5 mm on a desk display** at the starting view. Favor the larger end when framing. Separately compare **9 mm and 14 mm square** selection areas. All BAKAS sizes and checks below are proposals.

**Who may still be excluded:** The visual trials assume typical corrected vision. Even 2× zoom may leave a find unreadable for someone with low vision. A 9 mm square is likely too small for some people with tremor or limited dexterity. Even 14 mm may fall short. Larger tap areas cannot make a shape recognizable, and neither trial provides a nonvisual search method.

**OPEN:** Can a phone carry the same composition as a PC? [RB-03](../planning/pre-production-plan.md) informs Q-008, Q-012 and Q-014 in [Open Questions](../management/open-questions.md). No supported screen, viewing distance, zoom range or object count is settled.

## What the published guidance covers

Sources opened 27 Dec 2026. No source below establishes a recognition threshold for painted finds. Android density-independent pixels (dp), Apple points (pt) and web layout pixels (CSS px) are units that the system or browser scales to physical screen pixels (px). Safe insets are the margins reserved for cutouts, system bars or gestures.

| Source and passage | Published guidance | Scope and confidence |
|---|---|---|
| Google, Android Accessibility Help, [Touch target size](https://support.google.com/accessibility/android/answer/7101858?hl=en), Design | At least 48 × 48 dp, about 9 mm, with 8 dp or more between targets. Padding can extend beyond the icon. | High for Android advice. Physical equivalence is approximate. |
| Apple, Human Interface Guidelines, [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), Mobility | iOS/iPadOS default 44 × 44 pt, minimum 28 × 28 pt. macOS default 28 × 28 pt, minimum 20 × 20 pt. Allow about 12 pt of padding around controls with a bezel (visible frame), about 24 pt around visible edges without one. | High for Apple controls. Padding around visible controls differs from the gap between active scene targets. |
| W3C, Understanding WCAG 2.2, [2.5.8 Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), Size requirement | 24 × 24 CSS px for web pointer targets at AA, with exceptions including spacing. The square must fit inside the target to meet the size test. | High for web interpretation. No universal native PC pixel floor follows. |
| W3C, Understanding WCAG 2.2, [1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), Graphical Objects and Testing principles | 3:1 against adjacent colors for essential visual cues, with exceptions including essential presentation. Discount low-contrast parts and check what remains understandable. | High for web cues. Applying this screen to scene art below is our judgment, not a conformance claim. |

## What studies suggest testing

**Seeing.** I could read the ScienceDirect abstracts and preview excerpts, not the full papers. Lindberg and Näsänen ([2003, abstract, experiment 2](https://www.sciencedirect.com/science/article/pii/S0141-9382(03)00035-0)) found significantly slower searches for icons below 0.7°. Lindberg, Näsänen and Müller ([2006, abstract and conclusions excerpt](https://www.sciencedirect.com/science/article/pii/S0141-9382(06)00033-3)) found wide variation within age groups and recommended at least about 1° for most users. These studies measured computer icon search speed. They give us a comparison range, not proof that players can recognize partly hidden objects in clutter.

**Tapping.** [Nunes et al., smartphone study, §6 and Fig. 5](https://mural.maynoothuniversity.ie/id/eprint/6621/1/PAS_user%20interface%202015.pdf) report mean tap accuracy of 79.83% at 7 mm, 93.96% at 10.5 mm and 97.81% at 14 mm among 39 people with Parkinson's. They did not test 9 mm. The phone rested on a table, participants were in their better-controlled “On” phase and larger targets appeared first, so practice or order may matter. [Chen et al., 2013, §§2–4](https://pmc.ncbi.nlm.nih.gov/articles/PMC3572909) found that misses and errors among 38 people with motor control disabilities kept falling through 30 mm on a 15-inch kiosk. Task time leveled off earlier. Digit entry on a fixed screen cannot set a phone minimum. Both studies support comparing larger targets, with low confidence in transferring exact rates to play.

## Proposed checks for a scene brief

For each screen trial the scene brief names **one shape short side and one selection square side in mm for the whole scene**. Record both sizes with every result, including failures. A different size pair starts a new trial, never an exception for one awkward find.

**Design judgment:** The three distances, including 42 cm for tablet, the one-fifth cue, 2 mm gap, 2× zoom and sampling procedure are trial choices. The gap leaves an inactive strip for near misses without costing a full extra target width in a dense scene. No study here establishes 2 mm as optimal.

### 1. Set the viewing distance

At 35, 42 and 70 cm, the low-end short sides of 5, 6 and 10 mm each subtend about 0.82°. Compare 6, 7.5 and 12.5 mm respectively (about 0.98°, 1.02° and 1.02°). For another distance, multiply the trial size by the new distance divided by the original distance. At 90 cm the low-end desk trial becomes about 13 mm.

### 2. Tell it apart

- **Measure:** Use the largest single connected visible piece by area. Exclude shadows, hidden material and other fragments. Take the short side of the smallest-area rectangle that encloses that piece, allowing rotation. Measure a second identifying cue on that piece, such as the narrow width of a handle opening.
- **Pass:** The short side reaches the chosen trial size and the cue reaches one fifth of that size. Check that the name distinguishes the find from plausible neighbors in each candidate launch language (Q-009 is open).
- **If it fails:** Expose more of the object, move closer, replace it or clarify the name. Never add the spans of separated pieces.

**Worked phone examples (5 mm shape, 9 mm selection):** The whole visible cup, including its handle, fits a minimum rectangle of 8 × 5.5 mm. Its handle opening is 1.2 mm wide. It passes the geometry checks (5.5 ≥ 5 and 1.2 ≥ 1). Behind a rail, its two visible pieces measure 8 × 3 mm and 6 × 2 mm. Even with the same opening on the larger piece, 3 < 5, so it fails.

### 3. Check the light and identity

- **Measure:** Measure contrast once on the normal final scaled view. Mark eight evenly spaced points along the identifying contour and four along the second cue's boundary. At each point use [TPGi Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/) to sample paired solid pixels just inside and outside the edge there and one pixel along the edge on either side. Skip blended pixels. Record the lowest of the three ratios. Check visibly weaker stretches between samples too. Mask unsampleable stretches and those below 3:1 before rounding, blending them into the adjacent background without adding an outline.
- **Pass:** From that same masked picture make grayscale, protan, deutan and tritan views (whole-image simulator **OPEN**). Repeat only the identification check. Shape and cue survive if a second reviewer given the location but no name or list can identify both the object and distinguishing cue in all five views, including masked normal. A name relying on color alone, such as “red handle” among otherwise identical handles, fails.
- **If it fails:** Change lighting, position, framing, cue or name and repeat the check on the revision. Record an unavailable simulation as unverified, never a pass. Simulations cannot replace player testing.

### 4. Select it

- **Measure:** After scaling and safe insets, take the midpoint of the rectangle in check 2. If it falls outside the piece, use the nearest visible pixel on that piece and record the chosen point. Center a screen-aligned square there. The selection area includes the square and the visible object. Measure the shortest edge-to-edge gap between selection areas active **at the same time**. Include an early trace. Check the closed container first. If it opens in place, deactivate its opening target and check the contents against other live scene targets. If it opens a [container view](../design/gameplay/hidden-object-rules.md#the-container-view), check the contents there as the only find. Keep the entire selection area clear of Back to the scene and all other controls, including at the largest text size with 14 mm controls. In the scene the open container hides its contents and stays live until the find. Recheck its open shape, square, spacing and hint circle. It must cover no other find.
- **Pass:** The entire square fits. Use the larger of the trial side (9 or 14 mm) and platform default above, with at least 24 CSS px on web. Keep the same placement budget for mouse. Leave at least 2 mm between simultaneous targets for different actions, or 8 dp on Android if larger. Marks that all complete the same find, such as several footprints for one trace, may share space because the outcome is identical. Check their combined area against every other active target. Check Apple control padding separately.
- **If it fails:** Reframe, move the finds or separate their views. Never clip padding or let it take a neighbor's pixels. Record which trial failed.

**A larger setting needs its own placement check.** Two aligned 9 mm squares with a 2 mm gap have centers 11 mm apart. At 14 mm they overlap by 3 mm. To keep the gap they need centers 16 mm apart. Do not promise a 14 mm setting on a 9 mm layout without rechecking the scene at both sizes.

**PROPOSED (Q-012):** Only live items in the current picture count, including an already open container that can still reopen its view. A tap inside a visible shape selects that live item. If no live shape contains the tap and several live tap areas contain it, the item with the nearest square center reacts. The scene must still pass the spacing check.

## Calculated examples, not device tests

Apple's **Display** sections below supply native resolution and nominal pixels per inch (ppi). The last row is hypothetical. Assume landscape, square pixels and native output. Use actual on-screen dimensions after OS scaling, letterboxing and interface space, not texture pixels.

**RB-01 comparison (in review):** The iPhone SE is a small physical stress case, not a typical Filipino phone. The low-cost Galaxy A07 tests fewer pixels per mm. Following RB-01, divide its diagonal pixel count by Samsung's nominal 6.7 inches for about 261.87 ppi. This is approximate: Samsung also lists 171.3 mm for the full rectangle, and cutouts reduce usable space. Check actual scaling before applying the Android control floor.

Multiply mm by ppi and divide by 25.4. Round each requirement **up** at the end. The visual columns use the low end of each trial. At 2× scene zoom the same artwork doubles in each dimension. **1× if inspection at 2×** shows only the arithmetic of doubling the same artwork. It is not a placement allowance in either picture.

| Display | Native px, ppi | Short side at 1× | Same art at 2× | 1× if inspection at 2× | Second cue at 1× | 9 mm square side at either zoom |
|---|---|---:|---:|---:|---:|---:|
| [iPhone SE, 3rd generation](https://support.apple.com/en-us/111866) | 1334 × 750, 326 | 65 px | 129 px | 33 px | 13 px | 116 px |
| [Samsung Galaxy A07](https://www.samsung.com/ph/smartphones/galaxy-a/galaxy-a07-black-128gb-sm-a075fzkgphl) | 1600 × 720, 261.87 | 52 px | 104 px | 26 px | 11 px | 93 px |
| [iPad, 9th generation](https://support.apple.com/en-us/111898) | 2160 × 1620, 264 | 63 px | 125 px | 32 px | 13 px | 94 px |
| PC with [Studio Display](https://support.apple.com/en-us/111890) | 5120 × 2880, 218 | 86 px | 172 px | 43 px | 18 px | 78 px |
| Example 24-inch PC, diagonal pixels ÷ 24 | 1920 × 1080, 91.79 | 37 px | 73 px | 19 px | 8 px | 33 px |

Phone example: 5 × 326 ÷ 25.4 = 64.17 px. Twice the unrounded size is 128.35 px. A raster already rounded to 65 px becomes 130 px. Half the unrounded size is 32.09 px. For input, 9 × 326 ÷ 25.4 = 115.51 px. At an assumed 2 px/pt, 44 pt is 88 px, so 116 wins. Recalculate padding around the transformed shape at every zoom. Never halve the on-screen selection floor. Upscaling cannot recover missing source detail.

## What breaks first on a phone

**Calculation:** Assume a 16:9 picture fitted into 1088 × 612 phone pixels after reserving 138 px below it. For a 3840 px wide source, multiply the unrounded 1× panel short side by 3840, divide by fitted width, then round up.

| Picture | Fitted width | Source short side, low trial | Source short side, about 1° |
|---|---:|---:|---:|
| iPhone SE | 1088 px | 227 px | 272 px |
| iPad | 1792 px | 134 px | 168 px |
| Studio Display | 4096 px | 81 px | 101 px |

A 100 px shape passes only the lower desk trial and reaches just 28.3 px on the phone, below the 65 px minimum even if doubled.

**Selection tradeoff:** With 26 px gaps, the phone picture fits **7 × 4** squares at 9 mm (116 px) but **5 × 3** at 14 mm (14 × 326 ÷ 25.4, rounded up to 180 px). Five larger squares and four gaps use 1004 px across. Three rows and two gaps use 592 px vertically. This is ideal packing, not a recommended count. Three 116 px squares need 400 px on a 360 px shelf. Moving one off the shelf resolves that collision. If extended to controls, 180 px targets would also need a different layout than the example 138 px strip.

**PROPOSED:** No half-size budget applies in the scene or the container view. Check every live item at 1× where the player taps it, including both live shapes of a container. The signposted inspection is a separate 16:9 container view, reached by one tap on an openable container. At 1× there, the whole object must be visible, at least 5 mm across its short side on the smallest phone, with its own 9 mm selection area. Aim for 6 mm. Repeat the cue, contrast and sharpness checks at the actual fitted size. For a 3840 px source on the SE, the 5 mm trial needs 227 source px in the scene. The [container view](interface-direction.md#container-view-on-phones) needs 328 at 752 px wide with 9 mm controls and 497 at 496 px wide with 14 mm controls. Use the stricter result if one picture serves both. The [GDD](../design/game-design-document.md) trial of 10 to 12 finds plus a trace assumes a phone as small as the iPhone SE and 9 mm tap areas. If that forces collisions, reduce density or compare PC-first rather than shrinking the targets. A close view loses environmental context, so reserve wide views for story beats if needed.

**OPEN validation:** After permission, compare both visual trials on the smallest candidate devices at normal and enlarged text, with and without zoom. Ask players including people with low vision and limited dexterity to name a pointed-out object, then separately select a known one. Test a 14 mm selection option against 9 mm, varying which comes first across players. Record confusions, misses, neighbor hits and forced zoom by device, language and distance. Revise failures before treating any size as a minimum. No scene, hardware, player or accessibility result is claimed.
