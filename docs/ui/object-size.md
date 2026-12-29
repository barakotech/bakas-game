# How small can a find be? (RB-03)

**Owner:** UI/UX Designer · Pre-production, 27 Dec 2026 · Desktop revision PROPOSED. Independent reviews asked for changes, their fixes are applied, and the Project Manager checked the diff. Every size is calculated, and none has been tested on a real screen or player. A last joint check of the six desktop pages then made small edits. The UI/UX Designer accepted them, and nobody else has checked them.

**APPROVED (D-037):** desktop, then web, then mobile. **PROPOSED:** In a picture 3,840 px wide, the smallest find is at least 142 px across its visible short side. At full screen that is about 1.6 cm on the 24-inch example and 0.9 cm on the laptop. In a 1280-unit window it is about 1 cm and 0.8 cm. On a [denser 14-inch laptop](#third-check-a-denser-laptop) that window makes it only about 0.6 cm, which is too small. Frame for desktop and check the same art on a small laptop before adding detail. Favor the larger visible size. Give each find a click square of 154 of the picture's 3,840 units, which is at least 9 mm on both examples. Never shrink it for a closer seat.

## Desktop and web at the starting view

**Trial assumptions:** Native full screen, square pixels, no insets. Both [layouts](interface-direction.md#give-the-picture-its-own-rectangle) keep the same picture at normal and 200% text. These are examples, not hardware requirements. Distance and diagonal are assumptions, not survey results.

| Display and distance | Picture at normal text | Picture at 200% | Physical picture at either size | Right column |
|---|---:|---:|---:|---:|
| 24-inch 1920 × 1080, 70 cm | 1536 × 864 px | 1536 × 864 px | 425.05 × 239.09 mm | 384 px |
| 14-inch 1366 × 768, 50 cm | 1088 × 612 px | 1088 × 612 px | 246.89 × 138.87 mm | 278 px |

| Display | Visible short side at 1×, viewing floor / aim | Same low trial at 2× | Low trial cue at 1× | Click square on screen at every zoom, normal / larger setting | Gap |
|---|---|---:|---:|---:|---:|
| 24-inch | 10 / 12.5 mm → 37 / 46 px | 73 px | 8 px | 62 px (17.0 mm) / 95 px (26.3 mm) | 14 px (3.9 mm) |
| 14-inch | 7.14 / 8.93 mm → 32 / 40 px | 63 px | 7 px | 44 px (9.9 mm) / 67 px (15.3 mm) | 10 px (2.3 mm) |

**Calculation:** Divide diagonal pixels by diagonal inches for 91.79 and 111.94 pixels per inch. Divide by 25.4 for pixels per mm. Divide picture pixels by that density for physical size. Multiply the desk visual trials by 50/70 on the laptop to preserve viewing angle. For example, 10 × 50/70 × 4.4069 = 31.48 px, or 62.96 at 2×. For a control outside the picture, 9 × 4.4069 = 39.66 px. Controls keep that trial: 40 px, or 62 px at 14 mm, on the laptop, and 33 or 51 px on the 24-inch example. Round requirements up only after scaling. Click squares inside the picture are shares of it: 154 × 1088 ÷ 3840 = 43.6 px. Their screen sizes here are rounded to the nearest pixel. Doubling an already rounded 32 px raster instead gives 64 px. Keep the whole visible shape selectable in addition to the square.

**Art floor and aim (PROPOSED).** These are for a picture 3840 px wide, and they set the visible short side only.

- **Floor: 142 px.** The strictest example decides: the 24-inch viewing floor of 37 px, in a 1280-unit window where the picture is 1002 px wide. 37 × 3840 ÷ 1002 = 141.8, rounded up. At full screen the same find is about 57 px (15.7 mm) on the 24-inch and 40 px (9.1 mm) on the laptop.
- **Aim: 177 px.** The same sum with the 24-inch viewing aim of 46 px: 46 × 3840 ÷ 1002 = 176.3, rounded up. At full screen that is about 71 px (19.6 mm) and 50 px (11.4 mm).
- **Real objects:** in an example place 2.1 m across, measured at the object's depth, 142 px is about 7.8 cm and 177 px about 9.7 cm. An object with a 10 cm visible short side meets the floor in a place up to 2.70 m across, and the aim up to 2.16 m.

**The other needs are separate.** Meeting the size floor does not meet them. All are for a picture shown 1002 px wide, using the stricter example:

| Need | On screen | Source px |
|---|---|---:|
| Visible short side, floor / aim | 37 / 46 px, 24-inch | 142 / 177 |
| Cue that tells the object apart, floor / aim | 8 / 10 px, 24-inch | 31 / 39 |
| Click square, normal / larger setting. It may extend past the object. | 40 / 62 px, or 9.1 / 14.1 mm on the laptop | 154 / 238 |
| Gap between click areas | 9 px, or 2.1 mm on the laptop | 35 |
| Centers of two click squares aligned sideways or up and down, normal / larger setting | 49 / 71 px | at least 189 / 273 |

**The click square and gap are shares of the picture (PROPOSED).** One unit is 1/3,840 of its width, whatever the size of the original. They grow and shrink with the picture, and zoom keeps their 1× screen size. A game cannot measure a screen reliably, so it cannot apply a rule in millimeters. There is no separate pixel minimum: at a scene's stored minimum width the picture stops shrinking and pans. That width is never under 998 px, where the square is 40 px and the gap 9 px. Use the actual fitted output to judge edges. Below a scene's [stored minimum width](interface-direction.md#web-and-windowed-desktop), the window needs movement or more room, not automatic shrinkage. Check spacing once, in picture units, because it holds at every width. **These numbers cover the two example screens only.** The [third check](#third-check-a-denser-laptop) shows where they fail.

**Container:** Open in place first. Try a larger prop and turn the opening toward the player. Only if the contents still protrude, remain concealed or fall below the 142 px source floor, compare a dedicated view against moving the object elsewhere. A separate view uses the same frame with a larger depiction, costs another picture and interrupts the search. Its click square is 154 units of its own picture, or 238 with the larger setting. Reject either placement if the cue, contrast, click area or gap fails. Zoom never excuses a failed placement.

**Who may still be excluded:** The visual trials assume typical corrected vision. Even 2× zoom may leave a find unreadable for someone with low vision. A 9 mm square is likely too small for some people with tremor or limited dexterity. Even 14 mm may fall short. Larger tap areas cannot make a shape recognizable, and neither trial provides a nonvisual search method.

**OPEN:** Can a phone carry the same composition as a PC? [RB-03](../planning/pre-production-plan.md) informs Q-008, Q-012 and Q-014 in [Open Questions](../management/open-questions.md). No supported screen, viewing distance, zoom range or object count is settled. A grid of click areas cannot establish how many recognizable objects belong in a place.

### Third check: a denser laptop

**PROPOSED, calculated only.** A 14-inch 1920 × 1080 laptop at 100% scaling has 157.35 pixels per inch. It is viewed from 50 cm, like the other laptop, so it needs the same millimeters.

| On that laptop | Full screen, picture 1536 px wide | 1280 × 720 window, picture 1002 px wide | Trial size |
|---|---:|---:|---:|
| 142 px find, the floor | 9.17 mm | **5.98 mm** | 7.14 mm |
| 177 px find, the aim | 11.43 mm | 7.46 mm | 7.14 mm |
| Click square, 154 units | 62 px, 9.94 mm | **40 px, 6.49 mm** | 9 mm |
| Gap, 35 units | 14 px, 2.26 mm | **9 px, 1.47 mm** | 2 mm |
| Click square, 238 units | 95 px, 15.37 mm | **62 px, 10.02 mm** | 14 mm |

**The limit:** full screen passes. In a 1280 × 720 window, finds at the floor, click squares and gaps are all too small. The 177 px aim rescues the find, but not its click square. Zoom enlarges the find, but its square stays the same size. The game cannot reliably tell that it is on such a screen.

**OPEN: what should the game do?** We propose the first. None of these is chosen or tested:

- **A suggestion to use full screen (PROPOSED),** shown once in a window, in a message that the player can dismiss. Show it when the picture is under about 1,220 output px wide, or about 1,430 to cover click squares and gaps too. It costs least and blocks nobody. Players on larger screens would see it too.
- **The larger click setting.** It gives 10 mm squares there, but centers in the same row or column need to be at least 273 units apart, so fewer may fit. It does not make a find easier to see.
- **A larger stored width.** A 142 px find needs about 1,220 px. The click square and gap need about 1,430. The game cannot tell screens apart, so every scene would then pan on the 1366 × 768 laptop, even in full screen.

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

For each screen trial the scene brief names **one shape short side in mm and one click square for the whole scene**. On desktop and web the square is 154 picture units, or 238 for the larger setting. On phones it is in mm. Record both sizes with every result, including failures. The brief also gives the smallest find in source pixels and the narrowest picture width at which every check passes. A different size pair starts a new trial, never an exception for one awkward find.

**Design judgment:** The distances, the one-fifth cue, the 154-unit click square, the gap (35 units on desktop and web, 2 mm on phones), 2× zoom and sampling procedure are trial choices. The gap leaves an inactive strip for near misses without costing a full extra target width in a dense scene. No study here establishes 2 mm as optimal.

### 1. Set the viewing distance

At 70 and 50 cm the desktop viewing floors each subtend about 0.82° and the viewing aims about 1.02°. For another distance, multiply the trial size by the new distance divided by the original distance. At 90 cm the low-end desk trial becomes about 13 mm. At 70 cm on the laptop it becomes 10 mm (45 px), so check posture before relying on the closer trial. At full screen there, the 142 px art floor gives 40 px and misses that size. The 177 px aim gives 50 px and meets it.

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

- **Measure:** After scaling and safe insets, take the midpoint of the rectangle in check 2. If it falls outside the piece, use the nearest visible pixel on that piece and record the chosen point. Center a screen-aligned square there. The selection area includes the square and the visible object. Measure the shortest edge-to-edge gap between selection areas active **at the same time**. Include the trace, although it reacts only after the list is complete. Check the closed container first. If it opens in place, deactivate its opening target and check the contents against other live scene targets. If it opens a [container view](../design/gameplay/hidden-object-rules.md#the-container-view), check the contents there as the only find. Keep the entire selection area clear of Back to the scene and all other controls, including at the largest text size with 14 mm controls. In the scene the open container hides its contents and stays live until the find. Recheck its open shape, square, spacing and hint circle. It must cover no other find.
- **Pass:** The entire square fits. On desktop and web use 154 picture units, or 238 for the larger setting, for mouse and touch alike. Leave at least 35 units between simultaneous targets for different actions. On phones use the larger of the trial side (9 or 14 mm) and platform default above, and leave at least 2 mm, or 8 dp on Android if larger. Marks that all complete the same find, such as several footprints for one trace, may share space because the outcome is identical. Check their combined area against every other active target. Check Apple control padding separately.
- **If it fails:** Reframe, move the finds or separate their views. Never clip padding or let it take a neighbor's pixels. Record which trial failed.

**A larger setting needs its own placement check.** On desktop and web, two 154-unit squares with a 35-unit gap have centers 189 units apart sideways or up and down. At an angle, measure the shortest gap between the squares. It must still be at least 35 units. A diagonal center distance of 189 units does not guarantee that gap. In the aligned example, enlarging the squares to 238 units makes them overlap by 49 units. To keep the gap at 1× they need centers 273 units apart. Squares keep their screen size under zoom, so in the aligned 189-unit example the larger squares also fit with their gap from about 1.45× zoom. On phones, two 9 mm squares with a 2 mm gap have centers 11 mm apart, overlap by 3 mm at 14 mm, and need 16 mm. Do not promise the larger setting on a normal layout without rechecking the scene at both sizes.

**PROPOSED (Q-012):** Only live items in the current picture count, including an already open container that can still reopen its view. A tap inside a visible shape selects that live item. If no live shape contains the tap and several live tap areas contain it, the item with the nearest square center reacts. The scene must still pass the spacing check.

## Later mobile evidence and desktop comparisons

At 35, 42 and 70 cm, the low-end short sides of 5, 6 and 10 mm on phone, tablet and desk each subtend about 0.82°. Compare 6, 7.5 and 12.5 mm respectively (about 0.98°, 1.02° and 1.02°). The following earlier calculations use unrounded physical trials throughout, unlike the conservative source allowance above.

Apple's **Display** sections below supply native resolution and nominal pixels per inch (ppi). The last row is hypothetical. Assume landscape, square pixels and native output. Use actual on-screen dimensions after OS scaling, letterboxing and interface space, not texture pixels.

**RB-01 comparison:** The iPhone SE is a small physical stress case, not a typical Filipino phone. The low-cost Galaxy A07 tests fewer pixels per mm. Following RB-01, divide its diagonal pixel count by Samsung's nominal 6.7 inches for about 261.87 ppi. This is approximate: Samsung also lists 171.3 mm for the full rectangle, and cutouts reduce usable space. Check actual scaling before applying the Android control floor.

Multiply mm by ppi and divide by 25.4. Round each requirement **up** at the end. The visual columns use the low end of each trial. At 2× scene zoom the same artwork doubles in each dimension. **1× if inspection at 2×** shows only the arithmetic of doubling the same artwork. It is not a placement allowance in either picture. The 9 mm column only converts millimeters. On desktop and web the click square is now a share of the picture instead.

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

**PROPOSED:** No half-size budget applies in the scene or the container view. Check every live item at 1× where the player taps it, including both live shapes of a container. The signposted inspection is a separate 16:9 container view, reached by one tap on an openable container. At 1× there, the whole object must be visible, at least 5 mm across its short side on the smallest phone, with its own 9 mm selection area. Aim for 6 mm. Repeat the cue, contrast and sharpness checks at the actual fitted size. For a 3840 px source on the SE, the 5 mm trial needs 227 source px in the scene. The [container view](interface-direction.md#container-view-on-phones) needs 328 at 752 px wide with 9 mm controls and 497 at 496 px wide with 14 mm controls. Use the stricter result if one picture serves both. The earlier 10 to 12 finds plus a trace assumed an SE and 9 mm targets. That count does not carry over. The 14 mm phone scene remains OPEN for mobile only. Preserve layered originals for closer views or shorter lists later. Close views lose environmental context, so retain wider story views where needed.

**OPEN validation:** After permission, compare both visual trials on the smallest candidate devices at normal and enlarged text, with and without zoom. Ask players including people with low vision and limited dexterity to name a pointed-out object, then separately select a known one. Test a 14 mm selection option against 9 mm (238 against 154 units on desktop and web), varying which comes first across players. Record confusions, misses, neighbor hits and forced zoom by device, language and distance. Revise failures before treating any size as a minimum. No scene, hardware, player or accessibility result is claimed.
