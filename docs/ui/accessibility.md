# BAKAS Accessibility Requirements

**Owner:** UI/UX Designer. **Author:** Accessibility Specialist. **Version:** 0.13, 27 Dec 2026. **Status:** version 0.5 passed independent review. Version 0.6 updates the comparison with the Game Design Document, and that update passed independent review with minor fixes, now applied. Version 0.7 changes [turning on speech](#turning-on-speech-without-reading) and the requirement and check for AX-30. That wording passed a second review with minor fixes, now applied. The author checked those fixes and changed a few, and the Project Manager checked those changes. Version 0.8 adds a source on subtitle speed in Filipino, and lets reduced motion use cuts as well as fades (AX-27). Version 0.9 makes the clear drawing in AX-04 depend on Joff's choice, and adds that choice to the [decisions](#decisions-this-needs). Both versions passed independent review with minor fixes, which version 0.10 applies. Version 0.10 also adds to AX-27, to the check for AX-04 and to the [list of requirements that can wait](#check-of-the-existing-minimums). It passed independent review with minor fixes, which version 0.11 applies. Version 0.12 adds the [container view](../design/gameplay/hidden-object-rules.md#the-container-view), and counts 10 objects in the first playable level instead of 12. It passed independent review with minor fixes, which version 0.13 applies. Every requirement is still `PROPOSED`.

**Everything here is `PROPOSED`.** Joff has approved no requirement, number or limit on this page. Status labels are defined in the [project vision](../planning/vision.md#how-to-read-status).

**BAKAS can remove every barrier except the search itself.** A player who hears nothing, sees colors differently, uses one switch or reads slowly should be able to finish a case. Many players with low vision should too, with zoom, strong hints and text read aloud. Players with very little sight may be unable to search even then. A player who is blind cannot play the search. We can offer them the story, and we should say so before they buy.

This page answers research brief RB-10. Designers can start at the [launch requirements](#launch-requirements) and the [effects on each role](#what-this-changes-for-other-work). "Launch" means the first public release.

## Assumptions that are still open

If Joff decides one of these differently, recheck the items beside it.

| We assume | Open question | Recheck |
|---|---|---|
| Phones and tablets come first, played by touch. PC may follow | [Q-008](../management/open-questions.md) | AX-03, AX-08, AX-18, AX-21, AX-36, AX-37 |
| Text and any voices are in Filipino and English | Q-009 | AX-08, AX-11, AX-12, AX-13, AX-30 |
| Players work through an object list, then find one trace. Hints have two steps and a No wait setting | Q-012 | AX-06, AX-07, AX-20, AX-24 |

[Object size](object-size.md) owns the numbers for object size, tap size, gaps and contrast sampling. Its example screens are not a list of supported devices.

## What the evidence says

**Hidden-object games already shut out players with low vision.** In a 2021 survey by the UK sight-loss charity RNIB, 80% of lighter players and 71.4% of daily players with moderate sight loss reported accessibility problems in this genre ([RNIB][rnib], page 26). Treat this as a warning, not a measurement. Those two groups made up only 4.5% and 7.6% of 464 responses, and the figures for severe sight loss were lower, from 27.8% to 59.3%, without explanation.

**Low vision makes a picture search slower and less certain, but not impossible.** In a lab study, 19 people with impaired central vision took a median of 9.3 seconds to find an object in a photo, against 2.3 seconds for seven sighted people. They found 62% of the objects, against 99% ([Luo and others, 2012][luo]). The study had already removed the harder pictures. Its patients had sight between 20/50 and 20/300, and we found no search study of people with less.

**Sharpening the picture helped only some people, and only a little.** In that study, stronger contrast mainly helped people with milder loss (20/50 to 20/125), who gained 7% on average in a combined score for speed and accuracy. The authors doubted its practical value. A second study, of 24 people, found no overall gain from stronger outlines, though six people with mid-range contrast sensitivity did better ([Satgunam and others, 2012][satgunam]).

**Showing where to look appears to help more.** When a headset pointed 12 people with low vision to a product in a store display, they were faster and more accurate than with their best corrected sight ([CueSee, 2016][cuesee]). No study compared the two kinds of help directly, so this is our inference across different people and tasks. It makes the hint our most important low-vision feature, and a contrast filter a small extra.

**Clutter may be a barrier in itself, but the evidence is mixed.** In cerebral visual impairment, the brain has trouble processing what the eyes see. In one experiment, 22 young people with this condition found 86% of the toys in a virtual box, against 96% for others. Each extra toy added about twice as much search time for them on one measure, but a second analysis found no such difference, and extra toys did not make either group miss more. In a second experiment, with 16 others, each extra toy cost them about three to four times as much time as the comparison group when toys were packed most tightly or spread most widely ([Zhang and others, 2022][cvi]). Children with ADHD searched disorganized layouts less well than other children ([61 with ADHD, 2023][adhd]).

**Players complain about the clue as well as the scene.** Store reviews describe [items too small to find without tools, and a zoom that was cut back in an update][reviews-g5] (2018 and 2021), and [clue pictures that are dark, tiny and cannot be enlarged][reviews-azur]. They show that the problems exist, not how common they are.

We found no study that tested accessibility features in a commercial hidden-object game. The numbers below are starting points for tests with players.

## Launch requirements

"Judgment" marks our own proposal. A standard named beside it supports the idea but not the exact number. Several standards were written for websites, and we apply them to a game by choice. Checks with five people are also our judgment: five can expose common problems but cannot give a reliable rate.

### Seeing the scene

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-01 | Every required object, including the trace, can be told apart by shape or lightness. Color is never the only difference. | [WCAG][wcag] 1.4.1; [GAG: color][gag-color] | Follow [object size](object-size.md), check 3. A reviewer who did not make the scene identifies every object in all five views, including grayscale and three kinds of color blindness. |
| AX-02 | The parts that identify an object stand out from what touches them, at 3:1 contrast. | Judgment, from WCAG 1.4.11 | Passes [object size](object-size.md), check 3: it can still be identified after every stretch below 3:1 is masked. |
| AX-03 | The scene zooms to 2 or 3 times its starting size and stays sharp. **The number is [open](#open-points).** On-screen buttons zoom and move the view. | Judgment on the number; WCAG 2.5.7; [player reviews][reviews-g5] | On every supported phone and tablet, the source picture's width in pixels is at least the picture's width on screen times the chosen zoom. Using only the buttons, reach every corner at full zoom. |
| AX-04 | **If Joff chooses clear drawings**, every listed object has one in its description, and the parts that identify it have at least 3:1 contrast with what touches them. **If he chooses silhouettes**, every listed object has one in its description, and the description says in words what the shape cannot show. **Either way**, the picture sits on a plain background and is not a crop from the dark scene. The player can enlarge it to at least 80% of the screen's shorter side. Every silhouette, including one in a list entry, is a solid shape with at least 3:1 contrast against its background. | [Player reviews][reviews-azur]; judgment, with the 3:1 from WCAG 1.4.11 | Open every description, and measure the enlarged picture and its contrast. Measure the contrast of every silhouette in a list entry too. In a clear drawing, mask every part below 3:1. Then show the picture to someone who did not draw it and has not seen the scene or the object list. They name the object. For a clear drawing, they see the picture alone. For a silhouette, they see the shape and the description, with every accepted name covered, including inside the text. Use a different person for each launch language. The answer passes if it is one of the accepted names in the scene brief. After a miss, change the picture or the words and ask someone new. |
| AX-05 | No control, subtitle, camera cutout or rounded corner covers a required object at any text size. | [XAG 104][xag104]; [player reviews][reviews-azur] | Overlay the layout on each scene at the smallest screen and the largest text. |
| AX-06 | Hint step one marks a circle around an area, without relying on color. If the circle is not fully in view, the view centers on it and keeps the zoom, zooming out only as far as needed to show all of it that lies inside the picture. Step two marks the object with a light line beside a dark line, each at least 1 mm wide. Only this mark has to be in view. Step two uses the zoom the player last chose, not one that a hint set, and zooms out only if the mark does not fit. If the whole mark is already in view at that zoom, nothing moves. Otherwise the view centers on it. Whenever a hint zooms the view out, one press returns to the earlier place and zoom. With reduced motion, every such move is a cut. **For an object in a container view,** both steps mark the container while the player is in the scene, even if the player has opened it before. Inside the view, step one is a light line beside a dark line around the visible picture, with the words "It is in here." The words stay until step two. With reading aloud on, a press during the 5-second pause repeats them. Nothing moves. Step two marks the object as usual. If the hint is for something outside the view, the press that shows the mark closes the view first. | [CueSee][cuesee]; WCAG 1.4.11; judgment | Zoom in fully at the far corner, then use both steps for every object. At step one, all of the circle that lies inside the picture comes into view without another press. Where the view zoomed out, one press brings back the earlier place and zoom. At step two, the whole mark is in view at the zoom the player last chose, or at the closest zoom that fits it. Repeat step two after using the return press, after zooming in during step one, and after zooming out during step one. Two people point to the same area in a grayscale screenshot. The two lines have at least 9:1 contrast with each other. By our calculation, one of them then has 3:1 against any plain background. **Repeat both steps with a container view,** once from the scene and once inside the view, at the starting zoom and at full zoom. In the scene, both marks are on the container. Inside the view, step one shows the line and its words without moving the picture. The words are still there when the 5-second pause ends, and with reading aloud on, a press during the pause speaks them again. Step two marks the object. Then open the view and ask for a hint for a different object: the view closes, and the mark appears in the scene. |
| AX-07 | No time limit is ever required. The No wait hint setting is available from the first level, with no penalty and no wording that belittles the player. The recharge and the 5-second pause keep running while the player reads the list or a description, or looks inside a container view. The 90-second timer for offering help freezes while the picture does not accept taps, then continues. If the picture stays live beside a description, the offer may appear while the player reads. Closing the description, even with Back, turning its pages, and stopping or repeating its speech do not dismiss the offer. With reading aloud on, the offer waits for the current text to finish and is then spoken. In a container view, the 90-second timer runs and the offer can appear. Going back to the scene, even with Back, does not dismiss the offer. Opening the same view again neither restarts the timer nor dismisses the offer. Each press of Back does the first of these that applies: close a description, close a list that covers the picture, close a container view, dismiss the offer, then the rest of the [interface order](interface-direction.md). | WCAG 2.2.1; [XAG 108][xag108]; judgment on the timers and the offer | Leave a level open for 30 minutes. Finish another with No wait and compare the ending. Start a hint, read a description until the recharge should end, and return: no waiting is left. Do the same with the 5-second pause. Repeat both waits inside a container view instead of a description. Then start a new level with offers of help on. Search for 60 seconds without a find, opening a container or pressing Hint, then read the description of the entry already chosen for 60. If the description replaced the picture, the offer of help comes after about 30 more seconds of search. If the picture stayed live, the offer comes after about 30 seconds of reading, and is still there after closing the description with Back. Where the picture stays live, repeat with reading aloud on, replaying the description so that it is being spoken when the offer is due: the text finishes, and then the offer is spoken. Last, open a container view for the first time, return, and open it again after 60 seconds without a find or a hint. The offer comes about 90 seconds after the first opening, inside the view. Press Back once: the scene returns and the offer is still there. Open the view again: the offer is still there. Zoom in and open a description there, then press Back three times, a second apart: the description closes, then the view, then the offer. |

**A container view counts as a scene on this page.** It is a separate, larger picture of one open container, used when its object would be hidden or too small in the scene ([rules](../design/gameplay/hidden-object-rules.md#the-container-view)). Every requirement and check for a scene applies to it too, unless a row says otherwise. "Back to the scene" counts as a control, so it must not cover the object at any text size (AX-05).

**We expect silhouettes to leave some players with less help** (AX-04). A shape shows no color, material or inner detail, and enlarging it does not bring them back. Flat things, such as a letter and an envelope, can look almost the same. Players who find shapes hard to read, or do not know the object's name, would have to rely on the description. This is our judgment, and nobody has tested it.

### Reading

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-08 | On reading screens, text is at least 4.6 mm tall by default on a phone or tablet, from the top of "b" to the bottom of "g". That covers the list, descriptions, dialogue, subtitles, case file, menus and settings. **The default in the search strip, the names and buttons beside the picture, is [open](#open-points)**, and a setting takes it to at least 4.6 mm. On a 1080p PC, text is at least 18 pixels tall and subtitles at least 46. Reading screens can grow to 200% with nothing lost. Long names wrap, or one tap opens them on a reading screen, at the default size too. | [XAG 101][xag101], converted from 18 pixels at 100 DPI; [GAG: subtitles][gag-subs]; judgment on the strip | Measure letters, not type settings, in screenshots from the smallest phone and a 1080p PC. Repeat at the largest size. Turn on the larger strip and measure it. The longest Filipino and English names show in full each time. |
| AX-09 | Text has at least 4.5:1 contrast at its weakest point. Text at least 9.1 mm tall on a phone or tablet, or 36 pixels on a 1080p PC, may use 3:1. Text sits on a solid or nearly solid panel. A plain typeface is always available. | WCAG 1.4.3; [XAG 102][xag102], with its large size converted to mm | Measure every text style against the lightest and darkest background it meets. |
| AX-10 | Writing inside a picture, such as a sign or letter, is also given as normal text when it matters. | XAG 102 | List all writing in each scene and cutscene, and find its text version. |
| AX-11 | Instructions use common words. One tap on a list entry gives a plain description and a picture. Silhouette entries always offer the name too. | [W3C cognitive guidance][coga] 4.4.1; [GAG: text alone][gag-text] | In each launch language, five readers from outside the team read each description without its picture. They then pick the object from pictures of four similar things. An entry fails if two or more choose wrongly. |
| AX-12 | All text can be read aloud in each launch language: menus, settings, object names and descriptions, hints, trace requests, dialogue and the case file. | [XAG 106][xag106]; WCAG 4.1.2; [low-vision review][blossom] | With the screen covered, start the game and change a setting. Hear the full list, one description, both hint steps, a trace request, a line of dialogue and the case file. Repeat on iPhone and Android in each language. |

### Hearing

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-13 | All speech has subtitles, on by default, that name the speaker. They use at most 40 characters a line and two lines at a time. | [XAG 104][xag104]; [GAG: subtitles][gag-subs] | Compare the script with the screen, and count characters in both languages. |
| AX-14 | Sounds that matter to the story or mood, such as a cry or an engine stopping, have captions. Players can switch these on separately. | XAG 104; [GAG: sounds][gag-sounds] | Write one question for each captioned sound before the test. Five people play the case with the sound off. A caption fails if two or more answer its question wrongly. |
| AX-15 | No task needs hearing. A correct find, a wrong tap, a hint and a trace each have their own visible feedback. | [XAG 103][xag103]; WCAG 1.3.3 | Finish a level with the sound off. |
| AX-16 | Music, effects, ambience, voices and reading aloud have separate volumes. A mono setting sends all sound to both ears. | [XAG 105][xag105] | Mute each in turn. Listen with one earphone. |

### Moving and touching

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-17 | Single taps can do everything. Dragging, holding, two fingers, tilting and fast tapping are never required. | WCAG 2.5.1, 2.5.7; [XAG 107][xag107] | Finish a level and change every setting with one knuckle, using taps only. |
| AX-18 | Controls and objects meet the tap size and gaps in [object size](object-size.md), which now tests 9 mm. Objects meet them at the starting zoom. A setting raises both to 14 mm. With it on, controls are always that size, and objects reach it by full zoom. | [Android][android-touch]; [GAG: control size][gag-size]; [XAG 107][xag107]; see [conflicts](#where-sources-conflict) | Measure controls on real devices with the setting off and on. Overlay the objects' tap areas at the starting zoom with it off, and at full zoom with it on. Every area meets its size and gap. |
| AX-19 | On a control, a tap counts if the finger lifts anywhere on it. In the picture, a tap also has a movement limit, so that moving the view is not taken for a find (3 mm or 4.5 mm, **open**). For half a second after a control or item reacts, more taps on it are ignored, and so are taps on anything that replaces it in the same place. For half a second after a container view opens or closes, taps anywhere on the picture are ignored. For half a second after one opens, "Back to the scene" and Back do nothing. For half a second after one closes, another press of Back does nothing. "Back to the scene" stays clear of the object at the largest text size and with the larger tap setting on. An ignored tap does not restart the half second. Pan arrows, list paging and volume steps are exempt, because people press them repeatedly on purpose. With the larger tap setting on, the guard covers these too. Shaky or repeated taps never cause a penalty or a pause. | WCAG 2.5.2; [GAG: cooldown][gag-cooldown]; judgment on distance, exemptions and penalties | Press a control, drift to its edge and lift: it works. Slide off it: it does not. Tap each object three times within half a second: it counts once. A harmless miss mark may show if a tap lands outside the item. Double-tap a container that opens in the scene, then one that opens a container view: each opens, and nothing inside is collected. Open a container view and press "Back to the scene" within half a second: the view stays open. Repeat with Back, using the phone's own Back where it has one. After half a second, each one closes the view. Double-tap "Back to the scene": the view closes, and nothing in the scene reacts. With an offer of help showing, press Back twice within half a second in a container view, using the phone's own Back where it has one: the view closes, and the offer stays. Turn on the largest text and the larger tap setting together: "Back to the scene" covers no part of the object's tap area at the starting zoom. With the larger tap setting off, start at one edge and press the opposite pan arrow quickly: every press moves the view until it reaches the other edge. |
| AX-20 | **If Joff agrees**, a setting lets the player collect a hinted object with the hint button instead of tapping the scene. It is off by default and offered at first launch. | Judgment, from the "equivalent control" rule in WCAG 2.5.8 | Use the three tests under [how it works](#collecting-with-the-hint-button). |
| AX-21 | The game works with the phone's own switch, voice and pointer tools. A PC version works with a keyboard alone. The pointer moves freely, because jumping between hidden objects would give them away. | [Apple Switch Control][apple-switch]; [Apple Voice Control][apple-voice]; [Android Switch Access][android-switch]; WCAG 2.1.1 | Finish a level with one switch on iPhone and Android, then by voice grid, then by keyboard. |

### Thinking, remembering and focusing

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-22 | Dialogue waits for the player. Timed text can be set to wait. Everything can be paused, including cutscenes. | [XAG 116][xag116]; XAG 108 | Pause at ten random moments. Let every line sit for a minute. |
| AX-23 | The current task is always one tap away. On return, the game offers a short "story so far". The case file replays each cutscene and holds a text version that also describes the pictures. | [XAG 109][xag109]; WCAG 1.2.3 | Return after a week. Say what you were doing and why, using only the game. |
| AX-24 | Level 1 teaches one action at a time by doing it, including how to choose which object a hint is for. The lesson can be repeated. | XAG 109 | After level 1, five new players each open a list entry, get a hint for an object we name, zoom in and move the view, without help. An action fails if two or more cannot do it. |
| AX-25 | Players can switch off scene movement, such as rain, mist and swaying plants, and offers of help. | Judgment, supported by [XAG 117][xag117] and WCAG 2.2.4 | Turn both off and watch a level for five minutes. |

### Flashing, motion and distress

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-26 | Nothing flashes more than three times in any second, at any size, in any setting. No flicker lasts longer than five seconds. Bold stripes never fill a fifth of the screen. [Definitions](#flash-testing-needs-two-checks). | WCAG 2.3.2; [GAG: flicker][gag-flicker]; [XAG 118][xag118] | Do both checks under [flash testing](#flash-testing-needs-two-checks). A pass from an automatic tool is not enough. |
| AX-27 | One setting removes shake, parallax, animated zoom and sudden movement. Where the view, a picture layer or a figure would have moved, it changes by a cut or by a fade in place. Prefer the fade where the movement told the player something, such as moving closer within one place. A container view opens and closes by a cut or a fade in place, and by a cut when a hint closes it. It follows the device's own reduced-motion setting. In the first playable slice, which has no AX-25, it also stops all scene movement, such as rain, mist, swaying plants, smoke or a moving curtain. | XAG 117; [Apple][apple-hig] on fades; [Apple's Reduced Motion criteria][apple-motion] on movement that carries meaning; WCAG 2.3.3, whose definition of motion leaves out instant changes and fades in place; WCAG 2.2.2, which asks for a way to stop movement that starts by itself and lasts more than five seconds beside other content. Applying it to scene movement is our judgment | Turn on the device setting before first launch and play a level and a cutscene. Repeat with the device setting off and only the game's setting on. Nothing shakes. No view, picture layer or figure slides, lunges or zooms except by the player's own drag or pinch. Open and close a container view, then let a hint close it: the view never grows out of the container, and the hint closes it by a cut. In the first playable slice, all scene movement stops too. Once AX-25 gives scene movement its own switch, ignore that movement in this check. |
| AX-28 | A setting softens sudden sounds, meaning any whose "momentary" loudness rises by more than 6 LU within one second. With it on, none is louder than ordinary speech in the game. If the game has no recorded voices, the Audio and Sound Designer sets one fixed level to use instead. Another setting turns off vibration. | [GAG: sudden events][gag-sudden]; [XAG 110][xag110]; judgment on every number | Use a standard loudness meter ([EBU][ebu]; one LU equals one decibel) at default volumes. The Audio and Sound Designer first records one reference: the highest momentary reading and the true peak of a normal, unraised line. No sudden sound has a higher momentary reading. A sound shorter than 0.4 seconds must not have a higher true peak either, because the momentary reading averages over 0.4 seconds. With vibration off, the phone never vibrates. |
| AX-29 | A health notice about flashing appears on the store page, and at first launch before any moving image. It adds to AX-26 and never replaces it. Content notes appear on the store page, in the game and before each case. Skipping a scene leaves a summary that is not graphic. | [GAG: flicker][gag-flicker]; [XAG 123][xag123]; judgment on placing the notice | Start with a clean install and find the notice, then hear it read aloud. Compare the content notes with the finished script and images. |

**With reduced motion, hints use a cut (AX-06), although AX-27 usually prefers a fade for movement that tells the player something.** The circle or outline shows the player where to look, and the return press goes back to a view the player chose. This is our judgment, and nobody has tested it.

### Before the first scene

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-30 | The first launch offers seven choices, or six if Joff declines AX-20: text size, reading aloud, subtitles, reduced motion, sound, hint speed and collecting with the hint button. One press skips them all, keeping the defaults and any speech choice already made. A player can [turn on speech without reading the screen](#turning-on-speech-without-reading). Settings can be changed at any time and are remembered. The store page lists features and limits in each launch language. | [XAG 112][xag112]; [XAG 121][xag121]; judgment on skipping and turning on speech | Start with a clean install. Reach every setting before the first music, effect or moving image. Repeat with the screen covered, then by skipping. Then use the six tests under [turning on speech](#turning-on-speech-without-reading). |

### Collecting with the hint button

**This setting exists only if Joff agrees.** It is for players who cannot aim at a spot in the scene, such as some people who use one switch, and for players who cannot make out the mark. With it on:

1. The first press marks the area, and the second marks the object, as in the current hint rules.
2. The button's label changes to "Collect", which is also read aloud. One more press collects the object.
3. For an object in a closed container, step two marks the container and the label changes to "Open" instead. The next press opens the container, in the scene or in a container view. The mark moves to the object and the label changes to "Collect". One more press collects the object, and a container view then closes by itself. If the player goes back to the scene without the object, the mark returns to the container and the label to "Open". A container view that was opened before the hint works the same way.
4. The trace works the same way, but only once the list is complete. Its explanation then opens as usual.
5. After any mark appears or moves, the button ignores presses for one second (our judgment), so a double press or a shaking hand cannot collect something unseen.

The recharge and the pause still follow the separate Hint speed setting.

**Three tests:**

- With the setting on, finish a level that has a closed container, using only the hint and continue buttons. Do this with a container that opens in the scene, and again with one that opens a container view. In the second, also go back to the scene once without the object: the button shows "Open" again, and one press reopens the view.
- With it on, press the hint button as fast as possible. Nothing is opened or collected until its mark has shown for one second.
- With it off, no number of presses collects anything.

**This goes further than No wait.** The [Game Design Document](../design/game-design-document.md#how-hints-work) proposes accepting that No wait can remove the search, but there the player still taps each object. It [leaves this setting to Joff](../design/game-design-document.md#mistakes-hints-and-scoring).

### Turning on speech without reading

A player who cannot read the first screen must still be able to turn on speech. We propose:

1. If the phone's own screen reader is on, the game works with it from the first screen and asks nothing. If the player turns it on later, the game works with it at once and stops asking.
2. If not, the game speaks one short, quiet line in each launch language: "To have this game read aloud, hold the phone sideways and tap the top half of the screen." The top half is one large button. The bottom half is another, labelled "Continue without reading aloud". After a tap there, the game says once in each language, and shows on screen: "Reading aloud is off. To hear this question again, close the game now and open it." The player does not have to wait for this to finish.
3. The question starts again 10 seconds after the last language ends, until the player chooses. The same words are on the screen, for anyone whose phone is muted.
4. The language choice comes next. If speech is on, each language is read in its own voice.
5. If no screen reader is on and reading aloud is off, the game asks the speech question again each time it is opened, or returned to from another app or a locked phone. It stops asking once the player first presses Start to begin a search. Until then, it also asks a player who turned speech on and then off again. After each answer, the game continues where the player left off. All other choices are kept. After that first Start, the game never asks again, even if speech is turned off later. The way back is the phone's own screen reader or help from someone who can see Settings.
6. On an iPhone set to silent, neither line in step 2 makes a sound. Once the player turns reading aloud on, speech plays even on silent, because the player asked for it. [Apple advises][apple-audio] that a silent device play only sound that people start themselves. Counting reading aloud as sound the player starts is our reading, because Apple does not mention it.

**Four gaps remain** for a player who cannot read the screen and has no screen reader on:

- **No sound:** they will not notice the question on a silent iPhone, or on any phone with its media volume at zero.
- **Rotation lock:** the picture may be upside down in their hands, so they may tap the wrong half.
- **Getting the question back:** they may not be able to close and reopen the game. [Apple's steps][apple-quit] have the player find the app among others and swipe it away, which we think needs sight. Locking and unlocking the phone also brings the question back and may be easier, but the spoken line does not say so, and nobody has tested either. `PROPOSED` for a later review: the spoken line could tell the player to lock and unlock the phone instead of closing the game. If Siri or Google Assistant is set up, the player can ask it to turn on the screen reader instead ([Apple][apple-vo], [Google][google-tb]).
- **Finding controls:** we have not yet designed how they hear a control's name before pressing it. Until then, turning on speech does not mean they can use the menus.

The lines in step 2 should be recordings, so that they work where a phone has no Filipino voice. These are the only sounds allowed before the settings, apart from reading aloud once it is on. This is our judgment, and the UI/UX Designer may choose another way that passes the same check. "Hold the phone sideways" assumes landscape play only, so reword it if Joff chooses portrait as well (AX-36).

**Six tests. Run them on an iPhone and an Android phone, except the silent test, which needs an iPhone, and the touch test, which needs only one phone. Keep the screen reader off except in the last test, and the sound on except in the silent test:**

- **Asked again:** after a clean install, wait without tapping. The question is spoken in each launch language, and starts again 10 seconds after the last one ends. Tap the bottom half and hear once how to get the question back. Choose a language and a larger text size, press the Start that closes the settings, and leave during the opening. Return once from another app, once from a locked phone and once after closing the game fully, and tap the bottom half each time. Each time the question is spoken again, the text size is kept, and the game continues from the opening. After a full close, that may be through Resume.
- **Asked no more:** then press Start at the first search, close the game fully and reopen it. The question is not asked.
- **Speech stays on:** from a clean install, tap the bottom half, close the game fully, reopen it and tap the top half. Skip the settings. The next text is read aloud. Close the game fully and reopen it: text is still read aloud, and the question is not asked. Before the first search, turn reading aloud off in Settings, close the game fully and reopen it. The question is asked.
- **By touch alone:** run this one on one phone. Repeating it on the other phone is optional and needs another new person. Turn rotation lock off. Hand the phone, held upright and with its screen covered, to someone who has not seen these screens. After the question plays, guide their first tap to the bottom half, then give no more help. They pass only if they turn speech on within five minutes and before pressing Start at the first search. The five minutes is our judgment. This may fail until the last two gaps above are closed. It does not replace testing with blind players.
- **On silent:** set an iPhone to silent, with its volume up, after a clean install. The question appears but makes no sound. Tap the bottom half: the second line makes no sound either. Close the game fully, reopen it and tap the top half: reading aloud is heard.
- **With a screen reader:** from a clean install with VoiceOver or TalkBack on, the question is not asked, and the screen reader can reach and name every control on the first screen. Repeat with it off, and turn it on while the question is playing: the question stops, and the same controls can be reached. Repeat once more, turning it on after the first search has begun with speech off: it can reach and name every control outside the picture, and the question is not asked.

### What the first playable slice should prove

**We propose 19 of the 30 for the slice:** AX-01 to AX-09, AX-12, AX-13, AX-17 to AX-21, AX-26, AX-27 and AX-30. AX-20 is included only if Joff agrees. AX-04 is included either way, but it asks for clear drawings only if Joff chooses them. With silhouettes, each description must also say in words what the shape cannot show. The rest of AX-04 applies to both. Each of the 19 is costly to add once the art, layout or engine is fixed. The other 11 mostly add text, sound or settings, which can follow without redrawing a scene. If anyone outside the team plays the slice, add the health notice from AX-29.

That is a large share for one level and two cutscenes, and we have not estimated time or money. The main costs are:

- **Object pictures (AX-04):** 10 for the slice and 68 for the generic six-level case, whichever kind Joff chooses. With clear drawings, the generic case also needs 5 silhouettes for list entries. A real case needs one picture for each object it lists.
- **Larger scene art (AX-03):** see the [picture widths](#sharp-zoom-needs-larger-pictures).
- **Speech (AX-12):** every line of text in each launch language, including Filipino on iPhone.
- **Device tests (AX-21):** real phones, a switch and a keyboard. If the slice must shrink, keep the switch test and move the voice and keyboard tests later.

**Checks by our team are not enough.** Simulations show what an image loses, not what a disabled player experiences. Before the slice is accepted, we recommend paid tests with players who have low vision, color blindness, hearing loss, limited movement and cognitive disabilities, including Filipino speakers ([GAG: playtesting][gag-test]). No tests are approved or scheduled.

## Later

| ID | Feature | Why it can wait | How to check it when built |
|---|---|---|---|
| AX-31 | Guided story for blind players, described [below](#what-we-can-offer-blind-players) | It needs AX-12, AX-23 and, if Joff agrees, AX-20 first. | Blind players finish a case without sighted help. |
| AX-32 | Spoken descriptions in cutscenes ([XAG 111][xag111]) | The text version in AX-23 covers the content at launch. | Blind listeners retell the scene. |
| AX-33 | Filipino Sign Language for cutscenes | It needs Deaf Filipino signers and a budget. [Republic Act 11106][fsl] names it the national sign language. We have not assessed whether that law applies to games. | Deaf Filipino reviewers approve the signing. |
| AX-34 | High-contrast interface at 7:1, text colors, and scene brightness and contrast (XAG 102) | The research shows only small gains for scenes. AX-09 covers text. | Measure 7:1. Test with low-vision players. |
| AX-35 | A calmer search: fewer listed objects, or one part of the scene at a time | The clutter evidence is mixed, and we found no test in a game. | Compare completion and tiredness with and without it. |
| AX-36 | Portrait as well as landscape play, for phones fixed to a wheelchair or bed ([GAG: orientation][gag-orient]; WCAG 1.3.4) | On the iPhone SE, a wide scene held upright is about 58 × 33 mm, less than half its landscape area. **Decide before the art is framed**, because portrait is hard to add later. | Finish a level in each orientation. |
| AX-37 | Controller support and changeable controls (XAG 107) | It depends on the platform choice. | Finish a case on each supported device. |

## Not possible

| Limit | Why | How to check that we are honest about it |
|---|---|---|
| Searching without sight, or for some people with very little sight | The game is the act of looking. Naming each object's place removes the search, and zoom and strong hints may not be enough. | The store page says so before purchase. Tests include players with less sight than 20/300. |
| Equal speed or ease for low-vision players | Even with help, the search takes longer and some objects will be missed. | We record test times in our own notes, and no reward depends on speed. |
| A detailed scene that everyone can search | Busy pictures may be harder for some people, including some with cerebral visual impairment or ADHD. | Content notes describe the scenes as busy. A free sample lets players judge, if the business model allows one. |
| A filter that fixes color or contrast for everyone | Needs differ, and the studies above found small or no gains. | We never describe a filter as making the game accessible. |
| A promise that no one will have a seizure | Following the limits lowers the risk but cannot remove it ([GAG: flicker][gag-flicker]). | The health notice in AX-29 is in place, and no text says "seizure-safe". |

## What we can offer blind players

WCAG allows a visual test or exercise to have only a descriptive label when a full text version would make it pointless (1.1.1). That describes our search. The menus, story and cutscenes have no such excuse.

| Option | What the player gets | Cost and risk |
|---|---|---|
| **A. Guided story** (recommended first) | The game reads out the scene, each object and what it means. The player collects finds with one button and hears described cutscenes. | It depends on AX-20, so it is possible only if Joff agrees to that. It adds spoken scenes, and design and testing with blind players. It offers no challenge, and we must not call it the same game. |
| B. Touch search | The player moves a finger over the scene and hears what is beneath it. | It is a real search, but a different one. In a study with nine blind and low-vision people, users touched 84% of a picture's areas with a plain version and 94% with a guiding menu. In an earlier trial, two blind users struggled with small, crowded objects ([ImageAssist, 2023][imageassist]). |
| C. A described investigation | The player chooses where to look from spoken descriptions, then examines details. | It could be the best game of the three. It is also new design work and may break the limits on scope (D-009). |

**We recommend A after launch, then a small study of B or C designed with blind players.** Tastes differ: of nine blind and low-vision players in one study, five preferred a tool for exploring and four a simple spoken menu, and both scored the same for fun ([Surveyor, 2024][surveyor]).

Related genres show that this can work. The makers of [BROK the InvestiGator][brok] say blind players can finish it. Its developer said the work took [about a month][brok-interview], but he wrote all the code himself, and the game is not a picture search. A low-vision reviewer of [Stories of Blossom][blossom], a point-and-click game, could not read even its large text. Reading aloud made the game playable for them.

### Known limits, in words for players

> BAKAS is a game about finding objects in detailed pictures. You need some sight to play the search.
>
> If you have low vision, you can zoom in, enlarge the text, have text read aloud and use hints as often as you like. Some objects may still be hard to see, and levels may take you longer. If you have very little sight, this may not be enough to search the pictures.
>
> If you are blind, you cannot play the search. You can use the menus and hear the story as text read aloud. [You can also turn on a setting that lets the hint button collect objects for you.] The game does not yet describe each scene as you search.
>
> You do not need to hear, tell colors apart, react quickly or use more than one finger.

Use this text only when tests show that each sentence is true. The sentence in brackets stays only if Joff agrees to AX-20.

## What this changes for other work

| Work | Effect |
|---|---|
| Rules | Follow AX-06, AX-07 and AX-19 for hints, timers and taps. Add AX-20 if Joff agrees. With that setting on, someone could finish a level without searching or tapping the scene. |
| Planning | Add the slice costs above to the slice estimate. Consider the [changes to the minimums](#check-of-the-existing-minimums). |
| Levels and story | Budget extra playing time for low-vision players. Write a plain description for every object and trace, a text version of every cutscene, and a "story so far". |
| Art | **Settle portrait or landscape before framing the first scene** (AX-36). Check each scene in grayscale before approval. Supply art [wide enough for the zoom](#sharp-zoom-needs-larger-pictures), and a separate picture of each object: a clear drawing if Joff chooses that, or a silhouette (AX-04). Avoid flickering lamps and large areas of bold stripes, such as louvers or corrugated metal. List every light that changes brightness, for the flash check. Keep scene movement on layers that can be switched off. |
| Audio | Separate five volume groups, mark the sounds that need captions, record the speech reference for AX-28, and measure sudden sounds against it. Record the first-launch speech lines. Plan for [spoken Filipino](#filipino-speech-on-iphone-is-a-gap). |
| Interface | **Long names need wrapping or a reading screen at 4.6 mm.** We measured *Punit na sobre ng liham* in the draft's two substitute fonts. It needs about 630 to 720 of the 688 pixels in the iPhone SE strip, and 505 to 580 of 411 on the Galaxy A07. The draft's enlarged strip, about 5 mm on the SE and 6 mm on the A07, already passes 4.6 mm. Controls of 14 mm are 180 pixels on the SE. They do not fit the draft's 116-pixel side rails and need their own layout. |
| Engine | Make AX-12, AX-21, sharp zoom, text scaling and device settings part of the RB-08 comparison. |
| Testing | Add the checks above to the test plan. They need real iPhones and Android phones, a flash analyzer and a loudness meter. |

### Sharp zoom needs larger pictures

A picture stays sharp when it has at least one source pixel for each screen pixel at full zoom. We calculated these for a 16:9 picture. The widths come from the UI/UX Designer's drafts, except the long phone, where we assume the picture fills the screen.

| Example screen | Picture on screen | Source width for 2× | Source width for 3× |
|---|---:|---:|---:|
| iPhone SE, 1334 × 750 | 1,088 px | 2,176 px | 3,264 px |
| Galaxy A07, 1600 × 720 | up to 1,136 px | 2,272 px | 3,408 px |
| Long phone, 2400 × 1080 | at most 1,920 px | 3,840 px | 5,760 px |
| Tablet, 2160 × 1620 | up to 2,160 px | 4,320 px | 6,480 px |

The 3,840-pixel example source in [object size](object-size.md) covers 2 times zoom on all three phones, but 3 times only on the SE and the A07. AX-03 sets no PC number yet. A 1920 × 1080 PC needs the same widths as the long phone. A 5120 × 2880 PC would need 8,192 or 12,288 pixels, which may not be worth the cost on a picture already about 480 mm wide.

### Filipino speech on iPhone is a gap

Google lists Filipino among the languages its [TalkBack][talkback] screen reader supports. Apple's [iOS 27 list][apple-langs] for VoiceOver does not include it, so an iPhone may have no built-in voice for our Filipino text. We did not test a device or look for add-on voices.

The options are recorded speech, a Filipino voice shipped inside the game, or English-only reading aloud on iPhone at launch. The Technical Architect and the Audio and Sound Designer should cost the first two under RB-08 and RB-09. The third leaves a known barrier, so only Joff can accept it.

### Engines differ on screen readers

This is one input to RB-08, not a recommendation. Pages were read on 27 Dec 2026.

| Engine | What its documentation says |
|---|---|
| Unity 6.7 LTS | [Supports the built-in screen readers][unity] on iPhone, Android, Windows and Mac. The team must describe every element by hand. Without that work, a Unity game [cannot be used while a screen reader is on][unity-default]. |
| Godot 4.8 | The [release notes][godot-notes] and source include iPhone and Android, but the [reference page][godot] omits iPhone. An [open report][godot-voiceover] says VoiceOver cannot reach any control in 4.8. We have not tested this. Its separate [text-to-speech feature][godot-tts] does list iPhone, so a game could speak its own text there if the phone has a voice for the language. |
| Unreal | [Supports Windows screen readers and VoiceOver on iPhone][unreal], and calls the feature experimental. Android is not mentioned. |

### Flash testing needs two checks

AX-26 is stricter than the automatic tools, so it needs exact definitions and a check by hand.

- **Flash:** a pair of opposite changes in brightness, such as bright then dark. Each change is at least 10% of the maximum relative luminance, and the darker state is below 80% of it. A pair of changes to and from saturated red also counts. This is WCAG's definition without its size limits.
- **Flicker:** a run of flashes with less than one second between them. GAG sets the five-second limit. The one-second gap is our judgment.
- **Bold stripes:** more than five light bands in a regular pattern with dark bands between them, where the brightness differs by more than 10%. GAG allows eight stripes when still and five when moving. We use five for both. XAG gives the 10% and the fifth of the screen.

**Check 1, automatic.** Record every cutscene and effect at full frame rate and run EA's open-source [IRIS][iris]. A flash result of "failure" or "extended failure", or a pattern failure, fails AX-26. A warning goes to check 2.

**An IRIS pass does not prove AX-26.** With its default settings, IRIS counts a flash only when the changing area covers a quarter of the frame, so a lamp flickering in a corner could break our rule and still pass. It counts stripes only when their brightness differs by at least 80%, against our 10%, and checks only some frames for them. IRIS warns that changing its settings is at the user's own risk, and we found no stricter settings that anyone has validated. From its code, we expect it to miss small flashes even then, because it averages brightness across the frame.

**Check 2, by hand.** List everything that changes brightness: lamps, lightning, headlights, screens, cuts, fades and hint marks. Step through each recording frame by frame, sample the changing area itself and convert the colors to relative luminance. More than three flashes in the busiest second fails, and so does flicker longer than five seconds. For stripes, measure the striped area in stills of every scene and cutscene, at the starting zoom and at full zoom.

IRIS does not certify anything. The free tool often named for this, PEAT, [forbids use on commercial games][peat] and points to the paid Harding test instead. The QA plan covers that test.

## Check of the existing minimums

We compared this page with version 0.7 of the [Game Design Document](../design/game-design-document.md#accessibility). **Its minimums now cover most of what we proposed**, including control by single taps and a ban on unsafe flashing. That ban matters because some people have their [first seizure while gaming][gag-flicker], so a setting would come too late. The Game Planning Lead owns that document and decides on the rest.

**The document also takes the six points that we found missing for the first playable slice:** subtitle length (AX-13), tap size of controls and the 14 mm setting (AX-18), switch, voice and pointer tools (AX-21), limits for flashing, flicker and bold stripes (AX-26), reduced motion (AX-27), and the other first-launch choices (AX-30). It covers the other slice requirements in its Accessibility section, elsewhere in the document, or through the [hidden-object rules](../design/gameplay/hidden-object-rules.md#requirements-for-every-scene), which hold object contrast (AX-02) and sharp zoom (AX-03). The picture in a description (AX-04) is still open, as noted below.

**Other launch requirements can wait, because the document's Accessibility section covers only the slice.** The document does not mention these yet: writing in pictures as text (AX-10), captions for important sounds (AX-14), mono sound (AX-16), dialogue that waits for the player (AX-22), a text version of each cutscene (AX-23), a way to repeat the lesson (AX-24), a separate switch for scene movement (AX-25; in the slice, reduced motion stops it), switching off vibration (AX-28), and health and content notes (AX-29). The health notice is needed sooner if anyone outside the team plays the slice.

**The collect setting has a cost that Joff should weigh for AX-20.** Even at Standard speed, someone could finish a level without looking at the picture, because hints are unlimited. For 12 objects that takes at least 5.7 minutes, of which 5.5 are recharges.

Other changes to consider:

- **Object pictures (Game Planning Lead):** the document leaves open whether a description shows a silhouette or a clear drawing. We still recommend the clear drawing (AX-04).
- **Creative pillars (Game Planning Lead):** add "a difference in color alone" to what [pillar 2](../planning/creative-pillars.md) rejects.
- **Cutscene format (Cutscene Director):** motion comics and parallax must work as still images with cuts or fades.

Nothing we read supports or contradicts a 30-second recharge.

## Where sources conflict

- **Tap size.** WCAG asks for 24 CSS pixels at its middle level and 44 at its highest. Apple gives 44 points as the default, about 6.9 mm on the iPhone SE, and 28 as the minimum. Android recommends 48 units, about 9 mm. GAG recommends at least 9.6 mm on phones. XAG asks for 15 mm on phones and 24 mm on tablets. **A floor of 9 mm meets Android and exceeds Apple, but misses GAG by a little and XAG by a lot. The 14 mm setting still misses XAG's 15 mm.** By our calculation, as many areas of 9.6 mm fit on the SE as of 9 mm, so the UI/UX Designer could meet GAG without losing objects there.
- **Why 14 mm waits for full zoom.** On the SE, at most 15 areas of 14 mm fit at the starting zoom, even in a perfect grid with 2 mm gaps. In random layouts with a fifth of the picture unusable, the [hidden-object rules](../design/gameplay/hidden-object-rules.md#do-the-objects-fit-on-a-phone) estimate that only about 6 objects and the trace would fit. Centers 11 mm apart are too close for 14 mm areas, but at 2 times zoom they are 22 mm apart. Below full zoom, areas should grow only as far as the gap allows.
- **Text size.** Apple's default is 17 points. In the draft interface, that makes letters about 2.5 mm tall on the SE, measured the same way as XAG's 4.6 mm. We follow XAG on reading screens because it was written for games. **A 17-point default in the search strip would depart from Microsoft's guideline**, which asks for 4.6 mm by default and growth to about 9.2 mm. We accept testing it because a taller strip shrinks the picture, and only if the player can enlarge the strip and open the same text on a reading screen with one tap.
- **Subtitle size.** XAG lets subtitles use its text minimum, 18 pixels on a 1080p PC. GAG asks for at least 46 on a 1080p screen, by default or as an option, and even 200% of XAG's minimum is only 36. We chose 46 as the PC default, because a cutscene has no object list competing for space. On phones, 4.6 mm is already a larger share of the SE's screen than GAG's.
- **Flash area.** WCAG's basic level and GAG allow flashes in small areas, up to about a quarter of a defined area. XAG says about a fifth of the screen. We ignore size and use WCAG's strictest rule. **This is safer but harder to check**, because automatic tools skip small flashes.

## Open points

Each needs a comparison with players. None is settled here.

| Point | Options | What accessibility needs either way |
|---|---|---|
| Highest zoom | 2 or 3 times | Object details that a low-vision tester can use, and sharp art at the chosen number |
| Default text in the search strip | 17 points (about 2.5 mm on the SE) or 4.6 mm | A setting that reaches at least 4.6 mm, offered at first launch, and the full name one tap away at 4.6 mm |
| Movement limit for a tap in the picture | 3 or 4.5 mm | Taps from players with tremor count, and moving the view does not collect anything |
| Look of the hint circle | Full ring, broken ring, or dimming around it | A mark that works in grayscale and covers no required object |

## Decisions this needs

The Project Manager should carry these to Joff with the Stage 5 proposal. None is decided.

| Decision | Our recommendation | Strongest alternative |
|---|---|---|
| Release a game whose search blind players cannot play | Accept, state it openly, and plan option A as the first addition | Build option A for launch, which delays release |
| Let a player collect a hinted object with a button (AX-20) | Yes, as a setting that is off by default and offered at first launch. The cost is that someone could finish a level without looking at the picture, even at Standard speed | Require a tap on the object. This keeps one search action for everyone, but leaves out some switch users and rules out option A |
| Portrait play (AX-36), **before any scene is framed** | Landscape only at launch, either way up, and say so on the store page. Have the Art Director try one composition upright first | Support both. This serves players whose phone is fixed upright, but needs a second layout and more than halves the picture on a small phone |
| Launch without Filipino reading aloud on iPhone, if it proves costly | No. Cost recorded speech first | Accept the gap for launch and state it |
| Launch without sign language (AX-33) | Accept for launch, and ask Deaf Filipino players what they want | Sign the opening and ending of the first case |
| What picture an object description shows (AX-04, [Q-029](../management/open-questions.md#for-joff-after-stage-4-research)) | A clear drawing. We expect it to help players who find shapes hard to read or do not know the object's name, but nobody has tested this. It needs 10 pictures for the slice. The generic six-level case needs 73: 68 clear drawings, and 5 silhouettes for list entries that show a shape instead of a name. All are separate from cutscene art | A silhouette. It needs 10 pictures for the slice and 68 for the generic case, because those 5 list entries can reuse the silhouettes from their descriptions. We expect each one to take less work than a clear drawing, but nobody has priced either. A silhouette shows no color, material or inner detail, so each description must say in words what the shape cannot show |

## What we could not verify

- We tested no build, scene or device, because none exists for BAKAS. No disabled player has reviewed this page.
- We read only the abstracts of the CueSee, outline-enhancement and ADHD studies.
- We read the IRIS documentation, settings and code but did not run it.
- No font is chosen, so the name widths may change. The interface page was a draft when we read it.
- Most evidence comes from the UK, the USA and other countries. We found one Philippine source on color vision: 5.17% of 1,258 boys at one public high school had a color vision deficiency ([Cruz and others, 2010][pjo]). Sixteen boys who failed the first screening are missing from the second test, so the true share may be higher. We found nothing on Filipino players with disabilities.
- The only guidance we found on subtitle reading speed in Filipino is one company's rule for film and television, not evidence about our players. [Netflix][netflix-fil] allows up to 17 characters a second in programs for adults and 13 in programs for children. In subtitles for deaf and hard-of-hearing viewers, it allows 20 and 17. The BBC's [160 to 180 words a minute][bbc] is also for its own subtitles, so AX-22 lets players set the pace.
- This page is not legal advice, and we did not check accessibility law.

## Sources

All were opened on 27 Dec 2026. The Research Lead assigns `SRC-` numbers and adds these to the source registry.

| Source | What it is | Reliability |
|---|---|---|
| [WCAG 2.2][wcag] | Web standard, W3C, edition of 12 Dec 2024 | High for text, contrast, input and flashing. Written for websites |
| XBOX Accessibility Guidelines ("XAG"), version 3.2 | Microsoft's game guidance | High for game practice. Microsoft calls it best practice, not a compliance list |
| Game Accessibility Guidelines ("GAG") | Guidance by studios, specialists and academics | Good, widely applicable. Pages are undated, and some examples are old |
| [W3C cognitive guidance][coga] | W3C note on cognitive and learning disabilities | High. Advice, not a standard |
| Apple, Google, Unity, Godot and Unreal pages | Makers' own documentation | High for what they claim to support. Changes often, so check again before deciding |
| [RNIB report, 2022][rnib] | Survey of 464 people and interviews with 21 | Good on barriers. Mostly UK and US. A majority were recruited through sight-loss groups. Weak on genre percentages |
| Luo; Satgunam; CueSee; cerebral visual impairment; ADHD | Peer-reviewed lab studies | Good but small. None tested a game |
| ImageAssist; Surveyor | Peer-reviewed studies, nine participants each | Good for ideas, too small for firm conclusions |
| [Cruz and others, 2010][pjo] | *Philippine Journal of Ophthalmology* | Good for one school. Not national |
| Stories of Blossom review | One low-vision reviewer, with a free copy | One person's experience |
| BROK page and interview | The developer's own claims | Interested party |
| Store reviews | Anonymous players. One set is on a third-party site | Low. Examples only |
| [EBU Tech 3341][ebu], 2023 | Broadcasters' definition of a standard loudness meter | High for how to measure. It sets no limit for games |
| [Netflix Filipino subtitle guide][netflix-fil], last changed 7 Jul 2025 | One company's rules for film and television | High for what Netflix asks for. Not evidence about how fast people read |
| PEAT, IRIS and BBC pages; Republic Act 11106 | Tool makers, broadcaster guide, law text on a legal archive | High for what each says |

[wcag]: https://www.w3.org/TR/WCAG22/
[coga]: https://www.w3.org/TR/coga-usable/
[xag101]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display
[xag102]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast
[xag103]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues
[xag104]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions
[xag105]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-105-audio-accessibility
[xag106]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-106-screen-narration
[xag107]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input
[xag108]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-108-difficulty-options
[xag109]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-109-objective-clarity
[xag110]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-110-haptic-feedback
[xag111]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-111-audio-descriptions
[xag112]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-112-ui-navigation
[xag116]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-116-time-limits
[xag117]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-117-visual-distractions-motion
[xag118]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-118-photosensitivity
[xag121]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-121-accessible-feature-documentation
[xag123]: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-123-mental-health-best-practices
[gag-color]: https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-fixed-colour-alone/
[gag-text]: https://gameaccessibilityguidelines.com/ensure-no-essential-information-especially-instructions-is-conveyed-by-text-alone-reinforce-with-visuals-and-or-speech/
[gag-subs]: https://gameaccessibilityguidelines.com/if-any-subtitles-captions-are-used-present-them-in-a-clear-easy-to-read-way/
[gag-sounds]: https://gameaccessibilityguidelines.com/provide-captions-or-visuals-for-significant-background-sounds/
[gag-size]: https://gameaccessibilityguidelines.com/ensure-interactive-elements-virtual-controls-are-large-and-well-spaced-particularly-on-small-or-touch-screens/
[gag-cooldown]: https://gameaccessibilityguidelines.com/include-a-cool-down-period-post-acceptance-delay-of-0-5-seconds-between-inputs/
[gag-flicker]: https://gameaccessibilityguidelines.com/avoid-flickering-images-and-repetitive-patterns/
[gag-sudden]: https://gameaccessibilityguidelines.com/avoid-any-sudden-unexpected-movement-or-events/
[gag-test]: https://gameaccessibilityguidelines.com/include-some-people-with-impairments-amongst-play-testing-participants/
[gag-orient]: https://gameaccessibilityguidelines.com/allow-play-in-both-landscape-and-portrait/
[rnib]: https://media.rnib.org.uk/documents/RNIB_Accessible_Gaming_Report_2022.pdf
[luo]: https://pmc.ncbi.nlm.nih.gov/articles/PMC3410048
[satgunam]: https://onlinelibrary.wiley.com/doi/10.1097/OPX.0b013e318266f92f
[cuesee]: https://dl.acm.org/doi/10.1145/2971648.2971730
[cvi]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10331636
[adhd]: https://academic.oup.com/acn/article/38/5/677/7009185
[imageassist]: https://dl.acm.org/doi/full/10.1145/3544548.3581302
[surveyor]: https://dl.acm.org/doi/10.1145/3613904.3642615
[pjo]: https://paojournal.com/index.php/pjo/article/view/294
[reviews-g5]: https://apps.apple.com/au/app/secret-society-hidden-objects/id542180079?platform=iphone&see-all=reviews
[reviews-azur]: https://justuseapp.com/en/app/1485542024/hidden-objects-puzzle-games/reviews
[blossom]: https://www.gameaccessibilitynexus.com/blog/2023/09/26/low-vision-game-review-stories-of-blossom
[brok]: https://www.brokgame.com/accessibility.php
[brok-interview]: https://www.hobbyconsolas.com/reportajes/hablamos-fabrice-breton-creador-brok-investigator-candidato-juego-accesible-ano-1258244
[android-touch]: https://support.google.com/accessibility/android/answer/7101858?hl=en
[android-switch]: https://support.google.com/accessibility/android/answer/6395627
[apple-switch]: https://support.apple.com/guide/iphone/iph8de250c54/26/ios/26
[apple-voice]: https://support.apple.com/en-us/HT210417
[apple-hig]: https://developer.apple.com/design/human-interface-guidelines/accessibility
[apple-motion]: https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria
[apple-quit]: https://support.apple.com/guide/iphone/quit-and-reopen-an-app-iph83bfec492/ios
[apple-vo]: https://support.apple.com/guide/iphone/turn-on-and-practice-voiceover-iph3e2e415f/ios
[google-tb]: https://support.google.com/accessibility/android/answer/6007100?hl=en
[apple-audio]: https://developer.apple.com/design/human-interface-guidelines/playing-audio
[apple-langs]: https://www.apple.com/ios/feature-availability/
[talkback]: https://support.google.com/accessibility/android/answer/11101402?hl=en
[unity]: https://docs.unity.com/en-us/engine/6000.7/manual/accessibility/module-intro
[unity-default]: https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/assistivesupport
[godot]: https://docs.godotengine.org/en/stable/classes/class_accessibilityserver.html
[godot-notes]: https://godotengine.org/releases/4.8/
[godot-voiceover]: https://github.com/godotengine/godot/issues/126385
[godot-tts]: https://docs.godotengine.org/en/stable/classes/class_displayserver.html
[unreal]: https://dev.epicgames.com/documentation/en-us/unreal-engine/supporting-screen-readers-in-unreal-engine
[peat]: https://trace.umd.edu/peat/
[iris]: https://github.com/electronicarts/IRIS
[fsl]: https://lawphil.net/statutes/repacts/ra2018/ra_11106_2018.html
[ebu]: https://tech.ebu.ch/docs/tech/tech3341.pdf
[netflix-fil]: https://partnerhelp.netflixstudios.com/hc/en-us/articles/4480978897939-Filipino-Timed-Text-Style-Guide
[bbc]: https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/
