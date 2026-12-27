# A clear view of the case

**Owner:** UI/UX Designer · Pre-production, 27 Dec 2026 · Section 25, topic 16 · Earlier version passed independent review. The container-view edits and revised count examples passed independent review with minor fixes, now applied. Everything here is still PROPOSED.

## For the project owner

**PROPOSED: use a mix.** Give players plain controls while they search. The trace is the key clue explained at the end of a level. Carry a distinctive mark from that reveal into the case file beside its explanation. This is meant to help players recognize the clue days later without adding distractions to the picture. You don’t need to choose an interface until there’s an art direction.

| [Three options](../planning/pre-production-plan.md) | What players see | Tradeoff |
|---|---|---|
| Controls that look like objects in the case | A page edge holds the list and a labeled tab opens the record. | The controls feel part of the investigation, but players may mistake a tab for a find. |
| Plain controls that stay out of the way | A solid search strip and a simple transcript. | Easy to enlarge and translate. A plain file may feel detached from the scenes, and your brief asks the interface to match the art. |
| A mix (recommended) | Exactly the same search strip as the plain option. The reveal and file share details from the scene art. | The link between discovery and record makes the mix preferable. It takes extra art review to keep both treatments consistent. |

**The main cost on a phone:** With one name visible, players leave the picture to see the rest. Stacking a second row below the small iPhone picture costs 42% of its area. On the longer Galaxy A07, two names fit beside the picture at standard size without shrinking it, before allowing for the camera cutout. Compare both arrangements before choosing. Screen size, languages and text accessibility remain open. Fall back to plain if decoration interferes with reading.

## For the people building it

**CONFIRMED:** Search, levels, cutscenes between levels and episodic cases ([D-003 to D-006](../management/decision-register.md)). **BRIEF:** Match the visual world of the art ([§19](../management/master-prompt.md)). **Everything below is PROPOSED**, using the [GDD](../design/game-design-document.md) and Gameplay's first-case drafts as working scenarios. Platforms, languages, gameplay, art and interface remain [OPEN](../management/open-questions.md) (Q-008, Q-009, Q-012, Q-014, Q-016). Filipino comes first in draft pairs. Players see one language at a time. Keep type, verbs and selection shapes consistent across the search and file. Defer materials and colors until art direction is chosen.

### From first launch to the next location

**Language check:** An AI review used dictionaries and published interfaces. Native Filipino speakers still need to check the wording in context, especially the trace question below. Never use “bakas” alone as an object name. Use “bakas ng paa” for footprints. A trace prompt always pairs the instruction with its actual question.

Follow the current gameplay rules’ arrival, search, trace question, explanation and completion states. After the find that ends the search or the trace question, show feedback for one second. Stop both clocks and ignore all input during that second. Nothing counts as a miss. Never carry a press into the next state. There is no time limit.

| Where and why | Main action (Filipino / English) | Destination and return |
|---|---|---|
| First launch: prepare before sound or motion | Wika / Language → Mga setting / Settings → Magsimula / Start | Show both language names in the picker. Offer comfort controls before the opening. Later launches show Magpatuloy / Resume with case, location and progress if a checkpoint exists. The spoken question in AX-30 comes before Language. While reading aloud is off and the player has not begun a first search, it also comes before Resume and when the player returns from another app or a locked phone. |
| Home: choose where to return | Home (same in Filipino) | Show Start for a new game, Resume for an unfinished checkpoint, Case file for a started case and Settings including Language. If Start would replace progress, ask first. Only the MVP adds Cases and replay. |
| Mga kaso / Cases: choose a story | Buksan ang kaso / Open case | A linear list shows Bago / New, Nasimulan na / In progress or Tapos na / Complete. Explain a lock in words. Open the selected summary, then Start or Resume. Back returns home. The proposed slice bypasses selection. |
| Opening or interlude: learn why to search | Susunod / Next | Finish or confirm skip → Arrive: short location and purpose → Magsimula / Start. Naglo-load… / Loading…: ignore repeated starts. On failure offer Subukang muli / Retry and Bumalik / Back to the last safe screen. |
| Search: find any listed object | Listahan / List → choose an entry → Hanapin / Look for it | Return to the same picture with that entry selected. Tap or click the object, not its name, to count it. Show Nahanap: 3 sa 10 / Found: 3 of 10 in the strip or full list. |
| Last listed find: understand what changed | Hanapin ang bakas. Ano ang naiwan dito? / Find the trace. What was left here? | Replace the list with the question and make Hint ready. List and the question field both open the full prompt with Hint and Back. Skip the question if the trace was found early. Save the level as complete when the close explanation opens. Magpatuloy / Continue adds the trace to the file once and starts the cutscene. |
| Record: recall the story | Mga tala ng kaso / Case file → Basahin / Read | From pause, Home with a save, or a completed case, read earned traces and summaries in order. Wala pang tala / No entries yet is a valid empty file. An early discovery is saved privately in level progress. Opening the file before completion shows only earlier entries, with no placeholder or spoiler. Back restores the caller. |
| Slice ending: see where the story would go | Susunod na lugar / Next location → Tapos na ang demo / End of demo | After the follow-up cutscene or its skip summary, the last location card ends the slice. Offer Home and Case file, never a button to an unbuilt level. Mark the slice finished without marking the whole case solved. |
| Resolution: leave or revisit | Tapos na ang kaso / Case complete → Mga kaso / Cases | Offer the file and, in the MVP, Ulitin ang antas / Replay level. Label replay throughout. Start at arrival with the same objects and trace. Continue after the explanation or exit returns to the originating screen without a cutscene. An unfinished replay has its own save. Offer Magpatuloy / Resume or Simulang muli / Start again. Finishing it or starting another removes that save. Never change main progress, unlocks or the file. |

### After a game update (PROPOSED)

**Arrive before Start.** Follow the [gameplay rule for updates](../design/gameplay/hidden-object-rules.md#when-an-update-changes-an-unfinished-level). An unfinished level restarts only if the update adds, removes or replaces an item, changes an item’s type, container or the entry it completes, or replaces the trace. Any other change, such as a moved or redrawn object, corrected text or a new list order, keeps all progress and shows no notice. A level is unfinished until its explanation opens, so this includes the trace question. An unfinished replay follows the same rule. When a level restarts, open it at Arrive instead of restoring the old search. If a restart is due, do not show the old count beside Resume. Put this notice after the location and purpose and before Magsimula / Start. Omit it only if the player had never pressed Start, because there was no search to lose.

> Na-update ang antas na ito, kaya magsisimula ulit ang paghahanap mo rito. Hindi mawawala ang progreso mo sa kaso. / This level was updated, so this search starts again. Your case progress is safe.

The Filipino notice above and the label below are drafts, unchecked by a native speaker. Mark the notice as waiting in the same save as the restarted search. An unfinished replay has its own mark. Clear it only when the player presses Start at Arrive. Going back, leaving the game, returning through Resume or installing another update all keep it waiting. Never dismiss it on a timer. Choosing Simulang muli / Start again for a replay removes its waiting notice with the old replay save.

Put the notice on a solid reading panel. At the largest text size (200%), wrap the full text. If the location, purpose and notice do not fit together, split them into pages with Nakaraan / Previous and Susunod / Next, so single taps reach every line. Show Start on the last page, in a separate row that never covers the message. In screen-reader order, put the location first, then the purpose, the notice and Start. Begin focus at the location, never on Start, because Start clears the notice. The game’s own read-aloud mode reads the notice on each arrival and lets the player repeat it.

**Case file label.** Beside the title of an entry whose trace was replaced after the player completed the level, show an outlined label, Na-update / Updated. At large sizes move it below the title. Include the label after the title in both screen-reader and game speech. Keep it across visits until the player opens that entry. Focusing the row or opening the file alone does not clear it. Seeing the new trace in the explanation or in a replay does not clear it either.

### Give the picture its own rectangle

After safe insets, compare bottom and side controls. Use whichever leaves the largest fitted picture while keeping [RB-03](object-size.md) targets, gaps and readable text. Never lay controls, names or captions over a live find. Keep the frame steady as labels change. Interrupt a hint ring where it would obscure a required shape. These are native-pixel examples for 9 mm targets, not supported device commitments.

```text
Phone   [ pan rail ][ picture 1088 × 612 ][ view controls ]
        [ chosen name + count ][ List ][ Hint ][ Menu ]
Tablet  [ full-width picture 2160 × 1215 ]
        [ paged names and count ][ Hint, Zoom, Pause ]
Desk    [ picture 4096 × 2304 ][ paged names, count, Hint, Zoom, Pause ]
```

**iPhone SE, 1334 × 750.** Keep RB-03's 1088 × 612 picture. These limits apply to the whole padded selection area, including opened contents, without cropping the art.

| Edge | Keep 26 px clear |
|---|---|
| Bottom | In the 138 px strip put 22 px above the 116 px controls. Keep the bottom 4 px of the picture free of targets. |
| Sides | Each 123 px margin holds a 116 px rail flush to the outer edge. Leave 19 px inside the picture clear (7 + 19 = 26). |
| Panning | Allow enough travel past the edges to bring every target fully clear of the controls. Check actual placement at every zoom. |

| Phone strip, unchanged while zoomed | Widths in px, left to right | Total including 26 px gaps |
|---|---|---:|
| Standard | Name and count 720, List 178, Hint 196, Menu 140 | 1312 |
| Enlarged or overflow | Name opens List 860, Hint / Show me / Show again 434, Menu on right rail | 1320 |

**Text size is OPEN.** The layout trials use [17 pt on iOS](https://developer.apple.com/design/human-interface-guidelines/accessibility), here 34 px, then 68 px. Pango widths below use FreeSans and DejaVu Sans regular. The review measured actual letter height from “b” to “g” at 32–33 and 65–66 px respectively. AX-08 asks for 4.6 mm letters by default on phone and tablet reading pages (about 59 px on the SE) and enlargement to 200%. The search strip default stays open if a setting reaches 4.6 mm, which the enlarged strip does. **No reading page here has been laid out at 200%.** Offer a separate strip-size choice at first launch. Larger type needs reflow and new measurements before acceptance.

| Test copy, not story canon | 34 px | 68 px |
|---|---:|---:|
| Punit na sobre ng liham | 345–406 | 684–808 |
| Torn letter envelope | 290–341 | 579–684 |
| Basag na side mirror | 303–354 | 607–707 |
| Broken side mirror | 268–313 | 537–628 |
| Ano ang naiwan dito? | 315–370 | 628–738 |
| What was left here? | 293–339 | 581–678 |

| SE field | Text and action |
|---|---|
| Standard | With 16 px padding each side, 688 px remain. Put count below name (82 px combined height). Tap the name for its description. List opens all entries. During the trace, use one line each for instruction and question. |
| Enlarged | 828 px remain for a single line up to 81 px tall. Tap the name to open List with the current row focused and the count visible. Present the paired trace prompt on a reading page first (up to 655 and 738 px on separate lines), then keep the question in the strip. Tapping it reopens the pair. Keep Hint one press away. Never show the instruction alone. |

Teach compact symbols before first use and give them accessible names. Menu opens Pause, including Settings. At 34 px, Listahan and Pahiwatig need up to 145 and 164 px. Use **Ipakita / Show me** for the outline and **Ipakita muli / Show again** to revisit it. On both standard phones put the repeat label on two lines (up to 82 px high on the SE and 76 on the A07). At 68 px, Show me needs up to 314 px and the repeat label up to 401 px, so reserve 402 text px throughout. Use digits for remaining seconds and keep full sentences on the list and in read-aloud feedback. If final copy overflows, reflow on a reading page with Hint still present. Aim for 4.5:1 text on solid fields and 3:1 meaningful boundaries. Pair shape with words for focus, selection and availability.

**SE stacked alternative only:** A second 116 px name row and 26 px gap leave 470 px high. A fitted 832 × 468 picture loses 42% of its area. The 5 mm trial needs 297 instead of 227 source pixels on a 3840 px source. Mark the choice by shape and words. Compare list visits, wrong hints and missed details with one and two names on each phone.

**Galaxy A07, 1600 × 720.** Assume 2 px/dp, 96 px controls (48 dp exceeds the 93 px physical trial) and 21 px gaps. Compare before safe insets, then refit. A 64 px loss of usable width alone removes the side layout’s advantage: 1600 − 64 − 464 = 1072.

| A07 layout | Space and controls |
|---|---|
| Standard, 32 px | A 464 px side column leaves **1136 × 639**, 12% more picture than bottom controls. After the gap and two 16 px margins, 411 px remain. The envelope needs up to 379 px, mirror 333 px and question 346 px. |
| Side rows | One 96 px name row, then Listahan / List (137 text px in 170 px) and Pahiwatig / Hint (188 px), 379 px including the gap. Below, three 96 px rows: Menu and a reserved return slot; Zoom in, Up, Full view; Left, Down, Right. Five rows and four gaps take 564 px. A second name brings it to 681 of 720 px with **no picture loss**. |
| Enlarged, 64 px | A 117 px bottom strip leaves **1072 × 603**. Name 800, List 220, Hint / Show me / Show again 410 and two gaps total 1472 px, which still fits after a 64 px cutout (1536 px). List shows the count: 12/12 measures 162–186 px, so with padding it needs up to 218 px. Show me needs up to 294 text px and the repeat label 377 of 378. Use a compact symbol for Menu only. Pahiwatig / Hint fits in words. The envelope needs up to 759 of 768 text px and the question 692. Use the paired prompt page. In the side margins stack four arrows on the left, and Zoom in, Full view, return and Menu on the right, each 96 px wide with 21 px gaps (447 px tall). |

**Full-list capacity before insets.** Reserve a header for the chosen entry and Hint, and a footer for Back, the count and paging. Put the introduction on its own first-use screen. Try two columns at standard size and one at enlarged size. The SE fits five 116 px rows with four gaps (684 px), leaving three rows of names: **6 standard or 3 enlarged**. The A07 fits six 96 px rows with five gaps (681 px), leaving four: **8 standard or 4 enlarged**. The standard counts use the 34 and 32 px trials. At AX-08’s 4.6 mm default, the envelope exceeds the SE’s 590 px column, so use one column: **3 names per page on the SE, still 8 on the A07**. Reduce capacity if copy wraps. Keep the chosen entry across pages.

**Tablet, 2160 × 1620.** Prefer bottom controls. A 2160 × 1215 picture has about 45% more area than RB-03's 1792 × 1008 side-column comparison. The 405 px below fit a gap and three rows of 94 px with 21 px gaps (345 px including the top gap). Use two rows for names and the third for actions. The low 6 mm trial needs 111 source pixels at full width. A description replaces the names, keeping actions available.

**Desk, 5120 × 2880.** Reserve a 1024 px column beside the centered 4096 × 2304 picture. Show several names with paging and the chosen item marked. Replace the name list in that column with the selected object’s description, full name, picture and Back. Whether the picture is a clear drawing or a silhouette is OPEN ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)). Keep Hint beside the selected target. Both wide layouts return to the same list page and focus. On phone, List and detail replace the picture and suspend scene input.

### Search with one finger or one mouse button

Use one finger or the main mouse button. A control accepts a press that starts and ends on it, regardless of movement in between. In the picture, use the **press start point** if movement stays below the limit (3 or 4.5 mm, OPEN). At or above the limit, treat it as a drag, never a miss. A second finger cancels either press without a miss. Controls take priority over the scene. A hold never repeats. Each press of Back or Escape takes the first applicable action: close a detail, close a list covering the picture, leave the container view, dismiss the visible offer of help, return to 1× if zoomed in, then pause search. Closing a page never changes the zoom beneath it. Provide visible equivalents. Never require hover, dragging, pinch or a timed double tap.

**Repeat guard.** For 0.5 seconds from a reaction, ignore taps on that item or control and anything replacing it in the same spot. Ignored taps never restart the interval. Pan arrows, list paging and volume steps are exempt only when the larger tap setting is off. With it on, the same guard covers all three (AX-19). No pause after rapid taps.

**One target everywhere.** Start on the first entry in the fixed phone list of 10–12 objects, with one separate trace. Teach “Pumili ng pangalan para makita ang paglalarawan. Para sa napili mo ang pahiwatig. / Choose a name to see its description. Hint follows your choice.” Opening B selects it. Back keeps B selected. Finding B selects the first remaining entry. Finding A leaves B selected. While a hint is active, lock its target and label it beside Hint even while previewing other entries. Never hint at the trace before the question.

**Two clocks on every device.** Recharge and the five-second wait run through the full list, descriptions and trace-question page. On phones, those pages suspend picture input. The 90-second offer counts only time when the picture accepts taps, including while reading beside a live picture on wider screens. In a container view, recharge and the five-second wait keep running and the 90-second count runs while the picture accepts taps. Suspending picture input freezes that count without resetting it. Pause, settings, the file, explanation, cutscenes and backgrounding freeze both clocks.

| Control or state | What the player sees and can do |
|---|---|
| List | Page with Nakaraan / Previous and Susunod / Next. Mark found rows with a check and Nahanap / Found. Reading a found row never retargets Hint. Show the full name, description and picture free. The description picture is a clear drawing or a silhouette ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research), OPEN). Give either a plain background and let the player enlarge it to at least 80% of the screen’s shorter side. A silhouette needs at least 3:1 contrast against that background. In a clear drawing, the parts that identify the object need at least 3:1 contrast with what touches them (AX-04). Mark a contained entry Nasa loob / Inside. |
| Silhouette | Show the silhouette until opened, including in the strip. Use a solid shape with at least 3:1 contrast against its background (AX-04). Tingnan ang pangalan / Reveal name is free. Keep the revealed name for the level. Read-aloud always gives the name. |
| Pahiwatig / Hint | Close any reading page, lock the chosen entry and mark the area with a scene circle or the container view’s edge lines. Start one 30-second recharge and a five-second wait. |
| During the wait | Maipapakita pagkatapos ng 5 s / Show in 5 s. Press the countdown to return to the circle. If the edge lines are showing, repeat the text with reading aloud on and leave the picture unchanged. Never queue a reveal, spend another hint or restart the wait. |
| Ipakita / Show me | After the wait, a fresh press outlines the target using the step-two view rule under Hint framing. |
| Ipakita muli / Show again | Press again to return to the outlined target after looking elsewhere, using the same step-two rule. Never collect by default. Finding the target ends the hint but not its recharge. |
| Recharging without a target | Handa pagkatapos ng 12 s / Ready in 12 s. Ignore presses without queuing them. At zero show Handa na / Ready. An active hint always takes priority. Walang paghihintay / No wait removes both waits but keeps the separate presses. Returning to Karaniwan / Standard leaves the next hint ready. |
| Offer of help | At 90 seconds wait for an available hint step and live picture, including in a container view. Change the Hint shape once. Show Kailangan ng tulong? / Need a hand? in the count line. Keep the count beside it on wide screens. On phones, show the count as 3/10 in the list footer, one press away via List or the enlarged SE name field. Where there is no count line, keep a distinct outline on Hint with the offer as its accessible prompt. A find, first opening of a container or accepted hint press dismisses the offer and resets the interval. Reopening a container does neither. Back from its view leaves the offer showing. Back in the scene or Hindi muna / Not now in Pause (Filipino pending language review) dismisses it without restarting the interval. Wrong taps, moving or zooming the view, paging and choosing entries do neither. Hide the offer while the list or a description covers the picture and restore it afterwards. Closing a description, even with Back, turning its pages, and stopping or repeating its speech do not dismiss the offer; with reading aloud on, the offer waits for the current text to finish and is then spoken. Never cover the picture, take focus or spend a hint. Offer only once per interval. |
| Buksan / Open | Open in place by default. After 0.5 seconds the contents become live and the container is spent. A hint points to the closed container first, then to the contents once open. Use a [container view](../design/gameplay/hidden-object-rules.md#the-container-view) only if at 1× on the smallest phone the object would extend outside the opening, be partly hidden by the container or measure under 5 mm on its short side. Try a larger object and a container opening toward the player first. Opening never counts as a find or miss. |
| Bumalik sa eksena / Back to the scene | Each opening replaces the scene with a separate 16:9 picture at 1×. Only there can the player find this object. Keep the chosen entry. List, descriptions and zoom still work. Closing those reading pages returns to this picture. Open and close with a cut or a fade in place, never a zoom. A hint always closes the view with a cut. Ignore picture taps for 0.5 seconds after opening or closing. For 0.5 seconds after opening, also ignore Back to the scene and Back. For 0.5 seconds after any close, also ignore Back. Both include the phone gesture and Escape. Return freely without collecting: the container stays drawn open and tappable until the find. In the scene, both hint steps point to that container even after a previous visit. |

**Hint framing.** Keep the scene’s position and zoom separate from the container view’s. Each opening counts as choosing 1× inside. Returning restores the scene’s framing. Keep the hint step across the change. For the object inside, step one replaces the circle with adjacent light and dark lines around the visible picture edge and “Nandito ito. / It is in here.” Keep both lines and text visible at every zoom until step two, even after the countdown ends. Do not move the picture on a countdown press. Step two outlines the object. An active outline transfers immediately to the object on opening and back to the container on leaving without it. For a target elsewhere, a hint press that shows a mark closes the view and shows the scene mark in the same press.

**Circles and outlines.** Step one in the scene keeps the current zoom. If the part of the circle inside the picture is not fully visible, center on it and zoom out only enough to show it. After a hint zooms out, one press of a separate return arrow restores the place and zoom the player last chose in that picture, never a view that a hint set, without ending the hint. The arrow lasts until the player uses it, moves or zooms the view, or presses Show me. Step two uses the zoom the player last chose, never one a hint set. If the whole outline is already in view at that zoom, nothing moves. Otherwise center on it and zoom out only if it does not fit, with the same return arrow. Never move because a timer ends. With reduced motion, cut instead of sliding.

**Zoom controls.** Keep Hint in place. Always reserve the return arrow’s space so no control moves when it appears. On the SE stack four 116 px square arrows with 26 px gaps (542 px tall, **centered on the picture**) on the left. On the right stack Palakihin / Zoom in (+), Buong larawan / Full view (1×) and the return arrow at the same size and spacing. With enlarged text add Menu (☰) as a fourth control. On the stacked two-name SE alternative put three controls per side and reserve space beside the second name for return and, at enlarged size, Menu. On the standard A07 reserve 96 px for return and a 21 px gap, leaving Menu the other 294 px of its row. At enlarged size use the right zoom rail for return and Menu. Larger screens use the action area.

At any intermediate scale, + goes to the trial maximum around the current center, 1× fits the whole picture, and arrows pan half the current viewport without changing scale. Clamp the last step and disable controls at limits. Drag, pinch and wheel are optional. No find requires zoom.

**OPEN:** Compare 2× and 3× maximum zoom. The 14 mm larger tap trial needs another layout: 180 px SE controls exceed the 116 px rails and the A07 grid needs 477 px where only 443 fit. Collecting by button needs owner approval. If enabled, replace Show again with **Buksan / Open** for a container, then **Kunin / Collect** for its contents, or **Kunin / Collect** directly for an outlined object or trace. For a container with a view, Open enters it, Collect finds the object there and leaving empty-handed restores Open. Ignore this button for one second after an outline appears, moves to the contents or moves back to the container. Each action requires its own press. If offscreen, the first press only returns to the mark. Keep the trace explanation. Make room for full action words rather than hiding them behind an icon.

### Container view on phones

**PROPOSED space check, 9 mm trial.** Use the same layout on every visit, independent of the scene’s layout. Reserve a top row for **Bumalik sa eksena / Back to the scene** and the step-one message. Never substitute the hint’s zoom-return arrow for this button. Keep the button available at every zoom. Below, center a 16:9 picture of the container alone. In the side margins put four pan arrows on the left and Zoom in, Full view, the reserved zoom-return slot and, at enlarged size, Menu on the right. Use two-by-two groups, not the scene’s tall stacks. Keep the edge lines outside the picture in the gap to the controls. On larger screens reserve the same worded button beside the message outside the picture.

| Phone and text size | Bumalik sa eksena, px | Back to the scene, px | Wider step-one message, px | Tallest text, px |
|---|---:|---:|---:|---:|
| SE, 34 px | 321 | 307 | 202 | 41 |
| SE, 68 px | 639 | 611 | 404 | 81 |
| A07, 32 px | 303 | 290 | 189 | 38 |
| A07, 64 px | 599 | 571 | 378 | 76 |

Pango measurements take the larger result from FreeSans and DejaVu Sans regular for each label, one language at a time. At 9 mm reserve 680 px for the button and 444 for the message, leaving 648 and 412 after 16 px padding per side. Both languages fit on one line at both sizes. The Filipino is unchecked by a native speaker. These are estimates of final fit, not device or final-font tests. The largest sizes here are the enlarged search controls, not the separate 200% reading pages.

- **SE:** With 116 px controls and 26 px gaps the top row uses 1150 px. Keep the corresponding SE bottom strip. Two rows and two gaps leave 466 px of height. A **752 × 423** picture leaves 291 px per side for a 258 px group and at least 26 px clearance.
- **A07:** With 96 px controls and 21 px gaps the top row uses 1145 px. At standard size use the SE standard bottom widths with 21 px gaps (1297 px total). At enlarged size keep the A07 bottom strip (1472 px). Two rows and two gaps leave 486 px of height. The two hint lines need 22 px, so the picture cannot use the full height. Even at 1536 px usable width, an **848 × 477** picture leaves 344 px per side for a 213 px group, and 25 px above and below.

**14 mm with enlarged text.** The 496 px and 672 px widths apply only to the container view; the scene layout with 14 mm controls remains OPEN on both phones. Keep the entire fitted picture free of controls at every zoom. Never float Back to the scene over the object. If space changes, refit before checking the object. The clear rectangles below also work at standard text size.

- **SE, 180 px controls:** Two stacked controls plus a 26 px gap need 386 px, more than the 338 px between rows after gaps. Instead put Zoom in and Full view at opposite ends of the top row, flanking a 380 px return button and the 444 px message (1262 px including three gaps). Break “Bumalik / sa eksena” and “Back to / the scene” at the indicated line breaks, without showing the slash. At 68 px the longest lines measure 342 and 333 px respectively in 348 px, and both labels fit in 162 of 180 px vertically. Center a **496 × 279 px** picture between two pan buttons on each side (1320 px including four gaps). Below, put the zoom-return arrow, a 524 px name opening List, a 368 px Hint and Menu (1330 px including three gaps). Wrap the name and repeat label at words. “Punit na sobre / ng liham” needs 489 of 492 text px, “Ipakita / muli” 232 of 336.
- **A07, 145 px controls:** Keep the 1145 px top row and 1472 px bottom row at both sizes, with Menu in the right group. Two rows and two 21 px gaps leave 388 px high. A **672 × 378 px** picture at 1536 px usable width leaves 432 px per side for 311 px groups, and 26 px above and below for the hint lines. The return labels still fit on one line.

Recheck after actual insets. At 1× the whole object must still pass [RB-03](object-size.md) in the smallest frame: at least 65 px on the SE or 52 px on the A07 across its short side, with the full 116 or 96 px selection square clear of controls. Check the larger square at full zoom too. Even at 1× a centered 180 or 145 px square fits the respective 14 mm frame. Check actual offsets and the whole visible shape separately. Enlarge the object in the artwork rather than requiring zoom.

**Phone screen reader and switch focus (PROPOSED).** On entry, focus Back to the scene with the open container’s name as context. For half a second after the view opens, ignore presses on it and on Back, including the phone gesture and Escape. Exclude the hidden scene from navigation. Treat the picture as one region for point selection, never a list of hidden targets. On manual return focus the scene region at the saved framing, not the hidden object. After a hint closes the view, focus the hint control in its new state. After a find focus the selected list entry in the strip, or the trace question or explanation heading if search ended. Move focus without activating anything. Never carry a switch press into the next screen.

### Feedback still works with sound off

| Event | Persistent or repeatable visual information | Optional sound direction |
|---|---|---|
| Correct | Show the found name and a check in the name field for one second, then restore the current hint target or advance state. If the check does not fit beside the name, show the name alone. Outline the object, leave a small check inside it and cross off its list row with a check. The temporary label never retargets Hint. | Short pencil stroke ending in a tap |
| Miss | A small ring at the tap fades within 0.5 seconds. No message, counter, penalty or pause. | Soft, blunt touch |
| Help | Broken circle in the scene or fixed edge lines and text inside a container view, then an outline of one light and one dark line, each at least 1 mm wide, for the target. Keep the selected entry in the strip. | One soft sweep for the area, then a tighter double touch for the outline |
| Container opens | Show contents in place or replace the scene with the open container and Back to the scene. The find count stays the same. A miss inside never closes the view. | Soft opening slide |
| Return without a find | Restore the scene with the container visibly open, unchecked and still active. Its object never appears in the scene. | Read aloud: announce the return before any hint message. |
| Find inside the view | Mark the object for one second. Stop both clocks, ignore all input and count no misses. Close automatically and put the small check inside the now inactive container in the scene. For the last listed find use this same second, then go straight to the trace question or, if found early, the explanation. | Read the found name first, then announce the return or, for the last find, the question or explanation instead. |
| Trace | If early, show a distinct mark and “May napansin ka. / You noticed something.” (Filipino pending language review). Save it without explaining it. Use Naitala na ang bakas / Trace recorded only when added to the file after the explanation. | Page lift and settle |
| Completion | Tapos na ang antas / Level complete with Continue after the explanation. Record once even if pressed twice. | Brief closing stamp |

**Read aloud on opening.** Say the container’s name and that it is open. For a separate view, add how to return. On returning from another app with the view still open, repeat the container name and how to return. Never give away the contents or their location in these announcements. Never hold the view open for speech or interrupt the found name when the view closes.

### Pause, read and recover

**Cutscenes.** Keep I-pause / Pause, Susunod / Next and Laktawan / Skip outside the picture. Reserve a solid caption band with speaker name and meaningful sound descriptions, subtitles on by default. Let players advance text themselves. Split long lines into pages at phrase breaks, never time out enlarged text. Pause freezes picture, sound and line. “Laktawan ang tagpong ito? / Skip this scene?” defaults to Bumalik / Back. Confirm once to save a summary in the file and go to the same destination as normal completion, including the ending.

**Settings (PROPOSED, including RB-10 options).** Offer before the first sound (except the spoken lines in AX-30, and reading aloud once it is on) or moving image, from Home and from Pause. Use a separate reading screen with four sections. Apply and remember changes immediately. Return to the same paused line or scene without losing progress when changing language.

| Section | Controls and effect |
|---|---|
| Reading | Wika / Language, Laki ng teksto / Text size, Laki ng teksto sa paghahanap / Search-strip text size, Mataas na kontrast / High contrast, Mga subtitle / Subtitles and Pagbasa nang malakas / Read aloud. Put the last switch on first launch too. Read focused labels and states, instructions, names and descriptions, feedback, hints, questions, dialogue and case notes in the selected language. Offer repeat and stop. Avoid reading countdowns every second. This does not make visual search playable without sight. |
| Help | Bilis ng pahiwatig / Hint speed and Mga alok ng tulong / Help offers. Turning off offers clears any invitation and suppresses later ones without disabling manual Hint. |
| Comfort | Pag-flash ng screen / Screen flashes can soften or remove already safe effects. **Exclude unsafe flashing in every setting**, including the default. Separately control Pag-alog ng screen / Screen shake, Biglang malakas na tunog / Sudden loud sounds and Bawasan ang paggalaw / Reduce motion. Reduce motion follows the device's own setting. It removes shake, parallax, animated zoom and sudden movement, and a cut or a fade in place replaces camera travel (AX-27). In the first playable slice, which has no separate switch for scene movement, it also stops all scene movement, such as rain, mist, swaying plants, smoke or a moving curtain. |
| Sound | Separate minus, value and plus controls for Musika / Music, Mga sound effect / Sound effects, Tunog ng paligid / Ambience, Boses / Voice if present, and Pagbasa nang malakas / Read aloud. Mono sends the combined sound to both ears. |

**Reading-page fit at the trial sizes.** Put the label above its control. Reserve 32 px per side before insets. Wrap the first list instruction at words and move the next sentence to another page if necessary.

| Example | Available width | Hint waits | Sudden sounds | First instruction |
|---|---:|---:|---:|---:|
| SE, 68 px | 1270 px | 1066 and 913 px | 889 px | 1720 px |
| A07, 64 px | 1536 px | 1000 and 858 px | 835 px | 1613 px |

At enlarged text show one setting at a time: two label lines, one control row and one Back/Previous/Next row. On the SE, 162 + 116 + 116 + two 26 px gaps = 446 px of 750. Keep focus on the setting after a value change. On wider screens stack as many complete rows as fit.

**Save and exit.** Pause or backgrounding suspends input and clocks. Checkpoint each find, opened container, hint step, story or level state change, pause, exit and move to the background. On pause offer Magpatuloy / Resume, the file, settings and I-save at lumabas / Save and exit to home. Show Sine-save / Saving, then Na-save na / Saved only on success. On Hindi na-save / Not saved, retain the previous good checkpoint and current session. Offer Retry or return to play. Require explicit confirmation to leave without saving.

**Unreadable save.** Offer Retry and Home. Check the previous checkpoint before offering a restart. If readable, show its progress and offer Resume without silently rolling back. For Simulang muli ang kasong ito / Start this case again, name the affected case and warn that restarting replaces its progress. Default to Bumalik / Back to cancel. Only explicit confirmation starts that case over. Keep the old checkpoint until a new save succeeds. Leave other cases and settings alone.

**Returning after a week.** Show the last earned summary, current objective and Resume. Unless [an update forces a restart](#after-a-game-update-proposed), on checkpoint load restore level state, location, spent items, list checks, chosen entry, revealed names, early trace, open containers, active hint target, step, time toward the help offer, whether it was dismissed, and both remaining waits. After the game closes, resume a search in the scene at 1× with descriptions and container views closed. Count 1× as the zoom the player last chose. A previously opened container with a view stays drawn open and tappable until its object is found. Restore any hint for that object on the container. Changing only how it opens in an update keeps progress: put the hint or check on the container for a separate view, or on the visible object if open in place. After pause or backgrounding with the session still in memory, keep the view open if it was open and preserve both framings. Resume cutscenes paused at the current line and return an interrupted explanation to that explanation. Never grant a duplicate find or skip a reveal on reload. Abrupt termination can restore only the last successful checkpoint.

**Review still needed:** Compare one and two names for memory load. Walk the last find with an early trace, muted skip, interrupted save and enlarged Filipino labels on the smallest proposed screen. Reconcile with RB-10, Gameplay and Art before choosing a direction. Only text metrics in substitute fonts and layout arithmetic have been checked. Final type, translation, reach, recognition, read-aloud support and actual save behavior remain unverified. At enlarged size, and during the trace question, the offer of help shows no words on screen. Test whether players notice it, or find a short label that fits. Accessibility recommends a clear drawing for the description. Joff’s choice remains OPEN (Q-029). Not yet designed here: the container view (space reserved, not drawn), the enlarged picture view (AX-04), a separate switch for sound captions (AX-14), the larger tap setting (AX-18), cutscene replay and text versions (AX-23), a repeatable lesson (AX-24), switches for scene movement and vibration (AX-25, AX-28), health and content notices (AX-29), turning on speech without reading (AX-30) and how a player using the game's own reading mode hears a control's name before pressing it.
