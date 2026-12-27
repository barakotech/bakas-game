# QA and playtesting plan

**Owner:** QA and Playtesting. **Version:** 0.15, 27 Dec 2026. **Phase:** pre-production. **Status:** version 0.4 passed independent review. In version 0.5, the local reader section passed with minor fixes and the QA review asked for text edits. Version 0.6 makes them, and reviewers have checked the changes. Version 0.7 adds tests for the proposed rule on game updates (QT-24 to QT-27). They passed independent review after fixes, which are included. Version 0.8 adds a person for the speech check in AX-30. A reviewer suggested most of its wording, and the Project Manager checked the finished edits. It also states that no planned round includes a blind player. Version 0.9 adds the expected result for hints with reduced motion (QT-17) and cites version 0.8 of the accessibility requirements. It also checks each character against their own reference sheet, checks how people look together (QT-40), and checks each subtitle's speaker name (QT-30). These changes passed independent review with minor fixes, now applied. Version 0.10 lets the picture in an object's description (AX-04) be a clear drawing or a silhouette, and updates the checks for AX-04 and AX-27. It passed independent review with minor fixes, which version 0.11 applies. Version 0.12 counts 10 listed objects in the slice instead of 12, and adds tests for the container view. It passed independent review with minor fixes, which version 0.13 applies. Version 0.14 makes QT-03 and QT-04 use the smallest picture size that any finished layout gives, and cites version 0.21 of Rules. The independent reviewer of that rule wrote these edits. Version 0.15 cites version 0.22 of Rules and explains "finished layout". The Project Manager checked both edits. Everything here is still `PROPOSED`.

**Only written checks can start now.** Everything else waits for a picture, a build, a real phone or people, and each of those needs Joff's permission first. Even checking one finished picture needs four people who have never seen it. Joff is the only person named on the team. The other roles are agents, and an agent cannot stand in for a player.

**The first thing we would test is the art,** because Joff put [art and asset design first](../management/decision-register.md#d-035-put-art-and-asset-design-first) (D-035). A slice with a drifting face or a contradictory room fails this plan, however well it plays.

This plan covers topic 23 of the pre-production proposal: what we test, when we can test it, what counts as a pass, and how we would find players and treat them fairly. **Everything here is PROPOSED.** Nothing is scheduled, nobody has been contacted, and no test has been run.

## What can be tested, and when

| Kind | What it can show | What it cannot show | What it needs | Status |
|---|---|---|---|---|
| **Document** | Rules that contradict each other, missing cases, wrong sums, story facts that disagree | Anything about a real picture, build or player | The drafts | **Can start now** |
| **Scene** | Whether the art is consistent, and whether objects exist, match their names, and are large and clear enough | Taps, timing, enjoyment | A finished picture ([Q-003](../management/open-questions.md#q-003-may-the-team-make-a-limited-set-of-test-images)). Recognition checks also need fresh human readers, their consent and Joff's permission to invite them | Blocked |
| **Automated** | Whether the rules, data and saves behave the same after every change | Whether a finger can hit an object, or whether a level is fair | Approved code and a data format | Blocked. The repository has no workflows, and this plan adds none |
| **Device** | Real size, touch, sound, speed, memory and interruptions | Whether players understand or enjoy it | A build and real phones | Blocked |
| **People** | Whether players find, understand, enjoy and can use the game | Why the code failed | Permission, consent, a human facilitator and a budget. All rounds except paper also need a build ([Q-004](../management/open-questions.md#for-joff-before-specific-work-starts) for the throwaway one) | Blocked |

Report the five kinds separately. A pass in one never counts as a pass in another.

## Assumptions

If one of these changes, the linked parts of the plan change with it.

1. Phones held sideways come first, Android before iPhone (Q-008, `OPEN`), as the [player research](../research/players-and-platforms.md) proposes.
2. The main audience is Filipino adults and teens, then mystery players elsewhere (Q-006, `OPEN`).
3. Text is in Filipino and English (Q-009, `OPEN`).
4. The rules come from five drafts: version 0.22 of the [hidden-object rules](../design/gameplay/hidden-object-rules.md) ("Rules" below), version 0.16 of the [level progression](../design/gameplay/level-progression.md), version 0.13 of the [accessibility requirements](../ui/accessibility.md) (`AX-` numbers), the [interface direction](../ui/interface-direction.md) and the [object-size study](../ui/object-size.md). **All five have passed independent review.** Their newest edits, on the container view, the note on believable containers, the 10-object count and the checks in every layout, passed with minor fixes, which the versions named here include. The edits on object pictures and reduced motion, and the first version of the container view in Rules, passed with minor fixes, which the versions named here include. Rules 0.8 and level progression 0.4 passed with minor fixes, and the versions named here include them. The later additions also passed with minor fixes, which the versions named here include: the text on game updates in Rules, and the lamplit kitchen example and the count of cutscene art in the level progression. All five are PROPOSED, because Joff has approved none of them.
5. The [slice](../planning/pre-production-plan.md#slice-and-mvp) is one level with 10 listed objects, one trace, one container and two cutscenes. It proposes two people on screen, with one as the alternative.

Until Joff approves a rule, a test against it is an **experiment** that reports what happened. It becomes pass or fail only after approval.

## Choices that change the expected results

The drafts now agree on most rules. These points remain, and each needs an answer before anyone writes the test that depends on it.

| Question | Where it stands | Who settles it |
|---|---|---|
| Does the picture zoom to 2× or 3×? | All drafts leave it `OPEN` until low-vision players compare them | A player test, then Art and the Technical Architect for picture size |
| How far may a finger move and still tap: 3 or 4.5 mm? | `OPEN` in Rules and AX-19 | Round 2 |
| Can the hint button collect the object? | All drafts propose a setting, off by default | Joff |
| What picture does an object's description show? This is not about list entries that show a silhouette instead of a name | `OPEN`. AX-04: a clear drawing if Joff chooses it, otherwise a silhouette; either can be enlarged. The accessibility page [recommends](../ui/accessibility.md#decisions-this-needs) the clear drawing | Joff ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)) |
| How large is the default text beside the picture? | `OPEN` in AX-08 and the interface draft | UI/UX, Accessibility |
| What happens to a damaged save? | The interface draft proposes Retry, Home or a confirmed fresh start | Technical Architect, UI/UX |

The [design document](../design/game-design-document.md#one-level), Rules and this plan all use *10 to 12* listed objects for a level, and the slice has 10. That range assumes a phone as small as the iPhone SE is supported (Q-008, `OPEN`).

## Test cases

Numbers in *italics* come from a draft and will change with it. `QT-` numbers identify test cases in this plan.

### Visual quality and consistency

An independent reviewer opens the actual files side by side. The person or agent who made an image never judges it. For each feature the reviewer records **match, mismatch, planned occlusion or unclear**. A mismatch fails, and so does an essential feature marked unclear. This follows the [consistency strategy](../art/consistency-strategy.md).

**The Visual Consistency Reviewer judges QT-40 to QT-42, with the Character Continuity Specialist on QT-40. For QT-42, the Creative Quality Director chooses a second reviewer who did not make the image. The director settles disagreements, so cannot be that reviewer. QA runs QT-44 with two people.** If the two judges of QT-40 disagree, the Creative Quality Director decides and writes down why. Before an image is made, the Art Director lists each feature, what may change and the tolerance. For each picture that shows people together, the list includes the expected range for their relative height, worked out from the sheets' shared scale, their poses and their distance from the camera. If a pose or crop hides it, record it as not tested.

| ID | Kind | Test | Expected result |
|---|---|---|---|
| QT-40 | Scene | **Characters.** First use the cutscene's shot list to name every figure. Then compare every appearance of each person with that person's own approved reference sheet: face, hair, build, clothing, distinguishing marks and their left or right side. Record a separate result for each person. **Where people appear together, judge the assembled picture as the player will see it, not only the separate drawings.** Record one more result for the group: their relative height against the expected range for that shot, whether light and style match, and whether any feature has moved from one person to another | Every figure is the person the shot list names. Every feature of each person matches wherever they appear, across the angles and light used. People shown together are within the expected height range and match in light and style, and none has another's features. Any mismatch, in one person or in the group, fails the test |
| QT-41 | Scene | **Place.** Compare the searchable scene with the cutscene view of the same place: layout, props, openings and light direction. If a container has its own view, also compare that picture with the open container in the scene | Every feature matches, or the brief gives a story reason for the change |
| QT-42 | Scene | **Defects.** Check every image against the list in section 16.3 of the [master prompt](../management/master-prompt.md): identity drift, mixed styles, anatomy, scale, light, perspective, space, history, culture, artifacts, generic AI look, unreadable objects and uneven quality | None present. The Visual Consistency Reviewer and the second reviewer check separately, and mark the place and reason for each defect. If they disagree, the Creative Quality Director decides and writes down why |
| QT-43 | Scene | **Region and period.** The Cultural Authenticity and Historical Accuracy Reviewers compare each object, building and costume with dated sources for the chosen place | Every item matches a dated source for the chosen place in its visible details. One with no source, or that differs from it, fails |
| QT-44 | Device | **On the phone.** View every scene, container view and cutscene on each test phone at 1× and at full zoom | At 35 cm, two people each compare the phone with the approved picture. Neither sees blur, banding or compression marks, and both can point to every find at half brightness |

**We do not yet know that an agent can do QT-40 and QT-41 reliably across camera angles.** Our only trial used pairs from one angle ([Q-022](../management/open-questions.md#for-the-team-before-or-during-stage-3)). It did not test whether an agent can judge the relative height of two people. Until that is answered, a named person who did not make the images must confirm both results before the slice is accepted. **Who that is remains `OPEN`.**

**If the slice shows a second person in only one cutscene, passing says little about whether that person stays consistent across a whole case.**

### Finding and tapping objects

**A container opens in one of two ways, and the scene brief says which.** Normally it opens in place, and its object appears in the scene. If the object would be partly hidden or too small there, the container opens a **container view**: a separate, larger picture with a "Back to the scene" control. The search continues inside it. It is not the **trace's close view**, which explains the trace after the search. The slice has one container, so it can test only one of the two ways.

**A finished layout** is one that the [interface direction](../ui/interface-direction.md) plans to use and gives with sizes. An alternative, such as the stacked layout on the iPhone SE, counts only if it is chosen. The scene layout with 14 mm controls is still `OPEN`, so it does not count yet.

| ID | Kind | Test | Expected result |
|---|---|---|---|
| QT-01 | Scene | **Unnamed check, always first.** Point to each find and ask **two fresh readers** what it is. For an object inside a container, show the picture with the container open, or its container view if it has one | Neither misses one. **A miss is not giving an accepted name, or not pointing out the identifying cue.** The Scene Designer writes the accepted names and the cue beforehand, for example "slipper, sandal or *tsinelas*, by its strap" |
| QT-02 | Scene | **Named check.** Give **two other fresh readers** the list and no positions, at phone size without zoom or hints. For the trace, give only its question. For an object inside a container, show the picture with the container open, or its container view, once the reader points to the container. Not finding the container counts as missing the object. Stop when they give up or after 15 minutes, then show what they missed | Neither misses one. **A miss is not finding the object, or calling it not visible or misnamed** |
| QT-03 | Scene | Measure size, contrast, grayscale and color-blind views as the [object-size study](../ui/object-size.md#proposed-checks-for-a-scene-brief) describes. Use the smallest size that any finished layout gives the picture on the smallest supported phone. For a container view, measure the object in that view at 1×, and measure the container in the scene both closed and open. Compare the scene with the brief's reason for using a view | Every find and closed container passes. An object in a container that opens in place lies fully inside the opening, and the open container covers no other find. **With a container view,** the object is whole and at least *5 mm* across its short side in the view, and nothing else there fits a listed name. In the scene, the open container also passes, shows nothing of its object and covers no other find. The brief's measurement shows that the object would be partly hidden or under *5 mm* in the scene |
| QT-04 | Automated | Check the level data against Rules, "Requirements for every scene": *10 to 12* objects, one trace, at most *2* containers, *1 to 4* finds in each of six parts, at least *2* finds at each depth, one prop for every *2* objects, squares inside the picture, gaps of *2 mm*. Each hint circle is at least *28%* of picture width and holds the target's whole selection area, with its centre outside that area. For each container view, check that the object's area lies inside the picture and clear of "Back to the scene". In the scene, check the size, gaps, overlaps and hint circle for the container's closed shape and again for its open shape. Use the smallest size that any finished layout gives the picture on the smallest supported phone | Every rule passes at 9 mm at the starting zoom. If the game offers the 14 mm setting, sizes and gaps also pass at 14 mm at full zoom, and hint circles pass at the largest area |
| QT-05 | Automated | For every item, tap the centre, just inside each edge, just outside each edge and the middle of each gap. Repeat at 1×, at full zoom, and with the view moved past the picture's edge. Repeat inside each container view, and there also tap where the scene's own items would be. Then return and tap the open container, before and after its object is found | Inside reacts and outside does not. In a container view, only what is in it reacts, and a wrong tap never closes it. In the scene, the open container opens its view again until its object is found, and then does nothing. If two larger areas overlap, a visible shape wins first, then the nearest centre |
| QT-06 | Scene, Device | Draw the tap areas over the final picture and each container view, then over the running game on each test phone. For a container view, repeat at the largest text size with the larger tap setting on | "Back to the scene" covers no part of the object's tap area, and the object can be tapped without zooming. No area is more than **1 mm** from where the brief puts it (our judgment: half the proposed gap). QT-05 cannot catch this, because it trusts the data |
| QT-07 | Automated, Device | Move just under and just over the tap limit; add a second finger; tap a found object and a control; tap one item three times, and two different items, within *half a second*; tap a container that opens in place, then its contents before and after *half a second*; with a container view, tap a live item just before and just after *half a second* from the view opening, from returning and from the view closing after a find. Press "Back to the scene" just before and just after *half a second* from the view opening, then open the view again and do the same with Back. Close the view with Back, and press Back again just before and just after *half a second*, once with the offer of help showing. Press a move button three times quickly, with the larger tap setting off and then on | One result per tap, as Rules 2 and 5 say. Repeats in the same place do nothing, and two separate finds both count. For *half a second* after a container view opens or closes, taps on the picture do nothing and are not wrong taps. Within *half a second* of the view opening, "Back to the scene" and Back do nothing, and the view stays open. A second Back within *half a second* of the view closing also does nothing, so an offer of help stays. After that, Back works normally. The view moves three times with the setting off. With it on, presses within *half a second* of a move do nothing |
| QT-08 | People | Ask players to tap a known object at 9 mm and at 14 mm, half starting with each | An experiment. Report misses and neighbor hits per person |
| QT-09 | People | **Blind tapping** (`OPEN` in Rules 7). Watch for ten or more wrong taps in a row within 20 seconds (our definition) | An experiment. Report how many people do it, and whether they were stuck or skipping the search |

**A scene needs four readers: two for QT-01 and two more for QT-02.** A fresh reader has not seen the place, its layout or its list. The first check points at every hidden object, so the same person's search would only test memory. The four may read other new places, but not a changed version of one they have seen.

**One miss leads to a second look, not a failure.** If one reader misses an object, two new readers repeat that check on the unchanged picture, and it fails if either misses it. If both readers miss it, it fails at once. After repairs, two new readers repeat the failed check on all repaired objects together. If a repair changes both how an object looks and where it is, repeat both checks with different people.

This is fairer to good scenes and lets a few more weak objects through. By our calculation, an object that half of all readers miss would pass one check about 38% of the time. Rounds 2 and 3 are the backstop.

An agent may screen a picture before people see it. Its answers are reported as a screen, never as a reader.

### Hints and timing

Automated timing tests use a simulated clock, so they can check both sides of each limit exactly.

| ID | Kind | Test | Expected result |
|---|---|---|---|
| QT-10 | Automated | Press just before and just after the *30-second* recharge and the *5-second* pause | Not ready before, ready after. An early press is never saved for later. During the pause, it brings the circle back into view |
| QT-11 | Automated | During a recharge, spend time in each screen, including a container view | **The recharge and pause keep running in the list, descriptions and container views.** They stop in the pause menu, settings, case file, the trace's close view and cutscenes, during the *1-second* change between states, during the *1 second* after a find in a container view, and in the background |
| QT-12 | Automated | Choose an entry and close its description, then ask for a hint. Try to change the choice during the hint. Find another object, then the target, then open a hinted container. **With a container view,** ask for a hint on its object from the scene, and open the view once while the circle shows and once while the outline shows. Return without the object each time. Then ask from inside the view, and press again during the pause, with reading aloud off and then on. Last, from inside the view, use both steps for something else, and open the view again between them. Also press while no hint is ready | The hint follows the chosen entry, which stays chosen when its description closes and is locked during the hint. After its find, the first unfound entry is chosen. For a closed container, the circle and outline mark the container. If it opens in place, the outline then moves to the object. **With a container view,** the scene always marks the container, even if it was opened before. Inside the view, step one is a line around the visible picture with "It is in here.", which stays until step two outlines the object. Opening the view or returning keeps the step, and the mark moves between the container and the object. A press during the pause changes nothing there, except that reading aloud repeats "It is in here." If the target is somewhere else, a press that shows a mark closes the view and marks the target in the scene at once. A press while no hint is ready leaves the view open |
| QT-13 | Automated | Switch to No wait during a recharge, during a pause and with a hint in use, then switch back | Matches point 8 of [How hints work](../design/game-design-document.md#how-hints-work). The two separate presses remain |
| QT-14 | Automated | Finish every level using only hints, in list order | No dead end. Recharge waits total *4.5 minutes* for 10 objects and *5.5 minutes* for 12 |
| QT-15 | Automated | Reach *90 seconds* without progress with a hint ready, and again with none ready. Repeat after 60 seconds of searching and 60 of reading the entry already chosen. With the offer showing, tap wrongly, move the view, choose an entry and close its description, then press Back. In a second run, dismiss it with "Not now" in Pause. Also open the list and a description while the offer shows, and let it come due while text is being read aloud. **With a container view,** let the offer come due inside it, press Back there, and open the same view again. In another run, open the view again just before the offer is due | One offer, only when a hint or its second step is ready, and never over the list or a description. Where reading replaces the picture, the count freezes, so the offer comes after about 30 more seconds of searching. Where the picture stays live, the count continues. Only Back, "Not now" in Pause, a find, a newly opened container or a hint press dismisses the offer. Closing a description with Back does not. Back in a container view returns to the scene and leaves the offer showing. The count runs inside the view, and opening a view again neither restarts it nor dismisses the offer. The offer hides while the list or a description covers the picture, then returns. With reading aloud on, it waits for the current text to finish. Once dismissed, it returns only after a find, a newly opened container or a hint press has restarted the count. A setting turns it off |
| QT-16 | People | Watch whether players **search the circle:** between the two presses, they tap or name at least one thing inside it. Time how long they sit idle | An experiment. Count **people**, not presses, because one person may press many times. Leave out hints asked for inside a container view, because step one there marks the whole picture and gives no circle to search |
| QT-17 | Automated, Device | Zoom in at each corner, then use both hint steps for every object. Repeat after pressing the return control, after changing the zoom during step one, and with reduced motion, once from the device's setting and once with only the game's own setting on. **With a container view,** set different zooms in the scene and the view, and use both steps in the view at full zoom in each corner. Then return, and open the view again. Film the view opening, closing and being closed by a hint, with reduced motion off and then on | Step one brings the circle into view and zooms out only as far as needed. One press of the return control restores the place and zoom the player last chose. Step two uses the zoom the player last chose, and zooms out only if the mark does not fit. Nothing moves without a press. With reduced motion, each of these moves, including zooming out and returning, is an instant cut with no slide, animated zoom or fade. **In a container view,** step one moves nothing, and its line stays in sight at every zoom and place. Zooming in the view never changes the scene, which keeps its place and zoom on return unless a hint press moves it. Each time the view opens, it starts at 1×. It opens and closes with a cut or a fade in place, and with a cut when a hint closes it. The picture never zooms into the container |
| QT-18 | Automated | Run a level with the collect setting off, then on, if Joff approves it. With it on and a container view, open the view with the button, return without collecting, and press again just before and just after *1 second*. Then outline an object in the scene, open the view and press the button | Off: no number of presses opens or collects anything. On: the button does nothing for *1 second* after each mark, and a container needs one press to open and another to collect. With a container view, returning without the object changes the button back to "Open", and the *1 second* starts again. After "Collect", the view closes by itself. If the target is outside the view, the press closes the view, shows the mark and collects nothing. |
| QT-19 | Automated | Open a silhouette entry, close it and leave the level | The name stays on screen and in the list after returning |

### Progression and saves

| ID | Kind | Test | Expected result |
|---|---|---|---|
| QT-20 | Automated | Finish a level with the trace found first, in the middle, just before the last object, and after it. With a container view, also make its object the last find, once with the trace already found and once without. In another run, find it earlier | Each path reaches Understand once, then Done. A find in a container view is marked for *1 second*, while no tap or button does anything. The view then closes by itself, and the container shows the check mark in the scene. If that was the last object, the view closes straight into Ask, or into Understand if the trace is already found, with no second wait |
| QT-21 | Automated | Quit in Understand, during the cutscene and after it. Then replay the level, quit halfway and return | The next level is open in all three. A replay plays no cutscene, keeps its own save and returns to where it started. It changes no level in progress, unlock or case file entry |
| QT-22 | Automated, Device | Force the game to close after every action that saves, during the *1-second* change between states, while a container opens, and while a save is being written. With a container view, also force a close with the view open, with and without a hint in use, and during the *1 second* after its object is found | The game returns to the last finished action: finds, open containers, chosen entry, revealed names, hint target and step, both waits, time toward the offer of help and whether it was dismissed. Nothing older is lost. If the last listed object or the trace was just found, the level resumes in Ask or Understand, never in a finished search. If a container view was open, the game returns to the scene at 1× with the view closed. The container is drawn open and opens its view again, unless its object was found |
| QT-23 | Automated | Load a damaged save, a missing one and one in an older save format, including one for a level whose items have since changed; save with storage full | `OPEN`. Compared with the interface draft: offer Retry, Home or a confirmed fresh start, keep the last good save until a new one succeeds, and leave other cases alone. QT-26 and QT-27 cover a level that an update changed, whatever the save format |
| QT-24 | Device | Take a call, lock the phone, change its clock during a recharge, let the system close the game. If there is a container view, do each of these with it open. Then, over an unfinished level, install one update with a small change and one with a large change (rule `PROPOSED`) | Without an update: if the game stayed in memory, it is as the player left it, with any container view still open. If the system closed it, same as QT-22. Changing the clock never shortens a recharge. After an update: the results in QT-26 and QT-27 |
| QT-25 | Document, Scene | **Before an update ships** (rule `PROPOSED`), a person who did not make it compares each changed level with the last released version, in pictures and in the text of every language. They start from the checker's list of every redrawn scene and every item whose name, shape, cue or trace text changed. The list is a starting point, not a limit. A program compares every new ID with all IDs ever released | Every object that is now a different thing, and every trace that now tells the player something different, has a new ID. Everything that is still the same thing keeps its ID. No ID from any earlier release is reused for something else. Each level that will restart is listed, with the reason it was broken or unfair enough to need it. If a trace was replaced, later levels, cutscenes and the ending still agree with it. If the place returns in another level, no object is asked for twice. No level was added, removed or reordered, because the rule does not cover that. QT-26 and QT-27 cannot catch these mistakes, because the game compares IDs, not meanings |
| QT-26 | Automated | **An update that keeps progress** (rule `PROPOSED`). Use test levels, two of which show the same place. Prepare three saves. **A:** left 3 seconds after a hint press, with finds, an open container, an early trace and a revealed name. **B:** like A, but left after the offer of help was dismissed with the hint still in use. **C:** in Ask, with a hint showing its outline. Test each as an unfinished level and as an unfinished replay. From A, make each change in its own update: move an item, redraw it, change its tap area or hint circle, reorder the list so that the chosen entry and a found object change places, correct a name, text or translation, add or remove an unlisted prop. **Also change how a container opens,** from in place to a container view and back the other way. Do each with the container closed, with it open and its object unfound, and with its object found. While the object is unfound, repeat with a hint on it, at each step. Change a found object once and the hint's target once. From B and C, move the hint's target. From A, also add an object in one update and remove it in the next, before opening the level | Nothing restarts and no message appears. Everything listed in QT-22 stays with the same item. The hint keeps its step and both waits, and whatever it was showing, the circle or the outline, appears at the new position. Corrected names and texts show. **After a change in how a container opens,** its object is reached in the new way. If the object is unfound, an open container that now has a view reacts again, and one that now opens in place does not, because its object is live in the scene. A hint marks the container if it has a view or is still closed, and otherwise the object. A found object stays found, and its check mark is on the container if it has a view, and otherwise on the object |
| QT-27 | Automated | **An update that restarts a level** (rule `PROPOSED`). Use the saves from QT-26. From A, make each change in its own update: add, remove or replace an object or a container, change an object's type, its container or the entry it completes, replace the trace. Where the change allows it, use a found object once and an unfound one once. From B and C, and from a level where the player has not pressed Start, add an object. From C and from a level left in Understand, replace the trace. From A, also install two large changes and then a small one before opening the level. After each restart, press Start, make one find, close the game and reopen the level. **Then test the message:** force the game to close after every save during a restart, and while one is being written, then reopen it. Next, after a restart, leave at Arrive without pressing Start, close the game and reopen it. Repeat with a small update, and with a large one, installed before reopening. Then press Start, and install another large update before making a find. Do all this for an unfinished level and for an unfinished replay. With both messages waiting, press Start first in the level in one run and first in the replay in another. In a third run, choose Start again for the replay. **Then test the case file:** finish one level and leave another in Understand, opening neither entry. Look for the mark with no update, then after an update that only corrects both trace texts and adds an object to both levels. Next, replace both traces. Reopen the level left in Understand, see the new explanation, press Continue and look for the mark. Look for it on the finished level, replay that level to the end and look again. Open one entry, close and reopen the game, and check both entries. Last, replace the trace of the opened entry again and look once more | Only the unfinished search in the changed level restarts, even if another level shows the same place. It opens at Arrive with no cutscene. Finds, opened containers, the early trace, the chosen entry, revealed names, the hint and both waits, the time toward the offer of help and its dismissal are all cleared. Search begins with the first entry chosen, a hint ready and the full *90 seconds* before an offer. Several updates before the level is opened cause one restart and one message. On reopening after a find, the find is still there and nothing restarts again. **The message** says why, and that the case is safe. It shows each time until the player presses Start, even after a forced close, then never again for that restart. A later restart shows it again, even if the player had found nothing. Pressing Start in the replay does not clear the message in the level, or the reverse. It is left out only if the player had never pressed Start, so no search was lost, or if they chose Start again for the replay. That choice does not clear a message waiting in the level. **Always kept:** completed levels, unlocks, settings and unfinished searches in other levels. A level left in Understand stays complete and shows the new explanation. The case file keeps its entries and shows the new trace for every completed level. **The "updated" mark** never appears without a replaced trace, even on an entry the player has not opened. After a trace is replaced, the mark stays until the player opens that entry in the case file. Reopening Understand, pressing Continue or finishing a replay does not clear it. Opening one entry does not clear another's mark. Once cleared, the mark stays away after the game is reopened, and returns only if that trace is replaced again |
| QT-28 | Automated, Device | **Containers read aloud.** With reading aloud on, open a container that opens in place. With a container view: open it, return without the object, let a hint close it, find its object, and find it as the last object. Also switch to another app with the view open, and come back | In place, the game says the container's name and that it is open. A view opens with the container's name, that it is open and how to return. Coming back from another app gives a short reminder of the name and how to return. **None of these says what is inside or where.** On returning to the scene, the game says so, and then gives the hint's message if a hint closed the view. After a find, it says the object's name first. After the last find, the question or explanation follows instead of the message about returning. The view never waits for speech, and closing it never cuts off the object's name |

**Who does QT-25 is `OPEN`. We propose Joff, or one person he names.** Asking for or approving a change does not count as making it. First, an agent that did not make the change puts the old and new pictures and texts side by side, and asks in plain words whether each is still the same thing. The person decides. If Joff made the change himself and nobody else can check it, an independent agent reviews it, he checks it again, and the release report says that no second person did.

### Cutscenes, story and language

The Story Orchestrator supplies a **fact list** for each case: every fact, and the first level where the player may know it. That turns "no contradiction" into a check two people would answer the same way.

| ID | Kind | Test | Expected result |
|---|---|---|---|
| QT-30 | Document | Compare each script, trace, summary and case file entry with the fact list. Compare each subtitle's speaker name with the script, in each language | Every fact matches, and none appears before its level. Every subtitle names the right speaker |
| QT-31 | Document | A reviewer who has seen nothing else reads only the summaries, then answers one question for each fact that the next level needs | Every answer matches the fact list |
| QT-32 | Automated | Check that every spoken line has a named subtitle in each language, within *40 characters a line and two lines*, and that every cutscene has a summary | Nothing missing or too long |
| QT-33 | Automated, Device | Pause and skip at the start, middle and last second. Then skip every cutscene in a case | The next level always opens, sound stops, and the summary is saved |
| QT-34 | People | In round 4, ask **four** of the players to skip every cutscene, then ask them the same story questions as the others | If two or more miss the same question, rewrite that summary |
| QT-35 | People | **Two native Filipino speakers** outside the team read all Filipino text and mark anything unnatural or unclear | Every marked line is rewritten, or a third native speaker accepts it. An agent's language check does not count |

### Accessibility

The [accessibility draft](../ui/accessibility.md#launch-requirements) gives a check for each of its 30 launch requirements, so this plan does not repeat them. This table shows where each is checked first.

| Kind | Requirements |
|---|---|
| Scene | AX-01, 02, 05, 10 |
| Automated | AX-07, 09, 13, 19, 20, 22 |
| Device | AX-03, 04, 06, 08, 12, 15, 16, 17, 18, 21, 25, 26, 27, 28, 29, 30 |
| People | AX-11, 14, 23, 24 |

AX-04 also needs new readers (below), AX-06 needs two people to compare where the circle points, and AX-30 needs one person who has not seen the first screens. **That one person's result could be luck,** and a sighted person with a covered screen cannot show how blind players would do.

**AX-04 is checked whichever picture Joff chooses.** First measure the enlarged picture, and check that it sits on a plain background and is not a crop from the scene. Then measure contrast, which must be at least 3:1 for the identifying parts of a clear drawing and for every silhouette. Silhouettes in list entries count too, but the slice has none, so that part starts with the MVP. Then a reader names each object:

- **Clear drawing:** they see the picture alone, with every part below 3:1 masked.
- **Silhouette:** they see the shape and the description, with every accepted name covered, including inside the text. The description must say in words what the shape cannot show.

The answer passes if it is one of the accepted names in the scene brief. After a miss, change the picture or the words and ask someone new.

One reader's answer could be luck. This check also does not compare the two kinds of picture, because readers see the description only with a silhouette. It cannot settle Q-029.

**These readers are not priced and not part of Q-028. Joff would decide on them with the other [small checks](#what-joff-would-need-to-decide).** The check needs at least one new reader for each launch language, whichever picture Joff chooses, and a new one after each miss. A reader did not draw the picture and has not seen the scene or the object list, so paper test players and scene readers who have seen either cannot do it. AX-04 readers cannot do a scene check on the same objects afterwards. Nobody may be contacted without Joff's permission. The check can only happen once pictures exist, so it blocks nothing now. It does block acceptance of the slice, because item 7 of the [criteria](#proposed-criteria-for-accepting-the-slice) requires AX-04.

**AX-27 is checked twice:** once with the device's reduced-motion setting on, and once with that off and only the game's own setting on. In the slice, all scene movement must also stop, such as rain, mist, swaying plants, smoke or a moving curtain, because it has no separate switch (AX-25). Once that switch exists, scene movement does not count in this check.

**Passing these checks does not show that disabled players can play.** Only disabled players can show that, so rounds 2 and 3 below include them.

**A clean flash report is not enough for AX-26.** That rule bans more than three flashes in any second, at any size, and automatic tools miss small ones. So each recording gets both of the draft's [flash checks](../ui/accessibility.md#flash-testing-needs-two-checks):

1. **Automatic.** Record every cutscene and effect at full frame rate and run EA's free [IRIS](https://github.com/electronicarts/IRIS). Its [settings](https://github.com/electronicarts/IRIS/blob/6b901dee2a3c9f1f22f2ac3848154e9dc8853f48/config/appsettings.json) check flashes and stripes, but only those covering a quarter of the picture. Lowering that setting helps little, because IRIS averages brightness over the whole frame. A warning goes to the second check.
2. **By hand.** List everything that changes brightness. Step through the recording frame by frame and sample the changing area itself. Then measure striped areas in stills of every scene, container view and cutscene, at the starting zoom and at full zoom.

**A recording fails if any of these is true:** IRIS reports a failure, an extended failure or a pattern failure; the busiest second has more than *three* flashes; flicker lasts longer than *five seconds*; or bold stripes fill *a fifth* of the screen. That is an S1 defect. Nobody outside the test plays the build until a new recording passes.

**An outside flash test charges for each recording and may charge again after a fix.** [OnlineFlashTest](https://www.onlineflashtest.com/RateCard.aspx) and [HardingTest.com](https://hardingtest.com/pricing) both offer one. Both test the recording we send, so moments we did not record stay untested. One [published description](https://github.com/martinfrancois/seizurecheck/blob/main/docs/research/existing-tools.md) says the Harding test also judges the most active quarter of the frame, so it does not replace the hand check. A [version for live gameplay](https://hardingfpa.com/hardingfpa-for-games/games-industry/hardingfpa-g2/) exists, which we have not priced.

### Performance

**Google's memory, crash and freeze limits can reduce how visible a game is on its store.** Its start-up limit is only a quality warning. Treat all of them as failure lines, not goals. The Technical Architect should set stricter goals once a build gives us a first measurement.

"Low-cost phone" means the Galaxy A07 or its replacement, with 4 GB of memory.

| Measure | Fails at | Source | Kind |
|---|---|---|---|
| Start from closed, on the low-cost phone: from pressing the icon to the first frame | 5 seconds or more | [Android start-up warning](https://developer.android.com/google/play/vitals/launch-time) | Device |
| Memory while playing, on the low-cost phone | Over 2.25 GB. Applies from 15 Feb 2027 | [Play memory limits for games](https://support.google.com/googleplay/android-developer/answer/18852573) | Device |
| Memory after leaving the game open in the background | Over 2.0 GB in total, or 200 MB of pictures | The same page | Device |
| Crashes and freezes after release | 1.09% of daily players see a crash, or 0.47% a freeze | [Play quality limits](https://support.google.com/googleplay/android-developer/answer/9844486) | Live data only |
| Crashes and freezes before release | Any, in the full device pass | Our judgment | Device |
| Response to a tap, filmed at 240 frames a second on the low-cost phone: from the finger lifting to the first visible change | Over 0.1 seconds | Our judgment | Device |
| Memory growth, measured at the home screen after the first and third full play of a case | More than 50 MB higher after the third, about two scene pictures | Our judgment | Device |

**One phone cannot prove that we meet Google's memory limits.** Google measures the 90th percentile of real players over seven days. Our test can only show a clear failure early.

**Zoom drives memory.** Held without compression, a scene 3,264 pixels wide takes about 24 MB, and one 5,760 pixels wide takes about 75 MB (width × height × 4 bytes, 16:9). The accessibility draft gives those widths for 3× zoom on an iPhone SE and on a long 2400 × 1080 phone. Settle the zoom question before art size is fixed.

**Proposed test devices:** a large low-cost Android phone such as the Galaxy A07, a small iPhone SE (3rd generation), and one tablet. The iPhone SE is the smallest screen we would test, not a typical Filipino phone. **Test phones and a tablet still need prices.** Rented phones over the internet can catch crashes, but they cannot judge real size or touch. Do not plan around Firebase Test Lab, because [Google closes it on 30 Sep 2027](https://firebase.google.com/docs/test-lab/usage-quotas-pricing?hl=en).

## Automated checks, once code is approved

| When | What runs |
|---|---|
| Every change | Level data (QT-04), taps (QT-05, QT-07), hints (QT-10 to QT-15 and QT-17 to QT-19), progress and saves (QT-20 to QT-23, QT-26 to QT-28), subtitles and missing translations (QT-32) |
| Every night | Every level played by hints alone, forced closing at every save point, start time and memory on one real phone |
| Every release candidate | All of the above, plus the full device pass, a new flash recording and a repeat of every serious defect found before. For an update, also the check by a person (QT-25). Then install the real update over the last released version, with a level unfinished, and confirm that only the levels QT-25 expects to restart do so. Every changed picture also repeats the scene checks (QT-01 to QT-03, QT-06 and QT-40 to QT-44) |

The Software Engineer writes and owns these checks, and QA supplies the cases. The build must let a tester jump to any state and control the clock. The repository is public, so no test output may contain player data.

## Playtests with people

### Four rounds, each answering one question

| Round | Question | Players | Needs first |
|---|---|---|---|
| 1. Paper | Is the trace a good ending, and do hint circles make people search? How fast does each group find things? | 8: **4 experienced and 4 newcomers** | Permission to invite people, two hand-drawn scenes, and three or four people we do not have ([below](#the-paper-test)). No software |
| 2. Throwaway build | Are sizes, taps, zoom and hint waits comfortable? | 10, plus 4 with access needs | Q-004, and a clean flash check of that build |
| 3. Slice | Is the finished level clear, fair, good to look at and worth continuing? | 10 new people, plus 5 with access needs | An approved slice |
| 4. Whole case | Do players remember the story after a week, and does the ending feel earned? | 12, in two sittings 7 days apart | An approved MVP |

Some checks need small groups outside these rounds. Each scene needs its four readers, the phone picture check (QT-44) needs two people, and the Filipino text needs two native speakers. Before the slice is accepted, AX-04 needs at least one new reader for each launch language, and AX-30 needs one person who has not seen the first screens. **Joff must approve inviting anyone from outside the team.** Before release, AX-11 needs *ten* readers, five for each language, and AX-14 needs *five* players with the sound off. AX-24 needs *five* new players after level 1, who can come from round 4.

**A round for teenagers is `OPEN`.** The proposed rating is Teen, so they must be tested before release. That round needs its own consent process, described below.

**Why 8 to 12, and why that is still few:** in one study of 60 people, random groups of five found between 55% and 99% of the problems, while every group of ten found at least 80% ([Faulkner, 2003](http://link.springer.com/10.3758/BF03195514)). A newer study of 161 people is less hopeful. It says five "and even 10 is insufficient to capture the true user experience" ([abstract](https://link.springer.com/chapter/10.1007/978-3-032-30089-8_28)).

| A problem that affects | Chance that 8 people show it | Chance that 10 people show it |
|---|---|---|
| 1 player in 5 | 83% | 89% |
| 1 player in 10 | 57% | 65% |

So these rounds find common problems and miss some rarer ones. They do not prove that a rule is liked. Report counts, never percentages.

**Who to invite for round 1 (8 people):** four experienced hidden-object players and four newcomers, all adults, with a similar spread of ages in both groups. Rules [defines the groups](../design/gameplay/hidden-object-rules.md#placing-testers-in-a-group). People in between do not take part. Someone who drops out before starting, or withdraws their results before the report, is replaced from the same group and the replacement plays the same rounds. Someone who stops partway counts as a result, unless they withdraw it.

**Who to invite for rounds 2 and 3 (10 people):** six Filipino phone players in the Philippines, two overseas Filipinos and two mystery players from elsewhere. Across the ten, include at least four experienced hidden-object players and four newcomers, by the paper test's definitions, four aged 45 or over and three who do not know the folklore. We ask for four older players because the best-documented audience for this genre is mainly older women.

The access group covers low vision, color blindness, hearing loss, limited movement, and attention or memory difficulties, with Filipino speakers among them. One person cannot represent a whole disability. **No planned round includes a blind player,** and the covered-screen test in AX-30 does not replace one. Whether to invite one is a later decision that needs Joff's permission.

**Round 4 (12 people)** also has at least four experienced players and four newcomers. Do not update the build between a player's two sittings.

### What each question gets

The [design document](../design/game-design-document.md#questions-for-playtests) lists eight playtest questions, marked GDD below. The other rows are risks this plan adds.

| Question | Round | What we measure |
|---|---|---|
| Is the trace exciting or a delay? (GDD 1) | 1, 3, and 2 if round 1 leaves a doubt | "How did the last part feel?" Count who calls it a delay. Round 1 uses the limits in Rules |
| Do 10 to 12 objects hold attention? (GDD 2) | 3, 4 | How many objects were left when a player first stopped searching or asked to stop. **Round 3 answers this only for 10 objects,** because the slice has 10. Round 4 is the first test of 12 |
| Is a changed place satisfying or reused? (GDD 3) | 4 | How many name a change without being asked, and how many call the place reused |
| Do descriptions help too much? (GDD 4) | 2 | Time to find an object after opening its description, compared with others of the same difficulty. A weak signal, because people open descriptions when stuck |
| Do players remember the case after a break? (GDD 5) | 4 | Story questions with a written key, asked before the player reopens the game, then again after |
| Do players search the circle? (GDD 6) | 1, 2 | QT-16 |
| Does a 30- or 45-second recharge feel fair? (GDD 7) | 2 | Each player tries both, half starting with each. Idle time, and time idle with one object left |
| Can players with access needs finish comfortably? (GDD 8) | 2, 3 | Who finishes, with which settings. Also how many others turn on No wait |
| Do people clear scenes by blind tapping? | 2, 3 | QT-09 |
| Do people give up on the last one or two objects? | 2, 3, 4 | How many stop or complain with one or two left |
| Do players keep their place when a container opens its own view? | 3 if the slice has a container view, otherwise 4 if the case has one | How many search for the wrong thing or ask where they are after the view opens or closes, and how many expected the container to open in the scene |
| Does the art look right? | 3, 4 | First question after play, before any other: "Did anything look wrong or out of place?" |
| Is the Filipino natural? | Before 2, then 3 | QT-35, then what players say |
| Are the culture and period right? | Before 3, then 3, 4 | QT-43, then what players say. Neither proves accuracy, and a human specialist is `OPEN` |
| Does the sound work? | 3 | "What did you hear?" and whether anything was unpleasant, on the phone speaker and with earphones |
| Is the mystery fair and the ending earned? | Outline, then 4 | A blind review of the outline by the Mystery and Puzzle Expert, then players name the clues that led to the ending |
| How long does a find or level take? | 1 to 4 | **Experienced players and newcomers reported separately, never averaged together.** Round 1 gives each person's pace on paper. Rounds 3 and 4 give minutes for each level, compared with the untested estimates in the [level map](../design/gameplay/level-progression.md#level-map). For round 3, a level with 10 objects, those are *3.5 to 4.8* for experienced players and *8.2 to 11.5* for newcomers. For round 4, use each level's own row. Round 2 players talk while they play, so compare round 2 times only with each other. Round 3 gives the first pace worth planning with, and round 4 the first real case length. Both stay rough, because each group may have only four people |
| Would people pay, and how much? | Not tested | Needs a separate study (Q-020) |
| Do overseas Filipinos, or players elsewhere, understand it as well as players in the Philippines? | Not tested | Two people from each group can raise a problem, but cannot answer this |

### The paper test

Rules holds the [full script and schedule](../design/gameplay/hidden-object-rules.md#paper-test-plan), and QA owns running it. Its limits were set before the test, and it treats every result as a lean, not a rule.

**The test still needs three or four people we do not have.** Agents cannot do these jobs:

1. **Someone to draw the two scenes by hand.** Image generators are barred until Q-003 is answered. The Scene Designer can only write the briefs.
2. **Someone to run the sessions,** with a second person to take notes.
3. **Someone to hold the testers' details** in private. This can be the person who runs the sessions.

**The paper test cannot set the length of a case.** It can suggest that our estimate for a group is wrong. Four people are too few to give a precise pace, and pointing at a line drawing is not the same as playing on a phone. Case length stays `OPEN`.

**The combined marks still work, but they can hide a weak group.** Every row about options A, B and C counts all eight testers, or the four who met one rival. That suits the choice between A, B and C, because each half has two people from each group. But 6 of 8 can explain the trace even if only 2 of the 4 newcomers can. So:

- **Report every count by group,** beside the total.
- **If 2 or fewer of the 4 in either group can explain the trace, say so beside the result** and check that group again in the next software round. It does not change which row applies. A flag is a question, not a finding: if 80% of a group would understand, it would still be flagged about 18% of the time for each group.
- **Do not set a pass mark for a group of four.** If only half of all newcomers understood, 3 or more of 4 would still do so 31% of the time.

**One person cannot decide the hint result.** Rules counts only each tester's first three hint uses in each pause setting, and reports the rest beside them. It draws no conclusion until each setting has at least 10 counted uses from at least 4 testers.

### Running a session

1. A person facilitates and a second person takes notes. **Who facilitates is `OPEN`.**
2. Run the session in the language the player chooses, and pilot it once. Pilot results do not count, so **each round needs one extra person for the pilot.**
3. Explain the consent form, then ask the player to think aloud, except in round 1, which follows the script in Rules, and in rounds 3 and 4, where we ask afterwards. Do not help, explain or mention folklore, "trace" or "delay".
4. Record what the player does before asking what they think.
5. End by showing each missed object and asking whether it was visible and fairly named.
6. **Write the answer key before the first session.** Two people score the answers separately. If they disagree, count the answer as not understood.
7. Report the number of people, the version, the device and what was not tested.

## Finding and paying players

QA plans recruitment. **Nobody is contacted, and no money is spent, until Joff approves the round, the method and a spending limit.** The Project Manager holds the price notes privately for Joff.

| Option | How it charges | Good for | Weakness |
|---|---|---|---|
| A. Open invitation through Filipino gaming and community groups | A thank-you payment to each person | Scene readers, rounds 1 and 2. **Look for newcomers outside gaming groups,** whose members are more likely to have played | Takes Joff's or a helper's time. Do not rely on friends: [one study](https://link.springer.com/chapter/10.1007/978-3-032-30089-8_28) found them a riskier sample than strangers |
| B. Philippine research recruiter | For each interview: [STARS](https://stars.com.ph/qualitative-research) or [Field Market Research](https://fieldmarketresearch.com/fieldwork-market-research-in-the-philippines-a-complete-guide-to-surveys-data-collection-and-working-with-local-research-firms) | Rounds 3 and 4 | Neither page says it covers a game session |
| C. Online playtest service | For each player: [Antidote](http://antidote.gg/faq). By the month: [PlaytestCloud](https://www.playtestcloud.com/pricing), which [includes five one-hour sessions](https://www.playtestcloud.com/indie-studios) and is limited to small studios | Players outside the Philippines | Needs a build. Players are mostly in [Europe, the US and Canada](https://antidote.gg/faqconc/where-do-players-come-from) or the [US, UK and Canada](https://help.playtestcloud.com/en/articles/1148740-who-are-the-players) |
| D. Disability organizations | Not known | Players with access needs | [Allow a month](https://www.gov.uk/service-manual/user-research/find-user-research-participants), and pay for travel, helpers or interpreters |

**We recommend A for scene readers and rounds 1 and 2, then B and D for the slice, with C only for players abroad.** The strongest alternative is A throughout. It should cost less, but the people who answer may be fans who forgive more.

### What each round needs

**Joff gets the amounts separately before he decides.** Each round also needs a facilitator, a note-taker and one extra person for the pilot.

| Work | People | How we would find them | Needs a price |
|---|---|---|---|
| Scene readers | 4 for each new place, who may read other new places. Different people for a changed version. 2 more for each repeated check | A | Payments, number of repeats |
| Phone picture check (QT-44) | 2 | Joff or helpers, otherwise A | Payments |
| Turning on speech by touch (AX-30) | 1 who has not seen the first screens. A new person for each repeat | A helper, otherwise A | Payments |
| Naming the object pictures (AX-04) | At least 1 for each launch language, who has not seen the scene or the object list. A new person after each miss | A | Payments, number of repeats |
| Filipino text | 2 native speakers | A, or paid translators | Their fee |
| Round 1 | 4 experienced and 4 newcomers | A | Payments, **an illustrator for two line scenes**, a facilitator, a note-taker, printing, room, travel |
| Round 2 | 10, plus 4 with access needs | A, plus D, and C for the two players from elsewhere | Payments, service fee, the organization's fee, test phones, tablet, helpers, room, the build itself |
| Round 3, in the Philippines | 6 | B | Recruiter's fee, and whether it includes payment, room and facilitator |
| Round 3, abroad | 4 | C, plus A for overseas Filipinos | Service fee or payments. We do not know whether either can find overseas Filipinos |
| Round 3, access group | 5 | D | Payments, the organization's fee, travel, helpers |
| Local readers | At least 1 from each chosen town or province, plus those [Sensitive Themes](../research/folklore/sensitive-themes.md#people-who-should-read-a-case-before-it-is-final) lists | Through trusted groups | Payments to readers and groups, an interpreter, the contact person, a qualified check of the rules on Indigenous knowledge |
| Slice flash test | None | OnlineFlashTest | Fee for each try, number of tries |
| Round 4 | 12, twice | B if round 3 went well, otherwise A | Recruiter's fee or payments, for two sittings |
| Checks before release | 10 for AX-11 and 5 for AX-14 | A | Payments, the teenage round, legal review |

**A near miss in round 3 calls for ten more players, so plan for that before it starts.** Before choosing B, get two written quotes that say what they include.

Pay everyone the full amount [at the start](https://www.gov.uk/service-manual/user-research/find-user-research-participants), including anyone who stops early, so nobody feels bound to praise the game.

A separate release rule is easy to confuse with playtesting: a new personal Google Play account needs [12 testers for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465) before it can publish. That step is not evidence that the game is good.

## Consent, privacy and safety

This is planning advice, not legal advice. Someone qualified should check the form before first use.

**Other countries' privacy laws may apply to the players abroad in rounds 2 and 3.** **We have read only some Philippine rules, and not as lawyers.**

### Before a session

- **Ask in two steps.** Philippine rules treat [age and health as sensitive](https://www.privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012) (sections 3(t) and 22) and, where consent is the basis, require it before the information is collected. So first ask permission to collect an age band, access needs and experience with hidden-object games and puzzle books, and say why. Only then ask the screening questions. Ask what help or settings a person needs, not for a diagnosis.
- **Ask about hidden-object games at the same point,** after the first permission and before booking. Say that the answer decides which places are open, and that neither answer is better. Someone who prefers not to answer cannot join round 1, because the groups depend on it. If we turn a person away, we delete their answers and contact details at once, unless they agreed to be contacted again.
- **Use a short form in Filipino and English.** The [consent rules](http://privacy.gov.ph/wp-content/uploads/2023/11/NPC-Circular-No.-2023-04_Guidelines-on-Consent_07Nov2023.pdf) ask it to say what is collected, why, for how long, who holds it, and what rights the player has.
- **Give separate yes or no choices** for taking part, age, access needs and game experience, being recorded, having notes sorted by an AI service, being quoted without a name, and being contacted again. Saying no to recording, AI, quotes or later contact never excludes anyone. **Anyone may decline to give an age band or access needs. They only confirm that they are 18 or over.** We may then be unable to offer a place reserved for a particular group.
- **Check understanding.** Ask each person to say in their own words what they are agreeing to and how to stop. Offer the form read aloud, and welcome a supporter. If understanding is unclear, do not go ahead.
- **Warn people first.** Tell them about suspense, possible themes such as death or disappearance, and moving or flashing images. Ask them not to take part if they have ever had a seizure or unexplained blackout, or if flashing images have made them ill. They need not tell us which. Let anyone decline without giving a reason. No one plays a build whose flash check has failed or is missing.

**Adults only for every check with people in this plan, except the teenage round if Joff approves it.** Philippine guidance defines a [child](http://privacy.gov.ph/wp-content/uploads/2024/12/FAQs-Advisory-on-Guidelines-on-Child-Oriented-Transparency.pdf) as anyone under 18, and also as an adult who is "unable to fully take care of themselves or protect themselves from abuse, neglect, cruelty, exploitation, or discrimination because of a physical or mental disability or condition". We do not read this as covering everyone with a disability. If it may apply, get legal advice before inviting that person. We propose that a teenage round has a guardian's consent, the teenager's own agreement, and a form written for them.

### During a session

The facilitator is responsible for the player's safety and can end a session at any time.

- **Stop** if the player asks, seems distressed, or reports dizziness, sickness, strange vision or twitching. Do not ask them to finish.
- **After distress,** turn the game off, offer a break and company, and do not ask more questions. They keep the full payment.
- **If someone may be having a seizure,** turn the screen off and follow [seizure first aid](https://www.cdc.gov/epilepsy/first-aid-for-seizures): stay, clear the space, turn them on their side and time it. Do not hold them down or put anything in their mouth. Call an ambulance if it lasts over five minutes, repeats, causes injury, trouble breathing or trouble waking, or may be their first. Write down the local emergency number and address before the session.
- **Then stop all sessions with that build.** It is an S1 defect until the cause is known.
- **Online sessions** have nobody in the room. Do not use them for the access group, and check what the service does in an emergency.

### After a session

- **Collect little.** Use a tester number. Written notes are the default, with no recording of faces. Keep names, contacts and consent forms in private storage that only the named holder can open. Delete recordings and contacts no later than 90 days after a person's last session (our proposal). How long to keep consent forms, as proof of consent, is `OPEN`. **Who holds this data is `OPEN`.** Names, contacts, forms, recordings and unedited notes never go in this repository, a thread or an agent's instructions.
- **Limit what agents see.** Agents may sort notes only from players who agreed to it, and only after a person removes names, ages and disabilities. In a group of five, an age and a disability can identify someone.
- **Let people withdraw.** The [consent rules](http://privacy.gov.ph/wp-content/uploads/2023/11/NPC-Circular-No.-2023-04_Guidelines-on-Consent_07Nov2023.pdf) generally let a person withdraw at any time and have their data deleted, with some limits. Withdrawing must be as easy as agreeing: one message to the contact on the form, with no reason needed and no payment returned. We then stop using their data and promptly delete their notes, recordings and contact details, including any copy given to an AI service. If a service cannot delete its copy, the form says so first.
- **Cut the link to names.** No later than 90 days after the last session, we destroy the list linking names to tester numbers. We also remove ages, access needs and other identifying details from the notes. Consent forms never show the tester number. The form gives the date and says that afterwards we may not be able to find one person's notes. Counts already reported stay. Quotes stay out of the public repository, because its history cannot be fully erased.
- **Plan for a leak.** The data holder writes down every incident. Philippine rules set a [72-hour deadline](https://www.privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012) for reporting some leaks (section 38). The data holder asks a qualified person at once whether it applies.

## Local readers

**A local reader checks whether a story is fair to the people and places it draws on.** They are advisers, not testers. Some live in the place, and others work with people the subject affects. Nobody asks them to approve the game. Agents cannot do this job. A test picture of a real place needs a reader too, before any public use. The Folklore Researcher lists [who should read each case](../research/folklore/sensitive-themes.md#people-who-should-read-a-case-before-it-is-final).

This whole section is `PROPOSED`. Joff has approved none of it. **Nobody is contacted until Joff answers [Q-028](../management/open-questions.md#q-028-may-the-team-contact-people-outside-it) and approves the reader's role, the way we approach them, what they will see and the payment.** He must also first answer whether a community's refusal is final. The consent, privacy and safety rules above also apply, except where this section says otherwise.

**We propose seven steps that are never skipped:**

1. Joff approves first, and a named person makes contact.
2. We ask through a trusted group, and accept no.
3. We check the risk to the reader before contact.
4. We get consent in the reader's language, and name the themes before showing anything.
5. We pay in full, whatever the reader concludes.
6. We keep names away from agents, threads and the repository.
7. We stop work on a part when a reader objects, and use no Indigenous tradition without the community's consent.

### Finding and asking

- **A named person makes every contact.** Who that is remains `OPEN`. Agents may draft a message, but never send one or pose as a person.
- **Go through a group that already has people's trust,** such as a local cultural office, a patient group, a counselling service or a families' organization. Ask the group first whether the request is welcome, and accept no as an answer. We ask the group to pass on our request and not to give us a name until that person agrees. We do not tell the group who refused. We offer to pay the group for its time.
- **Never approach someone because of their loss.** We do not contact bereaved families, patients or victims' relatives we found in the news or online. For these subjects, first ask for someone whose work is supporting the people affected. Someone with that experience may still choose to read. We never ask a group to find one.
- **Being seen with us can put a reader at risk,** especially on killings, disappearances, armed conflict or accusations against a neighbor, or in a place where people may still remember armed conflict. In these cases we do not go through police, soldiers, local officials or any government office, including a cultural office. If the rules for an Indigenous community require an application to a government office, the qualified person first checks whether that could put anyone at risk. If it might, we do not make contact or use the tradition. We first ask the group whether contact could put anyone at risk, and we stop if it might. The reader chooses a safe place and way to talk. We never ask about real cases, names or suspects. If a reader mentions one, we do not write it down or give it to an AI service. We say beforehand that we cannot promise complete secrecy, because the law may require us to share something. A qualified person should check that last sentence before we use it.
- **For an Indigenous community, a qualified person checks the rules before anyone makes contact.** One reader cannot give a community's consent. The [1998 rules](https://www.wipo.int/wipolex/en/legislation/details/9710) under the Indigenous Peoples' Rights Act say that Indigenous culture "shall not be commercialized" without the free and prior informed consent of the people concerned (Rule VI, section 16). The [2012 research guidelines](https://www.wipo.int/wipolex/en/legislation/details/16036) require that consent for research on a community's knowledge and practices. They start with an application to the regional office of the National Commission on Indigenous Peoples. The community then decides, and it checks the result before publication. They do not name games, and they send commercial research to a separate order, Administrative Order 3 of 2012. According to [one article](https://www.philippine-resources.com/articles/2026/11/the-2026-fpic-guidelines-a-new-community-contract-for-mining), that order was replaced in October 2026. We have not read the new one. So we treat any use as needing consent. Without it, we do not use a community's tradition, even one already published. No answer counts as no.
- **Ask early.** Readers see the outline while the story can still change, and the finished words and pictures before the case is final.
- **Say plainly** who we are, what the game is, that it will be sold, if that is the plan, why we ask them, what we pay, and that parts of the text and art are made with AI. Payment is the same whatever they conclude.

### What they see

1. **First, a one-page summary** of the subjects, without scenes or pictures. It names any theme such as a killing, a disappearance, armed conflict, the death of a child, an accusation of being an aswang or a witch, or an illness that people have linked to a belief. We never suggest that the link is true. The reader then chooses to go on, skip parts or stop.
2. **Then only the parts they agreed to read.** This includes the ending when fairness depends on it. We warn them that it gives away the solution.
3. **In their own language, in the form they prefer:** on paper, on a private screen or read aloud. The consent form follows the same rule. Files never go through the public repository. If we need an interpreter, we pay one the reader accepts, who agrees to keep the conversation private.

We ask readers not to publish the solution. They may share it with anyone they need to consult, such as elders or family. **We never ask them to stay silent about harm.** They may criticize the game in public.

### Agreeing, stopping and being credited

- **Separate choices:** reading, having comments sorted by an AI service, being quoted, being credited and being contacted again. No to any of the last four never excludes them.
- **Sacred or restricted knowledge:** we do not ask for it. If a reader shares some, we do not write it down, give it to an AI service or use it, even if that reader agrees, because it may belong to the whole community.
- **Stopping:** at any time, without a reason. We pay in full before reading starts, and nothing is returned. We do not ask readers to describe their own losses. If reading upsets someone, we stop, and offer the support contact that the group suggested beforehand. Without a support contact, we do not send parts about death, disappearance or violence.
- **Withdrawing comments:** one message is enough. We delete the comments and stop using them. The form asks in advance whether a change that came from their comments may stay. It also says that we cannot recall a game already released, and that once contact details are deleted we may not be able to tell which comments were theirs.
- **Credit is the reader's choice:** their name, a wording they write themselves, or nothing. The default is nothing. They approve the exact words and may change their mind until release. After that, we remove the credit in the next update, if there is one. The form says that older copies will keep it. A credited name never goes in this repository. The data holder keeps it and supplies it for the released game.
- **Credit never means approval.** We do not write "approved by" a person, group or community, or use a reader in advertising.
- **Even without a name, a place and a role can identify someone** in a small community. Public files say only that "a local reader" commented, unless the reader agrees to more. The form says that public text cannot be fully erased.

### What we keep

| What | Who holds it | How long (our proposal) |
|---|---|---|
| Name, contact and payment details, and the list linking names to reader numbers | The named data holder (`OPEN`), in private storage | Until 90 days after the case is final or dropped, the test picture is settled, or the reader stops, whichever comes first. If the reader withdraws, we delete them promptly. Payment records may have to be kept longer by law |
| Consent form and credit choice, including any name to be credited | The same person | `OPEN`, as for players. A credited name is kept at least until release, unless the reader changes their mind |
| Comments and the reader's role, under a reader number and without names | The data holder. Agents see the comments only if the reader agreed, and never see a role that reveals a sensitive detail | Until the case is released or dropped, or the test picture is settled |
| The change we made and a general reason, with no trace of who asked, their community or their place | The project's files | Permanently, unless the reader said on the form that it may not stay |

We do not write a reader's religion, health, ethnic group or losses in our notes. The data holder keeps contact details apart from the reader's role and comments, linked only by a number. The consent form does not name a sensitive subject. If the role itself reveals one of these details, we ask permission before recording it, and only the data holder sees it. If a reader wants a personal reason recorded, we agree the words with them.

### When a reader objects, or two disagree

1. **Stop work on that part.** The rest of the case can continue.
2. **Ask what would fix it,** and offer to change it, remove it or move it to another setting. The reader does not owe us an answer.
3. **Do not count votes or look for a reader who will say yes.** Record each view and the reason for it. Give most weight to the people the story could harm. If readers from the same community disagree about harm, or about what may be shown, leave the disputed part out. If they tell a tradition differently, both may be right: record each version with its place in the private comments, and do not call either one wrong. A public page names the place only if a published source does or the reader agrees. Never tell one reader what another said in a way that identifies them.
4. **Joff decides anything still unresolved.** He sees each objection in the reader's own meaning, with the option of dropping the part or the case. Until he decides, the part stays out. **We propose that he cannot overrule a community's refusal about its own sacred or restricted tradition.** That part is dropped, and we do not replace it with a renamed copy. If one reader says that something may be sacred or restricted, it stays out unless the community itself agrees, in its own way of deciding. This limits Joff's own choice, so only he can approve it. If he says no, the consent rule above still applies to Indigenous communities, because the law may require it. His answer would then matter mainly for other communities' traditions.
5. **Tell every reader what we did and why** as soon as the case is final, before we delete their contact details, if they agreed to later contact.

**A reader who finds no problem has not approved the story for a whole community.** The report says which kinds of reader were not consulted. It never names a person, group or community that declined.

## Defects and acceptance

| Severity | Meaning | Effect |
|---|---|---|
| S1 | Crash, lost progress (once Joff approves the update rule, except a single restart that matches QT-27 and that QT-25 listed as needed), a level that cannot be finished, a failed flash recording, or exposed private data | Stop testing with people. Fix now |
| S2 | A find that cannot be found or tapped, a wrong hint, a missing subtitle or one that names the wrong speaker, an access setting that does not work, **or any visual defect from QT-40 to QT-44, such as a changed face, an extra toe, a room that contradicts itself, or a scene that is blurred or too dark on a test phone** | Blocks acceptance |
| S3 | Slows or confuses players, but they recover | The owner and the Project Manager decide |
| S4 | Cosmetic, and not on the section 16.3 list, such as uneven spacing in a menu | List it |

Each report gives the version, device, steps, expected and actual result, and evidence. Keep defects apart from design problems and personal taste. QA reports and retests, and the owner of the work fixes it.

### Proposed criteria for accepting the slice

Joff sets the final list when he approves the slice plan. **Only he can waive a failed item.**

1. No S1 or S2 defect is open.
2. **The art holds together.** No defect from section 16.3 is open, QT-43 and QT-44 pass, and both consistency checks in the [slice plan](../planning/pre-production-plan.md#slice-and-mvp) pass: every character (QT-40) and the place (QT-41). At least one person appears in both cutscenes, from different angles and in different light. If the slice has two people, at least one picture shows them together with their relative height visible. The named person has confirmed the place, each character and how any people shown together look side by side.
3. Every automated check for a system in the slice passes on the exact build being judged, and the full device pass is complete and passed on each supported phone. Checks that need replay, list entries shown as silhouettes, a second level or an update (QT-25 to QT-27 and the update part of QT-24) wait for the MVP, and must pass before the first public release that they apply to. **The slice's one container opens in only one way,** so checks for the other way wait for the first level that uses it. If the slice's container opens in place, every check of a container view waits.
4. The unnamed and named checks (QT-01, QT-02) pass on the final picture.
5. No progress is lost in any forced-close test (QT-22).
6. The flash recording passes both checks.
7. The accessibility requirements proposed for the slice pass: AX-01 to AX-09, AX-12, AX-13, AX-17 to AX-19, AX-21, AX-26, AX-27 and AX-30, plus AX-20 if Joff agrees to it. AX-04 applies whether he chooses clear drawings or silhouettes for the descriptions. Because outsiders will play, the health notice in AX-29 is present too.
8. At least 9 of the 10 main players finish without help from the facilitator. Using hints is fine.
9. At least 8 of the 10 can say what the trace told them, scored against the written key.
10. Every player with access needs can finish with the settings the game offers. If one cannot, we fix the cause or Joff accepts a limit that we state publicly.
11. Every object that two or more players call hidden or misnamed has been reviewed and has passed a retest.
12. The report lists what was not tested.

**Two complaints about an object start a review, not a failure (item 11).** Two fresh readers repeat the check that matches the complaint: QT-02 for "hidden", QT-01 for "misnamed". If either misses it, the object is an S2 defect. A strict limit would reject good scenes: if each player wrongly flags a fair object 5% of the time, at least one of the slice's 11 finds, 10 objects and the trace, would reach two complaints about 63% of the time.

**A near miss calls for a second group of ten new people.** We fix the combined marks now, so nobody can move them later:

| Item | Passes | Near miss | Combined mark | Fails |
|---|---|---|---|---|
| 8. Finish without help | 9 or 10 | 8 | 17 of 20 | 7 or fewer, or a missed combined mark |
| 9. Explain the trace | 8 to 10 | 6 or 7 | 15 of 20 | 5 or fewer, or a missed combined mark |

By our calculation, a trace that only half of all players understand would pass about 6% of the time. One that 80% understand would still fail about 15% of the time, or 1 in 7. If 90% of players would finish and 80% understand, the slice would miss at least one of the two items about 1 time in 4. **So a failure means we find out why before we redesign anything.** The second group plays the same build, and counts only for the item that nearly missed.

**Even a pass does not speak for each audience.** Ten mixed players cannot show that Filipino players, overseas Filipinos and players elsewhere each understand the game. The same is true of experienced players and newcomers, so report both marks by group as well. If one group accounts for most of the misses, say so even when the slice passes. A second group of ten has the same mix.

We also record whether players want to continue, how long the level takes and which finds took longest. These have no pass mark yet, because we have nothing to compare them with.

## What Joff would need to decide

None of these is needed today. The Project Manager brings these to him, with the amounts. The [round table](#what-each-round-needs) shows what each needs.

| Decision | Our recommendation | Alternative | Needed before |
|---|---|---|---|
| May we invite and pay people from outside the team for the small checks: four adults to look at each finished picture, two to compare it on a phone (QT-44), two native Filipino speakers to read the text, at least two people to name the object pictures (AX-04, one for each launch language, and a new person after each miss), and one person to try turning on speech by touch (AX-30)? | Yes, once there is a picture (Q-003), text or a finished slice to check. Agents cannot tell us whether a stranger recognizes the objects, how a phone screen looks or whether the Filipino sounds natural. Joff or a helper could do the phone check | Agents screen the pictures and text, and we learn the truth in round 3, when changes cost more | The first of these checks |
| May we invite 8 adults, 4 experienced players and 4 newcomers, plus one for the pilot and replacements for dropouts, for a paper test, with a spending limit? | Yes. It is the cheapest way to learn whether the trace works, and whether our two paces look wrong | Skip paper and wait for the throwaway build | Round 1 |
| Who confirms by eye that the place and each character match, and that people shown together look right side by side? | Joff, or one person he names | Rely on agent reviewers, whose skill across angles is unproven | Slice acceptance |
| May we ask local readers from outside the team to check stories, names and pictures, starting with Bohol (not an approved setting)? | Yes, through trusted groups, once there is an outline or a test picture to show | Use published sources only for now, and treat no case or place as final. Leave out every subject that needs a reader with specific experience, and every Indigenous community's tradition | The first contact. A reader must see a test picture before any public use, and a case before it is final |
| Who contacts the local readers? | One person Joff names: himself, a helper or a paid coordinator. The same person may hold the readers' details | One person makes contact and another holds the details | The first contact |
| May a community's refusal about its own sacred or restricted tradition be final, even for Joff? | Yes. We drop that part, even late in the work, and do not replace it with a renamed copy. If one reader raises the concern, it stays out unless the community agrees | No. Joff hears each refusal and decides himself. For Indigenous traditions we would still need the community's consent, because the law may require it | The first contact |
| Who draws the two paper scenes? | A paid illustrator, for line drawings only | Joff or a helper draws them | Round 1 |
| Who runs sessions and holds player data? | One named person for each job. A recruiter can supply the facilitator | Joff does both | Any check with people |
| May the team make a throwaway build (Q-004), and buy test phones? | Yes. Paper cannot test taps, zoom or waiting | Learn these things in the slice, where changes cost more | Round 2 |
| How should we recruit for the slice, and at what limit? | Two written quotes, then B and D | A throughout | Round 3 |
| May we pay for an outside flash test? | Yes, for the slice. The throwaway build gets only our two free checks | Rely on IRIS and the hand check | Round 3 |
| How should we test with teenagers? | Plan it after round 3, with legal advice | Release for adults only | Release |
| How should we recruit for the whole case? | Choose after round 3, when real quotes exist | A throughout | Round 4 |
| Who checks that changed objects and traces still mean the same thing before an update (QT-25)? | Joff, or one person he names, after an agent prepares the comparison | An independent agent alone, which may miss a change in meaning | The first update after release |

## What is still missing

- The save format, the cutscene format and the case outline. Each will add test cases.
- Confirmed prices for the Galaxy A07, a tablet, an illustrator, disability organizations, legal review and the live-gameplay Harding tool.
- Whether the rules on Indigenous knowledge cover a game, and what the 2026 consent guidelines say about commercial use. We have not read those guidelines, and we are not lawyers.
- A human specialist in Philippine culture and the chosen period. Our reviewers are agents.
- Full papers: we read only the abstracts of the two studies on tester numbers.
- Any measured time, tap or player result. Every threshold marked as our judgment is a starting point.
