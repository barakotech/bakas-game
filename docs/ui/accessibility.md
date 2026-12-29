# BAKAS Accessibility Requirements

**Owner:** UI/UX Designer. **Author:** Accessibility Specialist. **Version:** 0.20, 29 Dec 2026. **Status:** versions up to 0.12 passed independent review, and version 0.13 applies the last of those fixes. **Version 0.14 puts desktop first, then web, then mobile. An independent review asked for changes. Version 0.15 applies the review's fixes, and the Project Manager checked the diff.** A last joint check of the six desktop pages then made small edits, and version 0.16 adds the last rulings on saving. An independent reviewer then asked for changes to the text on saving and the keyboard grid, which are included. **Version 0.17 adds a setting for flashes and changes of light to AX-25, and the Project Manager reviewed it.** **Version 0.18 covers a list and dialogue laid over the picture, typed dialogue and finds that leave the picture (AX-05, AX-22, AX-27). It passed independent review with minor fixes, which are included.** Joff asked for that look in the rough prototype only ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)), so the rules for a list over the picture, typed text and leaving finds apply only if the finished game uses them. Reaching Pause and Settings during dialogue applies to any dialogue. **Version 0.19 adds a reminder and a shorter hint for a player who noticed the trace before its question (AX-06, AX-07, AX-20). It passed independent review with no fixes, as part of a joint review of the changed pages.** **Version 0.20 takes that reminder and shorter hint out again, because Joff asked for no warning after an early click on the trace. It also covers the slow passages between states (AX-22). The Game Design Expert passed the removal for gameplay. The Project Manager reviewed the text on passages.** Every requirement is still `PROPOSED`.

**Everything here is `PROPOSED`.** Joff has approved the [platform order](../management/decision-register.md#d-037-put-desktop-first-then-web-then-mobile), but no requirement, number or limit on this page. Status labels are defined in the [project vision](../planning/vision.md#how-to-read-status).

**BAKAS can remove every barrier except the search itself.** A player who hears nothing, sees colors differently, uses one switch or reads slowly should be able to finish a case. Many players with low vision should too, with zoom, strong hints and text read aloud. Players with very little sight may be unable to search even then. A player who is blind cannot play the search. We can offer them the story, and we should say so before they buy.

This page answers research brief RB-10. Designers can start at the [launch requirements](#launch-requirements) and the [effects on each role](#what-this-changes-for-other-work). "Launch" means the first public release of a version, on desktop, on the web or on mobile.

## Assumptions that are still open

If Joff decides one of these differently, recheck the items beside it.

| We assume | Open question | Recheck |
|---|---|---|
| Desktop play uses a mouse or only a keyboard, and touch still works. The web version is the full game. Joff has not decided this, or which systems we support | [Q-008](../management/open-questions.md) | AX-03, AX-08, AX-12, AX-18, AX-21, AX-30, AX-37 |
| Mobile comes third, and is played sideways only | Q-008 | AX-08, AX-18, AX-36 |
| Text and any voices are in Filipino and English | Q-009 | AX-08, AX-11, AX-12, AX-13, AX-30 |
| Players work through an object list, then find one trace. Hints have two steps and a No wait setting | Q-012 | AX-06, AX-07, AX-20, AX-24 |

[Object size](object-size.md) owns the numbers for object size, tap size, gaps and contrast sampling. Its example screens are not a list of supported devices. Two of them appear often here: "the 24-inch" is a 1920 × 1080 screen seen from 70 cm, and "the laptop" is a 14-inch 1366 × 768 screen seen from 50 cm.

**On this page, a "tap" is also a mouse click, or a press of Enter or Space.** "Back" is the Back button on screen, the B key, or Escape where [the browser or system leaves it to the game](#playing-with-a-keyboard-alone). On a phone, it is also the phone's own Back where it has one.

**Desktop first is `APPROVED` (D-037), and it has a cost for access.** In two surveys, 95% of Filipino gamers played on phones and 28% to 49% on PC ([player research](../research/players-and-platforms.md)). Players who have only a phone, and who rely on its built-in tools, wait for the mobile version. Our phone measurements stay on this page as evidence for that version.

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
| AX-03 | The scene zooms to at least 2 times its starting size and stays sharp. **Whether it goes to 3 is [open](#open-points).** On-screen buttons zoom and move the view. | Judgment on the number; WCAG 2.5.7; [player reviews][reviews-g5] | On every supported screen, the source picture's width in pixels is at least the picture's width on screen times the chosen zoom. Using only the buttons, reach every corner at full zoom. |
| AX-04 | **If Joff chooses clear drawings**, every listed object has one in its description, and the parts that identify it have at least 3:1 contrast with what touches them. **If he chooses silhouettes**, every listed object has one in its description, and the description says in words what the shape cannot show. **Either way**, the picture sits on a plain background and is not a crop from the dark scene. The player can enlarge it to at least 80% of the shorter side of the screen or window. Every silhouette, including one in a list entry, is a solid shape with at least 3:1 contrast against its background. | [Player reviews][reviews-azur]; judgment, with the 3:1 from WCAG 1.4.11 | Open every description, and measure the enlarged picture and its contrast. Measure the contrast of every silhouette in a list entry too. In a clear drawing, mask every part below 3:1. Then show the picture to someone who did not draw it and has not seen the scene or the object list. They name the object. For a clear drawing, they see the picture alone. For a silhouette, they see the shape and the description, with every accepted name covered, including inside the text. Use a different person for each launch language. The answer passes if it is one of the accepted names in the scene brief. After a miss, change the picture or the words and ask someone new. |
| AX-05 | No control, subtitle, camera cutout or rounded corner covers a required object at any text size. **If the list lies over the picture,** it also covers no tap area of a required object and no part of the outline in hint step two. It may cover part of the circle in step one. Where the list would break this, the picture sits clear of it instead. Dialogue may cover objects, because the search waits until it closes. | [XAG 104][xag104]; [player reviews][reviews-azur]; judgment on a list over the picture | Overlay the layout on each scene at the smallest screen, the smallest window and the largest text. If the list lies over the picture, show the step two outline of every object too. |
| AX-06 | Hint step one marks a circle around an area, without relying on color. If the circle is not fully in view, the view centers on it and keeps the zoom, zooming out only as far as needed to show all of it that lies inside the picture. Step two marks the object with a light line beside a dark line, each at least 1 mm wide. Only this mark has to be in view. Step two uses the zoom the player last chose, not one that a hint set, and zooms out only if the mark does not fit. If the whole mark is already in view at that zoom, nothing moves. Otherwise the view centers on it. Whenever a hint zooms the view out, one press returns to the earlier place and zoom. With reduced motion, every such move is a cut. **For an object in a container view,** both steps mark the container while the player is in the scene, even if the player has opened it before. Inside the view, step one is a light line beside a dark line around the visible picture, with the words "It is in here." The words stay until step two. With reading aloud on, a press during the 5-second pause repeats them. Nothing moves. Step two marks the object as usual. If the hint is for something outside the view, the press that shows the mark closes the view first. **The trace takes the same two steps for every player.** A tap on it during the search gets the same response as any wrong tap, on screen, in sound and in speech, and nothing later says that it happened. The player can read or hear the question again until they answer, also after a break. | [CueSee][cuesee]; WCAG 1.4.11; [W3C cognitive guidance][coga] 4.7.5, on not relying on memory from earlier steps; judgment | Zoom in fully at the far corner, then use both steps for every object. At step one, all of the circle that lies inside the picture comes into view without another press. Where the view zoomed out, one press brings back the earlier place and zoom. At step two, the whole mark is in view at the zoom the player last chose, or at the closest zoom that fits it. Repeat step two after using the return press, after zooming in during step one, and after zooming out during step one. Two people point to the same area in a grayscale screenshot. The two lines have at least 9:1 contrast with each other. By our calculation, one of them then has 3:1 against any plain background. **Repeat both steps with a container view,** once from the scene and once inside the view, at the starting zoom and at full zoom. In the scene, both marks are on the container. Inside the view, step one shows the line and its words without moving the picture. The words are still there when the 5-second pause ends, and with reading aloud on, a press during the pause speaks them again. Step two marks the object. Then open the view and ask for a hint for a different object: the view closes, and the mark appears in the scene. **Select the trace early, then an unlisted thing.** With reading aloud on, both give the same response. Then find the last object: hear its name and the question, in that order. Hear the question again, then use both hint steps. Repeat after closing the game during the question. |
| AX-07 | No time limit is ever required. The No wait hint setting is available from the first level, with no penalty and no wording that belittles the player. The recharge and the 5-second pause keep running while the player reads the list or a description, or looks inside a container view. The 90-second timer for offering help freezes while the picture does not accept taps, then continues. If the picture stays live beside a description, the offer may appear while the player reads. Closing the description, even with Back, turning its pages, and stopping or repeating its speech do not dismiss the offer. With reading aloud on, the offer waits for the current text to finish and is then spoken. In a container view, the 90-second timer runs and the offer can appear. Going back to the scene, even with Back, does not dismiss the offer. Opening the same view again neither restarts the timer nor dismisses the offer. Each press of Back does the first of these that applies: close a description, close a list that covers the picture, close a container view, dismiss the offer, then the rest of the [interface order](interface-direction.md). | WCAG 2.2.1; [XAG 108][xag108]; judgment on the timers and the offer | Leave a level open for 30 minutes. Finish another with No wait and compare the ending. Start a hint, read a description until the recharge should end, and return: no waiting is left. Do the same with the 5-second pause. Repeat both waits inside a container view instead of a description. Then start a new level with offers of help on. Search for 60 seconds without a find, opening a container or pressing Hint, then read the description of the entry already chosen for 60. If the description replaced the picture, the offer of help comes after about 30 more seconds of search. If the picture stayed live, the offer comes after about 30 seconds of reading, and is still there after closing the description with Back. Where the picture stays live, repeat with reading aloud on, replaying the description so that it is being spoken when the offer is due: the text finishes, and then the offer is spoken. Last, open a container view for the first time, return, and open it again after 60 seconds without a find or a hint. The offer comes about 90 seconds after the first opening, inside the view. Press Back once: the scene returns and the offer is still there. Open the view again: the offer is still there. Zoom in and open a description there, then press Back three times, a second apart: the description closes, then the view, then the offer. |

**A container view counts as a scene on this page.** It is a separate, larger picture of one open container, used when its object would be hidden or too small in the scene ([rules](../design/gameplay/hidden-object-rules.md#the-container-view)). Every requirement and check for a scene applies to it too, unless a row says otherwise. "Back to the scene" counts as a control, so it must not cover the object at any text size (AX-05).

**We expect silhouettes to leave some players with less help** (AX-04). A shape shows no color, material or inner detail, and enlarging it does not bring them back. Flat things, such as a letter and an envelope, can look almost the same. Players who find shapes hard to read, or do not know the object's name, would have to rely on the description. This is our judgment, and nobody has tested it.

### Reading

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-08 | **On desktop and web,** text is at least 18 pixels tall, from the top of "b" to the bottom of "g", and grows to at least 36. On a 4K screen, it is at least 36 screen pixels tall at any display scaling, and grows to at least 72. That covers the names beside the picture, the list, descriptions, case file, menus and settings. **Subtitles** are about 4.3% of the height of the screen or window: at least 46 pixels at 1080, and 33 at 768. They grow to 150%, and are never under 25 pixels at the normal setting. The 18, 25 and 36 pixel sizes are multiplied by the system's display scaling and by browser zoom. The subtitle share is not, because it already follows the height. **On a phone or tablet,** text on reading screens, including subtitles, is at least 4.6 mm tall by default and grows to 200%. The default in the phone's search strip is [open](#open-points), and a setting takes it to at least 4.6 mm. **Everywhere,** nothing is lost when text grows. Long names wrap, or one tap opens them on a reading screen, at the default size too. | [XAG 101][xag101], with 4.6 mm converted from 18 pixels at 100 DPI; [GAG: subtitles][gag-subs]; judgment on smaller screens, on 150% and on the strip | Measure letters, not type settings, in screenshots at 1920 × 1080 and 1366 × 768, at the default and the largest size. Repeat at 150% display scaling on the 1920 × 1080 screen, at 3840 × 2160 with 100% display scaling, and in the smallest supported window. In the first playable slice, the laptop at 150% shows the [small-window notice](#playing-with-a-keyboard-alone) instead of the search, so measure the notice there. For mobile, use the smallest phone, and turn on the larger strip too. The longest Filipino and English names show in full each time. |
| AX-09 | Text has at least 4.5:1 contrast at its weakest point. Text at least 36 pixels tall on desktop and web (72 screen pixels on a 4K screen), or 9.1 mm on a phone or tablet, may use 3:1. Text sits on a solid or nearly solid panel. A plain typeface is always available. | WCAG 1.4.3; [XAG 102][xag102], with its large size for a 1080p PC converted to mm for phones | Measure every text style against the lightest and darkest background it meets. |
| AX-10 | Writing inside a picture, such as a sign or letter, is also given as normal text when it matters. | XAG 102 | List all writing in each scene and cutscene, and find its text version. |
| AX-11 | Instructions use common words. One tap on a list entry gives a plain description and a picture. Silhouette entries always offer the name too. | [W3C cognitive guidance][coga] 4.4.1; [GAG: text alone][gag-text] | In each launch language, five readers from outside the team read each description without its picture. They then pick the object from pictures of four similar things. An entry fails if two or more choose wrongly. |
| AX-12 | All text can be read aloud in each launch language: menus, settings, object names and descriptions, hints, trace requests, dialogue and the case file. The game does this itself, so that it does not depend on [a voice that the device may lack](#filipino-speech-is-a-gap-on-most-devices). It also speaks the name of the control that has keyboard focus. One key turns reading aloud on or off. | [XAG 106][xag106]; WCAG 4.1.2; [low-vision review][blossom]; judgment on the key | With the screen covered and only the keyboard, start the game and change a setting. On the web, press "Turn on sound" before covering the screen. Hear the full list, one description, both hint steps, a trace request, a line of dialogue and the case file. Repeat on each desktop system and in each supported browser, in each language, and later on iPhone and Android. |

### Hearing

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-13 | All speech has subtitles, on by default, that name the speaker. They use at most 40 characters a line and two lines at a time, plus the name. Where larger text does not fit, it continues on another page and no word is cut. | [XAG 104][xag104]; [GAG: subtitles][gag-subs] | Compare the script with the screen, and count characters in both languages. |
| AX-14 | Sounds that matter to the story or mood, such as a cry or an engine stopping, have captions, marked by more than color. Players can switch these on separately. A caption may take the line of the speaker's name only while the same person keeps speaking. | XAG 104; [GAG: sounds][gag-sounds] | Write one question for each captioned sound before the test. Five people play the case with the sound off. A caption fails if two or more answer its question wrongly. |
| AX-15 | No task needs hearing. A correct find, a wrong tap, a hint and a trace each have their own visible feedback. | [XAG 103][xag103]; WCAG 1.3.3 | Finish a level with the sound off. |
| AX-16 | Music, effects, ambience, voices and reading aloud have separate volumes. A mono setting sends all sound to both ears. | [XAG 105][xag105] | Mute each in turn. Listen with one earphone. |

### Moving and touching

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-17 | Single taps can do everything. Dragging, holding, two fingers, two keys at once, right-clicking, hovering, a mouse wheel, tilting and fast tapping are never required. | WCAG 2.5.1, 2.5.7; [XAG 107][xag107]; judgment on hovering, right-clicking and the wheel | Finish a level and change every setting with single left clicks only. Repeat with the keyboard, letting go of each key at once. For mobile, use one knuckle, with taps only. |
| AX-18 | Controls meet the tap size and gaps in [object size](object-size.md), which now tests 9 mm. On phones, so do objects, at the starting zoom. **On desktop and web,** the tap area of an object is a share of the picture: at least a square of 154 units, with gaps of at least 35, where the whole picture is 3,840 units wide. By our calculation, that is at least 9 mm at the starting zoom on both example screens, and in a 1280 × 720 window on the laptop. On a denser screen it is physically smaller. A setting raises controls and objects to 14 mm. With it on, controls are always that size, and objects reach it by full zoom, on desktop on both example screens. On desktop and web, the setting makes the square 238 units, or as large as the gap to the next one allows. | [Android][android-touch]; [GAG: control size][gag-size]; [XAG 107][xag107]; see [conflicts](#where-sources-conflict) | Measure controls on real devices with the setting off and on. Overlay the objects' tap areas at the starting zoom with it off, and at full zoom with it on. Every area meets its size and gap. On desktop and web, also measure objects in units of the picture: squares of at least 154 and gaps of at least 35. With the setting on, squares are 238, and smaller only where the gap stops them. |
| AX-19 | On a control, a tap counts if the finger or mouse button lifts anywhere on it. A key counts when it is let go, and a key held down counts once. In the picture, a tap also has a movement limit, so that moving the view is not taken for a find (3 mm or 4.5 mm, **open**). For half a second after a control or item reacts, more taps on it are ignored, and so are taps on anything that replaces it in the same place. For half a second after a container view opens or closes, taps anywhere on the picture are ignored. For half a second after one opens, "Back to the scene" and Back do nothing. For half a second after one closes, another press of Back does nothing. "Back to the scene" stays clear of the object at the largest text size and with the larger tap setting on. An ignored tap does not restart the half second. Pan arrows, list paging, volume steps and the digits of the [keyboard grid](#playing-with-a-keyboard-alone) are exempt, because people press them repeatedly on purpose. Separate presses of the same digit each count, because a corner of the grid needs the same digit four times. With the larger tap setting on, the guard covers all of these too, so the same digit then counts again after half a second. Shaky or repeated taps never cause a penalty or a pause. | WCAG 2.5.2; [GAG: cooldown][gag-cooldown]; judgment on distance, exemptions and penalties | Press a control, drift to its edge and lift: it works. Slide off it: it does not. Tap each object three times within half a second: it counts once. A harmless miss mark may show if a tap lands outside the item. Double-tap a container that opens in the scene, then one that opens a container view: each opens, and nothing inside is collected. Open a container view and press "Back to the scene" within half a second: the view stays open. Repeat with each way to go Back. After half a second, each one closes the view. Double-tap "Back to the scene": the view closes, and nothing in the scene reacts. With an offer of help showing, press Back twice within half a second in a container view, using each way to go Back: the view closes, and the offer stays. Turn on the largest text and the larger tap setting together: "Back to the scene" covers no part of the object's tap area at the starting zoom. With the larger tap setting off, start at one edge and press the opposite pan arrow quickly: every press moves the view until it reaches the other edge. Then press 1 on the top number row four times quickly in the grid: all four count, and the marker appears in the smallest part at the top left corner. On a number pad, 7 does the same, or 1 if Settings says that the game cannot tell the two apart. Hold a digit down: it counts once. With the larger tap setting on, a second press of the same digit within half a second is ignored. Press it four times, waiting half a second after each: the marker reaches the same part. |
| AX-20 | **If Joff agrees**, a setting lets the player collect a hinted object with the hint button instead of tapping the scene. It is off by default and offered at first launch. | Judgment, from the "equivalent control" rule in WCAG 2.5.8 | Use the three tests under [how it works](#collecting-with-the-hint-button). |
| AX-21 | **On desktop and web, the whole game works with a keyboard alone,** from the first screen to quitting, and including the picture. Without holding any key, a player can select any target whose whole tap area is in view with four digits, then Enter or Space. Moving the view first takes extra presses. The marker never jumps to a hidden object, and every part of the grid looks, sounds and behaves the same, whether or not it holds one. Nothing in the picture changes, sounds or is announced when the mouse pointer passes over it, and the pointer looks the same everywhere there. Every game key can be changed, including Escape, except keys that a browser keeps for itself. Each shortcut that is one letter has its own off switch, at first launch and in Settings. The game also works with the system's own switch, voice and pointer tools, on desktop and later on phones. [Details](#playing-with-a-keyboard-alone). | WCAG 2.1.1, 2.1.2, 2.1.4; [XAG 107][xag107]; [Windows on-screen keyboard][win-osk]; [Windows voice access][win-voice]; [Mac Switch Control][mac-switch]; [Apple Switch Control][apple-switch]; [Apple Voice Control][apple-voice]; [Android Switch Access][android-switch]; judgment on the grid and its four digits | Unplug the mouse and finish a level, letting go of each key at once. With the whole picture in view on both example screens, select a target near each corner and one near the middle: each takes four digits, then Enter or Space. Press Enter and Space before the fourth digit: nothing happens, and it is not a miss. Choose parts with and without an object, and move the mouse slowly over every object: nothing gives one away. Change every key and finish a level again. Then finish one with a single switch through the system's own tool, with the Grid buttons setting on, and one by voice grid. Repeat the switch and voice checks on iPhone and Android for the mobile version. |

### Thinking, remembering and focusing

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-22 | Dialogue waits for the player. Timed text can be set to wait. Everything can be paused, including cutscenes. Pause and Settings, with the sound controls, stay within reach during dialogue. **If dialogue appears letter by letter,** one press shows the whole line and the next moves on. With reduced motion, the whole line appears at once. Speech reads the speaker's name and then the line, once. **A slow [passage](../design/gameplay/hidden-object-rules.md#passages-between-states) between states** shows a named Skip button and can be paused from its first moment, with the mouse or the keyboard. Any text on it shows again afterwards and waits for the player. If it waits for the game's own speech, that wait ends by itself, even if the speech fails. It never waits for a system screen reader. | [XAG 116][xag116]; XAG 108; judgment on typed text, on Settings during dialogue and on passages | Pause at ten random moments. Let every line sit for a minute. Turn the sound off in the middle of a line, with the mouse and then with the keyboard. If text is typed, press once in the middle of a line: the rest appears and the line stays. Listen to a conversation with reading aloud on, then with a screen reader where one is supported. Each line is read once and in full. **In a passage,** open the menu at the very start, with the mouse, Tab and Back. The focus never reaches the covered picture. Let the passage run without looking: the place and time can still be read before Start. With reading aloud on, make the speech fail: the level still opens within 10 seconds of the usual time. |
| AX-23 | The current task is always one tap away. On return, the game offers a short "story so far". The case file replays each cutscene and holds a text version that also describes the pictures. | [XAG 109][xag109]; WCAG 1.2.3 | Return after a week. Say what you were doing and why, using only the game. |
| AX-24 | Level 1 teaches one action at a time by doing it, including how to choose which object a hint is for. The lesson can be repeated. | XAG 109 | After level 1, five new players each open a list entry, get a hint for an object we name, zoom in and move the view, without help. An action fails if two or more cannot do it. |
| AX-25 | Players can switch off scene movement, such as rain, mist and swaying plants, and offers of help. **Another setting softens or removes flashes and changes of light,** such as lightning, or a light that dims and comes back. On "soften", each change of light is at most half its normal size and takes at least 1 second each way. On "remove", the light stays steady within every picture. During a [scripted event](../design/gameplay/hidden-object-rules.md#12-scripted-events), it stays steady on both. A version without this setting never changes the light in a scripted event. A cut or fade from one picture to the next, or a fade that shows one thing in a new place, does not count as a change of light. The setting starts at normal. Players can reach it before the first moving image and from Pause, and the health notice in AX-29 says where it is. It adds to AX-26 and never replaces it. Reduced motion does not control it, because AX-27 allows a fade in place. | Judgment, supported by [XAG 117][xag117] and WCAG 2.2.4. For light: [XAG 118][xag118]; [Epilepsy Society][epilepsy]; [American Migraine Foundation][migraine]; judgment on the half and the 1 second | Turn off scene movement and offers of help, and watch a level for five minutes. Then, from a clean install, follow the health notice to the light setting before the first moving image. Record every cutscene, scripted event and other change of light at normal, soften and remove. Measure the changing area frame by frame, as in check 2 of [flash testing](#flash-testing-needs-two-checks). On remove, no light changes. On soften, no light changes in a scripted event, and every other change is at most half its normal size and takes at least 1 second each way. Repeat with only reduced motion on: changes of light may stay. Pause during a change of light and choose remove: the light is steady when play continues. |

**Two save signs (`PROPOSED`).** A small "Saving…" sign appears when a save has taken one second. Nothing about the tap is confirmed yet. During the wait, the player can still zoom, move the view, page through the list, use the keyboard grid and pause. Stopping speech, turning reading aloud on or off and changing the volume also keep working, and never count as the one tap that the game remembers. Hint and opening a description do nothing until the result appears. If the player pauses, the result appears, and is read aloud if that is on, when they return. A "Not saved" sign does not wait for that. A steady "Not saved" sign appears with the result if the save fails or gives no answer after five seconds, and stays through pauses and cutscenes until the latest state is saved. While it shows, later results appear without waiting. After a failed save, the game keeps trying. If a save never answers, the sign stays until the game restarts. Where it goes in cutscenes, menus and reading pages is `OPEN`, and it must never cover captions. A late save never replaces a newer one, and never undoes or repeats anything, including anything read aloud. Neither sign takes the focus, moves the picture or covers it. Both use words, never color alone, and meet AX-08 for size and AX-09 for contrast. With reading aloud on, each is announced once when it appears, and "Saved" is announced once when "Not saved" clears. The result is read first. If the player turns reading aloud on while a sign shows, that sign is read once. QT-61 in the [QA plan](../playtesting/qa-and-playtest-plan.md#the-web-version) checks this, and round 3 checks whether players notice "Not saved". If they miss it, the fallback is a page with three choices: Retry, Keep playing and Leave.

### Flashing, motion and distress

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-26 | Nothing flashes more than three times in any second, at any size, in any setting. No flicker lasts longer than five seconds. Bold stripes never fill a fifth of the screen. [Definitions](#flash-testing-needs-two-checks). | WCAG 2.3.2; [GAG: flicker][gag-flicker]; [XAG 118][xag118] | Do both checks under [flash testing](#flash-testing-needs-two-checks). A pass from an automatic tool is not enough. |
| AX-27 | One setting removes shake, parallax, animated zoom and sudden movement. Where the view, a picture layer or a figure would have moved, it changes by a cut or by a fade in place. Prefer the fade where the movement told the player something, such as moving closer within one place. A found object that would fly to the list fades out in place instead. A container view opens and closes by a cut or a fade in place, and by a cut when a hint closes it. It follows the device's own reduced-motion setting. In the first playable slice, which has no AX-25, it also stops all scene movement, such as rain, mist, swaying plants, smoke or a moving curtain. | XAG 117; [Apple][apple-hig] on fades; [Apple's Reduced Motion criteria][apple-motion] on movement that carries meaning; WCAG 2.3.3, whose definition of motion leaves out instant changes and fades in place; WCAG 2.2.2, which asks for a way to stop movement that starts by itself and lasts more than five seconds beside other content. Applying it to scene movement is our judgment | Turn on the device setting before first launch and play a level and a cutscene. Repeat with the device setting off and only the game's setting on. Nothing shakes. No view, picture layer or figure slides, lunges or zooms except by the player's own drag or pinch. If found objects leave the picture, find one: it does not travel. Open and close a container view, then let a hint close it: the view never grows out of the container, and the hint closes it by a cut. In the first playable slice, all scene movement stops too. Once AX-25 gives scene movement its own switch, ignore that movement in this check. |
| AX-28 | A setting softens sudden sounds, meaning any whose "momentary" loudness rises by more than 6 LU within one second. With it on, none is louder than ordinary speech in the game. If the game has no recorded voices, the Audio and Sound Designer sets one fixed level to use instead. Another setting turns off vibration. | [GAG: sudden events][gag-sudden]; [XAG 110][xag110]; judgment on every number | Use a standard loudness meter ([EBU][ebu]; one LU equals one decibel) at default volumes. The Audio and Sound Designer first records one reference: the highest momentary reading and the true peak of a normal, unraised line. No sudden sound has a higher momentary reading. A sound shorter than 0.4 seconds must not have a higher true peak either, because the momentary reading averages over 0.4 seconds. With vibration off, no device vibrates. |
| AX-29 | A health notice about flashing appears on the store page or web page, and at first launch before any moving image. It adds to AX-26 and never replaces it. Content notes appear on the store page or web page, in the game and before each case. Skipping a scene leaves a summary that is not graphic. | [GAG: flicker][gag-flicker]; [XAG 123][xag123]; judgment on placing the notice | Start with a clean install and find the notice, then hear it read aloud. Compare the content notes with the finished script and images. |

**With reduced motion, hints use a cut (AX-06), although AX-27 usually prefers a fade for movement that tells the player something.** The circle or outline shows the player where to look, and the return press goes back to a view the player chose. This is our judgment, and nobody has tested it.

### Before the first scene

| ID | Requirement | Based on | How to check |
|---|---|---|---|
| AX-30 | The first launch offers seven choices, or six if Joff declines AX-20: text size, reading aloud, subtitles, reduced motion, sound, hint speed and collecting with the hint button. On desktop and web there are two more: an off switch for the B key and one for the R key. One press skips them all, keeping the defaults and any speech choice already made. A player can [turn on speech without reading the screen](#turning-on-speech-without-reading). Settings can be changed at any time and are remembered. The store page or web page lists features and limits in each launch language. | [XAG 112][xag112]; [XAG 121][xag121]; judgment on skipping and turning on speech | Start with a clean install. Reach every setting before the first music, effect or moving image. Repeat with the screen covered (on the web, after pressing "Turn on sound"), then by skipping. Then use the tests under [turning on speech](#turning-on-speech-without-reading). |

### Playing with a keyboard alone

**The pointer must not need a held key.** The first desktop draft moved the pointer one pixel for each press and sped up while the key was held. From the center of the laptop's picture to a corner is about 850 single presses. That shuts out people who cannot hold a key, and people who use one switch to pick keys from an on-screen keyboard.

**We agreed a method with the UI/UX Designer (`PROPOSED`).** In the first playable slice, it is the only way to point with a keyboard. A fixed 3 × 3 grid covers the visible part of the picture. The keys 1 to 9 choose a part, and the grid shrinks to it. On the top number row, the digits follow reading order, with 1 at the top left. Number pad keys follow their own layout, with 7 at the top left and 1 at the bottom left. The digits shown match the keys the player last used. If the game cannot tell the two apart, both follow reading order, and Settings says so. The fourth digit puts a marker at the center of the last part, and Enter or Space selects there. Before that, Enter and Space do nothing, so they cannot cause a miss. By our calculation, four digits are enough on any screen for any target whose whole tap area is in view, because the last part is always smaller than the tap area (AX-18). By the same sums, three may be enough on desktop and web, so test that before changing the rule. If the target is not in view, the player first moves the view, which takes extra presses and starts the grid again. A find or an opened container also clears the digits, as soon as the game counts it and not when its result appears. Digits typed during that wait stay, unless the view changes. When the remembered tap counts, the digits clear only if they are still the ones that placed it. No pointer moves freely, and holding an arrow key does not move one.

The grid keeps the search fair and usable only if:

- it is drawn the same way in every scene, and says nothing about what a part contains;
- one key and one visible control undo the last choice, with no miss;
- the number keys work only while the picture has focus, as WCAG 2.1.4 allows;
- the marker, the grid and the focus outline use a light line beside a dark line, so that one of them has 3:1 contrast against any plain background;
- a Grid buttons setting lets a switch step through the nine parts, then "Undo step", and select at the marker. It is a setting because the game may not be able to tell that a switch is in use.

**Letter keys.** R turns reading aloud on or off. B goes back on desktop and on the web, in full screen or not. Each has its own off switch at first launch and in Settings, because speech tools can press letters by accident. Neither acts while the player types or holds Ctrl, Alt or Command, and a visible control always does the same job. In a browser, NVDA uses R, B and the digits to move around a page ([NVDA][nvda]), so they may not reach the game while it is on. Test this. The half-second guards in AX-19 apply to B as they do to Back.

**Escape in a browser.** In browser full screen, Escape is left to the browser. It only leaves full screen, and the game does not also go back. The game may not recognize full screen that the player started from the browser itself, so test that too. In a normal window and on desktop, Escape is one press of Back, unless a browser or system dialog uses the key first.

**Small browser windows.** In the interface draft, search pauses and a notice explains the problem in two cases. The first is a play area under 1024 × 576 usable CSS pixels, which are pixels after display scaling and browser zoom. The second is a larger area where the smallest layout of the controls, a whole target or a needed hint mark still does not fit. For the first playable slice we accept both limits (`PROPOSED`), if the notice offers full screen first and then the game's own text size and zoom. If the game can tell that full screen would still be too small, the notice says so instead. It must also be read aloud when reading aloud is on, and fit a width of 320 CSS pixels without sideways scrolling.

**For launch the limit is [open](#open-points).** At 200% browser zoom, a full-screen 1920 × 1080 display leaves only 960 × 540, so full screen cannot help. The example laptop at 150% display scaling leaves about 911 × 512, so its players would meet the notice even in full screen. A magnifier or voice bar docked at the edge of the screen can also make the window too small. A notice that nobody can pass would shut out some players with low vision or limited movement. So we ask for a "Continue in this window" choice that keeps the chosen name, Hint and Menu beside the picture and moves every other control into Menu. The name must stay visible, because the hint acts on it.

### Collecting with the hint button

**This setting exists only if Joff agrees.** It is for players who cannot make out the mark, and for players who tire when they must aim at a spot in the scene, such as some people who use one switch.

**The case is weaker with a keyboard than it was with touch, but it still holds.** The grid above reaches any target in view with four digits, so aiming is no longer the main reason. Three reasons remain. A player who cannot see the mark still cannot choose the right part of the grid. Someone who picks each key with one switch would need about five slow choices for each object, instead of one. With Grid buttons, stepping through the parts at one second each would take about 20 seconds for each object before the last press. That is our arithmetic, and nobody has tested it. And the [guided story](#what-we-can-offer-blind-players) needs it. If the first playable slice must shrink, this is the first of its requirements to move later.

With it on:

1. The first press marks the area, and the second marks the object, as in the current hint rules.
2. The button's label changes to "Collect", which is also read aloud. One more press collects the object.
3. For an object in a closed container, step two marks the container and the label changes to "Open" instead. The next press opens the container, in the scene or in a container view. The mark moves to the object and the label changes to "Collect". One more press collects the object, and a container view then closes by itself. If the player goes back to the scene without the object, the mark returns to the container and the label to "Open". A container view that was opened before the hint works the same way.
4. The trace works the same way, but only once the list is complete. It takes the usual two steps before "Collect". Its explanation then opens as usual.
5. After any mark appears or moves, the button ignores presses for one second (our judgment), so a double press or a shaking hand cannot collect something unseen.

The recharge and the pause still follow the separate Hint speed setting.

**Three tests:**

- With the setting on, finish a level that has a closed container, using only the hint and continue buttons. Do this with a container that opens in the scene, and again with one that opens a container view. In the second, also go back to the scene once without the object: the button shows "Open" again, and one press reopens the view.
- With it on, press the hint button as fast as possible. Nothing is opened or collected until its mark has shown for one second.
- With it off, no number of presses collects anything.

**This goes further than No wait.** The [Game Design Document](../design/game-design-document.md#how-hints-work) proposes accepting that No wait can remove the search, but there the player still taps each object. It [leaves this setting to Joff](../design/game-design-document.md#mistakes-hints-and-scoring).

### Turning on speech without reading

A player who cannot read the first screen must still be able to turn on speech. The Audio and Sound Designer has agreed the desktop and web steps with us. Everything here is `PROPOSED`.

**On desktop:**

1. If the game can tell that a screen reader is on, it works with it from the first screen and asks nothing. If the player turns one on later, the game stops asking.
2. If not, or if the game cannot tell, two large buttons fill the screen. "Read aloud" is the top half and has the keyboard focus. "Continue without reading aloud" is the bottom half. Where a desktop game cannot tell, a third button, "I use a screen reader", sits in a strip along the bottom edge, so that the top half stays one button. On the web, that choice is already on the opening page.
3. The game speaks one short, quiet line in each launch language: "To have this game read aloud, press the space bar, or click the top half of the screen." The same words are on the screen. The question starts again 10 seconds after the last language ends, until the player chooses. We name the space bar because it is easy to find by touch.
4. On this screen, moving the focus stops the question and speaks the button's name. A key that was already held down does nothing until it is let go and pressed again.
5. After "Read aloud", the game says "Reading aloud is on." After "Continue without reading aloud", it says once in each language, and shows on screen: "Reading aloud is off. To turn it on at any time, press R." If the player has changed or switched off that key, the second sentence is left out.
6. The language choice comes next. If speech is on, each language is read in its own voice.
7. While reading aloud is off, the game asks again each time it is opened, until the player first presses Start to begin a search. It does not ask when the player returns from another window. R works at any time unless the player has changed it or switched it off. A player who switches it off and cannot read the screen needs a screen reader or help to find the Read aloud control.

**On the web,** a browser may block sound until the player presses something, and a page cannot tell whether a screen reader is on. So the page starts with two buttons, and we cannot count on any recording playing before one is pressed:

- **"Turn on sound"** has the focus. Space, Enter or a click anywhere outside the other button presses it. It chooses nothing else, and the desktop steps follow from step 2. The press that turns on sound never also presses "Read aloud". This button returns each time the page is opened, because the browser may ask for a new press.
- **"I use a screen reader"** starts the game with reading aloud off and does not ask the question. It appears only if the game really works with screen readers in a browser. If it does not, the page says so.

**When the game knows that a screen reader is on, it does not talk over it unless the player asks.** It knows if it can detect one, or if the player has said so. The game's own reader then starts switched off. Where it cannot tell, the question may play over the screen reader until the player moves the focus or chooses. A player may still want it, because we found no screen reader on desktop with a Filipino voice. If they turn it on, the game keeps its labels available to the screen reader, and the player quiets one of the two.

**Two gaps remain:**

- **Silence at the start:** a player who cannot read the screen and has no screen reader on gets no help while the volume is off, or on the web before the first press.
- **Braille:** the game's own reader gives nothing to a braille display. That needs an engine that works with screen readers.

The spoken lines and button names should be recordings, so that they work without a Filipino voice on the device. These are the only sounds allowed before the settings, apart from reading aloud once it is on. This is our judgment, and the UI/UX Designer may choose another way that passes the same check.

**Six tests for desktop and web. Run each on every supported desktop system and browser, except the touch test, which needs only one, because each repeat needs another new person. Keep the screen reader off except in the last:**

- **Asked again:** after a clean install, or in a browser with its stored data cleared, wait. On the web, press "Turn on sound" first. The question is spoken in each launch language and starts again after 10 seconds. Choose "Continue without reading aloud" and hear once how to turn speech on. Close the game before the first search and open it again: the question returns, and the other choices are kept.
- **Asked no more:** press Start at the first search, close the game and open it again. The question is not asked, and R still turns speech on.
- **One key, any time:** press R in the scene, the list, the settings and a cutscene. Each time the game says that reading aloud is on or off. Change the key, then switch it off: R does nothing, and the setting on screen still works.
- **By touch alone:** cover the screen, and seat someone who has not seen these screens at the keyboard. On the web, press "Turn on sound" for them. Then give no help. They pass if they turn speech on within five minutes. The five minutes is our judgment, and this does not replace testing with blind players.
- **One press, one action:** hold the space bar while the game opens, and on the web hold it on "Turn on sound". Repeat both with Enter. Neither key turns reading aloud on.
- **With a screen reader:** on desktop, start with it on. If the game can detect it, the question is not asked. If not, moving the focus stops the question, and "I use a screen reader" can be reached. Either way, the screen reader reaches and names every control outside the picture. Where the game can detect it, turn it off, start again, and turn it on while the question plays: the question stops. On the web, choose "I use a screen reader": the game's own reader stays silent, and the same controls can be reached.

#### On phones, for the mobile version

These steps come from the earlier phone design and passed review. **A phone has no keyboard, so the player answers by touch.**

1. If the phone's own screen reader is on, the game works with it from the first screen and asks nothing. If the player turns it on later, the game works with it at once and stops asking.
2. If not, the game speaks one short, quiet line in each launch language: "To have this game read aloud, hold the phone sideways and tap the top half of the screen." The top half is one large button. The bottom half is another, labelled "Continue without reading aloud". After a tap there, the game says once in each language, and shows on screen: "Reading aloud is off. To hear this question again, close the game now and open it." The player does not have to wait for this to finish.
3. The question starts again 10 seconds after the last language ends, until the player chooses. The same words are on the screen, for anyone whose phone is muted.
4. The language choice comes next. If speech is on, each language is read in its own voice.
5. If no screen reader is on and reading aloud is off, the game asks the speech question again each time it is opened, or returned to from another app or a locked phone. It stops asking once the player first presses Start to begin a search. Until then, it also asks a player who turned speech on and then off again. After each answer, the game continues where the player left off. All other choices are kept. After that first Start, the game never asks again, even if speech is turned off later. The way back is the phone's own screen reader or help from someone who can see Settings.
6. On an iPhone set to silent, neither line in step 2 makes a sound. Once the player turns reading aloud on, speech plays even on silent, because the player asked for it. [Apple advises][apple-audio] that a silent device play only sound that people start themselves. Counting reading aloud as sound the player starts is our reading, because Apple does not mention it.

**On phones, four gaps remain** for a player who cannot read the screen and has no screen reader on:

- **No sound:** they will not notice the question on a silent iPhone, or on any phone with its media volume at zero.
- **Rotation lock:** the picture may be upside down in their hands, so they may tap the wrong half.
- **Getting the question back:** they may not be able to close and reopen the game. [Apple's steps][apple-quit] have the player find the app among others and swipe it away, which we think needs sight. Locking and unlocking the phone also brings the question back and may be easier, but the spoken line does not say so, and nobody has tested either. `PROPOSED` for a later review: the spoken line could tell the player to lock and unlock the phone instead of closing the game. If Siri or Google Assistant is set up, the player can ask it to turn on the screen reader instead ([Apple][apple-vo], [Google][google-tb]).
- **Finding controls:** we have not yet designed how they hear a control's name before pressing it. Until then, turning on speech does not mean they can use the menus.

The lines in step 2 should be recordings, as on desktop. They are the only sounds allowed before the settings, apart from reading aloud once it is on. "Hold the phone sideways" assumes landscape play only, so reword it if Joff chooses portrait as well (AX-36).

**Six tests for the mobile version. Run them on an iPhone and an Android phone, except the silent test, which needs an iPhone, and the touch test, which needs only one phone. Keep the screen reader off except in the last test, and the sound on except in the silent test:**

- **Asked again:** after a clean install, wait without tapping. The question is spoken in each launch language, and starts again 10 seconds after the last one ends. Tap the bottom half and hear once how to get the question back. Choose a language and a larger text size, press the Start that closes the settings, and leave during the opening. Return once from another app, once from a locked phone and once after closing the game fully, and tap the bottom half each time. Each time the question is spoken again, the text size is kept, and the game continues from the opening. After a full close, that may be through Resume.
- **Asked no more:** then press Start at the first search, close the game fully and reopen it. The question is not asked.
- **Speech stays on:** from a clean install, tap the bottom half, close the game fully, reopen it and tap the top half. Skip the settings. The next text is read aloud. Close the game fully and reopen it: text is still read aloud, and the question is not asked. Before the first search, turn reading aloud off in Settings, close the game fully and reopen it. The question is asked.
- **By touch alone:** run this one on one phone. Repeating it on the other phone is optional and needs another new person. Turn rotation lock off. Hand the phone, held upright and with its screen covered, to someone who has not seen these screens. After the question plays, guide their first tap to the bottom half, then give no more help. They pass only if they turn speech on within five minutes and before pressing Start at the first search. The five minutes is our judgment. This may fail until the last two gaps above are closed. It does not replace testing with blind players.
- **On silent:** set an iPhone to silent, with its volume up, after a clean install. The question appears but makes no sound. Tap the bottom half: the second line makes no sound either. Close the game fully, reopen it and tap the top half: reading aloud is heard.
- **With a screen reader:** from a clean install with VoiceOver or TalkBack on, the question is not asked, and the screen reader can reach and name every control on the first screen. Repeat with it off, and turn it on while the question is playing: the question stops, and the same controls can be reached. Repeat once more, turning it on after the first search has begun with speech off: it can reach and name every control outside the picture, and the question is not asked.

### What the first playable slice should prove

**We propose 19 of the 30 for the slice:** AX-01 to AX-09, AX-12, AX-13, AX-17 to AX-21, AX-26, AX-27 and AX-30. AX-20 is included only if Joff agrees. AX-04 is included either way, but it asks for clear drawings only if Joff chooses them. With silhouettes, each description must also say in words what the shape cannot show. The rest of AX-04 applies to both. Each of the 19 is costly to add once the art, layout or engine is fixed. The other 11 mostly add text, sound or settings, which can follow without redrawing a scene. If anyone outside the team plays the slice, add the health notice from AX-29. If the slice is to change the light in a scripted event, bring the light setting in AX-25 forward too. Without it, the light there stays steady.

That is a large share for one level and two cutscenes, and we have not estimated time or money. The main costs are:

- **Object pictures (AX-04):** at 10 objects a level, 10 for the slice and 60 for the generic six-level case, whichever kind Joff chooses. With clear drawings, the generic case also needs 5 silhouettes for list entries. A real case needs one picture for each object it lists. The count of 10 is the desktop plan, `PROPOSED` and calculated, not tested ([Q-012](../management/open-questions.md)).
- **Larger scene art (AX-03):** see the [picture widths](#sharp-zoom-needs-larger-pictures).
- **Speech (AX-12):** every line of text in each launch language, including Filipino on every platform.
- **Device tests (AX-21):** a small laptop, a larger screen, each supported browser, a keyboard and one switch. Phones wait for the mobile version. If the slice must shrink, keep the keyboard and switch tests and move the voice test later. Changing the game keys can wait until launch, if the slice is built so that it can be added.

**Checks by our team are not enough.** Simulations show what an image loses, not what a disabled player experiences. Before the slice is accepted, we recommend paid tests with players who have low vision, color blindness, hearing loss, limited movement and cognitive disabilities, including Filipino speakers ([GAG: playtesting][gag-test]). No tests are approved or scheduled.

## Later

| ID | Feature | Why it can wait | How to check it when built |
|---|---|---|---|
| AX-31 | Guided story for blind players, described [below](#what-we-can-offer-blind-players) | It needs AX-12, AX-23 and, if Joff agrees, AX-20 first. | Blind players finish a case without sighted help. |
| AX-32 | Spoken descriptions in cutscenes ([XAG 111][xag111]) | The text version in AX-23 covers the content at launch. | Blind listeners retell the scene. |
| AX-33 | Filipino Sign Language for cutscenes | It needs Deaf Filipino signers and a budget. [Republic Act 11106][fsl] names it the national sign language. We have not assessed whether that law applies to games. | Deaf Filipino reviewers approve the signing. |
| AX-34 | High-contrast interface at 7:1, text colors, and scene brightness and contrast (XAG 102) | The research shows only small gains for scenes. AX-09 covers text. | Measure 7:1. Test with low-vision players. |
| AX-35 | A calmer search: fewer listed objects, or one part of the scene at a time | The clutter evidence is mixed, and we found no test in a game. | Compare completion and tiredness with and without it. |
| AX-36 | **Mobile only.** Portrait as well as landscape play, for phones fixed to a wheelchair or bed ([GAG: orientation][gag-orient]; WCAG 1.3.4) | It no longer holds up the first art, which is framed for desktop. On the iPhone SE, a wide scene held upright is about 58 × 33 mm, less than half its landscape area. **Decide before anyone frames the closer views for mobile.** | Finish a level in each orientation. |
| AX-37 | Controller support, on any platform (XAG 107). Changing the keyboard keys has moved to launch, in AX-21. | A keyboard and mouse cover the first desktop version, and Joff has not chosen systems or a store. | Finish a case with a controller on each supported system. |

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
> You do not need to hear, tell colors apart or react quickly. On a computer, you can play with only a mouse or only a keyboard, and you never have to hold a key. On a phone, you can play with one finger.

Use this text only when tests show that each sentence is true. The sentence in brackets stays only if Joff agrees to AX-20.

## What this changes for other work

| Work | Effect |
|---|---|
| Rules | Follow AX-06, AX-07 and AX-19 for hints, timers and taps. Say what a click and a key press do wherever a rule says tap. Add AX-20 if Joff agrees. With that setting on, someone could finish a level without searching or tapping the scene. |
| Planning | Add the slice costs above to the slice estimate. Consider the [changes to the minimums](#check-of-the-existing-minimums). |
| Levels and story | Budget extra playing time for low-vision players. Write a plain description for every object and trace, a text version of every cutscene, and a "story so far". |
| Art | **Portrait play no longer holds up the first scene,** because it concerns the mobile version only (AX-36). Check each scene in grayscale before approval. Supply art [wide enough for the zoom](#sharp-zoom-needs-larger-pictures), and a separate picture of each object: a clear drawing if Joff chooses that, or a silhouette (AX-04). Avoid flickering lamps and large areas of bold stripes, such as louvers or corrugated metal. List every light that changes brightness, for the flash check. Keep scene movement and changes of light on layers that can be switched off (AX-25). |
| Audio | Separate five volume groups, mark the sounds that need captions, record the speech reference for AX-28, and measure sudden sounds against it. Record the first-launch lines and button names under [turning on speech](#turning-on-speech-without-reading), and the names of controls. Plan for [spoken Filipino](#filipino-speech-is-a-gap-on-most-devices) on every platform. |
| Interface | **On desktop and web,** follow the text and subtitle sizes in AX-08 and the [keyboard rules](#playing-with-a-keyboard-alone). By the ratio measured in the interface draft, font settings of 20 and 40 pixels give letters about 19 and 38 pixels tall, which pass. Measure the final typeface. **On phones, long names need wrapping or a reading screen at 4.6 mm.** We measured *Punit na sobre ng liham* in the draft's two substitute fonts. It needs about 630 to 720 of the 688 pixels in the iPhone SE strip, and 505 to 580 of 411 on the Galaxy A07. The draft's enlarged strip, about 5 mm on the SE and 6 mm on the A07, already passes 4.6 mm. Controls of 14 mm are 180 pixels on the SE. They do not fit the draft's 116-pixel side rails and need their own layout. |
| Engine | Make AX-12, AX-21, sharp zoom, text scaling and device settings part of the RB-08 comparison, on desktop and in browsers first. The sound files for reading aloud add to the web download. |
| Testing | Add the checks above to the test plan. They need a small laptop, a larger screen, each supported browser and desktop system, a switch, a flash analyzer and a loudness meter. The mobile version adds real iPhones and Android phones. |

### Sharp zoom needs larger pictures

A picture stays sharp when it has at least one source pixel for each screen pixel at full zoom. We calculated these for a 16:9 picture. The widths come from the UI/UX Designer's drafts, except the two rows where we assume the picture fills the screen.

| Example screen | Picture on screen | Source width for 2× | Source width for 3× |
|---|---:|---:|---:|
| 24-inch, 1920 × 1080, with a column beside the picture | 1,536 px | 3,072 px | 4,608 px |
| Laptop, 1366 × 768, with a column beside the picture | 1,088 px | 2,176 px | 3,264 px |
| 1920 × 1080, picture filling the screen | 1,920 px | 3,840 px | 5,760 px |
| *Mobile:* iPhone SE, 1334 × 750 | 1,088 px | 2,176 px | 3,264 px |
| *Mobile:* Galaxy A07, 1600 × 720 | up to 1,136 px | 2,272 px | 3,408 px |
| *Mobile:* long phone, 2400 × 1080, picture filling the screen | at most 1,920 px | 3,840 px | 5,760 px |
| *Mobile:* tablet, 2160 × 1620 | up to 2,160 px | 4,320 px | 6,480 px |

**The 3,840-pixel example source in [object size](object-size.md) covers 2 times zoom on both desktop examples,** even when the picture fills the 1920 × 1080 screen. It covers 3 times on the laptop but not on the 24-inch, where the limit is 2.5. On mobile, it covers 2 times on all three phones, and 3 times only on the SE and the A07. A 5120 × 2880 display would need 8,192 or 12,288 pixels, which may not be worth the cost on a picture already about 480 mm wide.

### Filipino speech is a gap on most devices

**In the lists we could read, no desktop screen reader came with a Filipino voice.** Two browsers show signs of one. We read documents and tested no device.

| Where | Filipino voice? | Source |
|---|---|---|
| Windows Narrator | Not listed | [Microsoft][narrator] |
| NVDA, a free Windows screen reader | None found. On Windows 10 and later it uses Windows' own voices by default, and Microsoft's list above has no Filipino. eSpeak NG, which comes with NVDA, has none either | [NVDA][nvda]; [eSpeak NG][espeak] |
| JAWS, a paid Windows screen reader | Probably not. The maker's own list was blocked to us | [A reseller's list, 2023][jaws] |
| VoiceOver on macOS 27 | Not listed | [Apple][mac-langs] |
| Edge on desktop | Two online voices, Angelo and Blessica, in a 2022 user report. Microsoft calls such voices cloud powered, so we expect them to need a connection and to send the text to Microsoft | [User report][edge-voices]; [Microsoft on cloud voices][edge-cloud] |
| Chrome on desktop | None among its own online voices. The code for its reading mode names four Google Filipino voices. We have not checked whether players get them, or whether a web page can use them | [Online voices][chrome-voices]; [reading mode][chrome-reading] |
| Firefox and Safari | Not checked | |

**So a recorded reader still makes sense, and more strongly than when only the iPhone was in view.** One set of recordings can serve desktop, web and mobile. A Filipino voice shipped inside the game is the strongest alternative: it could read new text without a recording session, but we have not checked its quality, license or size. Browser voices cannot be the plan. Edge's probably need a connection, and we have not shown that a game can use Chrome's. Neither choice makes a screen reader speak Filipino.

**We recommend this launch condition (`PROPOSED`): no version in Filipino is released, on any platform, until the game can read its Filipino text aloud.** Recordings or a built-in voice would both meet it. It would not hold back a version with English text only. The earlier wording named only the iPhone, but the gap is wider on desktop. The condition applies to each version when it is released, so a desktop release does not wait for iPhone tests. Leaving Filipino reading out of any version leaves a known barrier, so only Joff can accept it.

The Technical Architect and the Audio and Sound Designer should cost the recordings and the built-in voice under RB-08 and RB-09.

#### Filipino speech on iPhone is a gap

This is evidence for the mobile version. Google lists Filipino among the languages its [TalkBack][talkback] screen reader supports. Apple's [iOS 27 list][apple-langs] for VoiceOver does not include it, so an iPhone may have no built-in voice for our Filipino text. We did not test a device or look for add-on voices.

### Engines differ on screen readers

This is one input to RB-08, not a recommendation. Pages were read on 27 Dec 2026.

| Engine | Desktop | Web | Mobile |
|---|---|---|---|
| Godot 4.8 | [Supports screen readers][godot-server] on Windows, macOS and Linux. Support [arrived in 4.5][godot-45], and that release page said it was "still in its experimental phase". The game can [ask whether a screen reader is on][godot-active], and the answer may be "unknown". | Not listed. A [community add-on][godot-aria] puts hidden page elements over the game and calls itself experimental | The [release notes][godot-notes] and source include iPhone and Android, but the [reference page][godot] omits iPhone. An [open report][godot-voiceover] says VoiceOver cannot reach any control in 4.8. It adds that a newer version of a library that Godot includes, released on 6 Dec 2026, fixes the fault. We have not tested that. Its separate [text-to-speech feature][godot-tts] does list iPhone, so a game could speak its own text there if the phone has a voice for the language. |
| Flutter 3.50 | [Names tools for testing][flutter-at] with Narrator, NVDA, VoiceOver and Orca. An [open report][flutter-hint] says hints never reach desktop screen readers. The Technical Architect found no reliable way to tell that one is on. | [Supports VoiceOver, JAWS and NVDA][flutter-at], but only after the player presses [a hidden button][flutter-web] or the game turns it on in code | Supports VoiceOver and TalkBack |
| Unity 6.7 LTS | [Supports Narrator and VoiceOver][unity], but no other desktop screen reader. The team must describe every element by hand. Without that work, a Unity game [cannot be used while a screen reader is on][unity-default]. The game can ask whether one is on. | Not listed on the same page | VoiceOver and TalkBack, with the same work |
| Unreal | [Supports Windows screen readers][unreal], and calls the feature experimental | Not mentioned | VoiceOver on iPhone. Android is not mentioned |

We have tested none of these. **We do not expect Godot, Flutter or Unity to tell the web version that a screen reader is on.** The pages for that feature in [Godot][godot-active] and [Unity][unity-default] do not list the web. For Flutter, we rely on a report from the Technical Architect. So the web version always offers the choice under [turning on speech](#turning-on-speech-without-reading).

**In a browser, we expect Godot and Unity to give a screen reader nothing by default.** Neither lists the web as supported, and we have not tested it. The web version could still read its own text aloud, but players who use braille would get nothing. The Technical Architect proposes a small layer of ordinary page elements that repeats our buttons and text, and a test of it. Until that test passes, count this as a known barrier. If it fails and Joff still wants one of those engines, he should decide whether to accept it.

**A browser may block sound at first.** Browsers usually wait for what the HTML standard calls user activation. Most key presses and clicks count, but Escape does not ([HTML][html-activation]). Godot's guide suggests [asking for a press on an opening screen][godot-web]. In a nearly empty test page in headless Chromium, Tab, A, Space and Enter each allowed sound, and Escape and Shift did not. We tried no other browser. The Technical Architect reports that all three engines can start from an ordinary web page, so "Turn on sound" can be a button that a screen reader can use, and expects Safari to be the strictest.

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

**Other launch requirements can wait, because the document's Accessibility section covers only the slice.** The document does not mention these yet: writing in pictures as text (AX-10), captions for important sounds (AX-14), mono sound (AX-16), dialogue that waits for the player (AX-22), a text version of each cutscene (AX-23), a way to repeat the lesson (AX-24), a separate switch for scene movement (AX-25; in the slice, reduced motion stops it), a setting for flashes and changes of light (AX-25), switching off vibration (AX-28), and health and content notes (AX-29). The health notice is needed sooner if anyone outside the team plays the slice.

**The collect setting has a cost that Joff should weigh for AX-20.** Even at Standard speed, someone could finish a level without looking at the picture, because hints are unlimited. For 10 objects that takes at least 4.7 minutes, of which 4.5 are recharges.

Other changes to consider:

- **Desktop first (Game Planning Lead):** the document speaks only of the phone's own switch, voice and pointer tools. Add playing with a keyboard alone, never holding a key, changeable keys by launch, and Filipino read aloud on every platform.
- **Object pictures (Game Planning Lead):** the document leaves open whether a description shows a silhouette or a clear drawing. We still recommend the clear drawing (AX-04).
- **Creative pillars (Game Planning Lead):** add "a difference in color alone" to what [pillar 2](../planning/creative-pillars.md) rejects.
- **Cutscene format (Cutscene Director):** motion comics and parallax must work as still images with cuts or fades.

Nothing we read supports or contradicts a 30-second recharge.

## Where sources conflict

- **Tap size on desktop.** A mouse needs less room than a finger, but we keep 9 mm because touch laptops and shaky hands need it. For controls, that is 33 pixels on the 24-inch and 40 on the laptop, above WCAG's 24 but below its highest level of 44. The 14 mm setting makes them 51 and 62 pixels. **For objects, the square is a share of the picture,** so that one layout works at every window size: 154 of its 3,840 units, with gaps of 35. In full screen at the starting zoom, that is about 62 pixels (17 mm) on the 24-inch and 44 pixels (9.9 mm) on the laptop. In a 1280 × 720 window it is about 40 pixels, or 9.1 mm on the laptop. **On a denser screen the same square is smaller.** On a 14-inch 1920 × 1080 laptop at 100% display scaling, it is about 9.9 mm in full screen but only 6.5 mm in that window. The 14 mm setting makes the square 238 units: about 26 mm on the 24-inch and 15 mm on the laptop in full screen, and 14.1 mm on the laptop in that window. In a perfect grid with those gaps, 112 squares of 238 units fit the picture, against 15 areas of 14 mm on the iPhone SE. So the UI/UX Designer could try to meet 14 mm at the starting zoom on desktop.
- **Tap size on phones.** WCAG asks for 24 CSS pixels at its middle level and 44 at its highest. Apple gives 44 points as the default, about 6.9 mm on the iPhone SE, and 28 as the minimum. Android recommends 48 units, about 9 mm. GAG recommends at least 9.6 mm on phones. XAG asks for 15 mm on phones and 24 mm on tablets. **A floor of 9 mm meets Android and exceeds Apple, but misses GAG by a little and XAG by a lot. The 14 mm setting still misses XAG's 15 mm.** By our calculation, as many areas of 9.6 mm fit on the SE as of 9 mm, so the UI/UX Designer could meet GAG without losing objects there.
- **Why 14 mm waits for full zoom on phones.** On the SE, at most 15 areas of 14 mm fit at the starting zoom, even in a perfect grid with 2 mm gaps. In random layouts with a fifth of the picture unusable, the [hidden-object rules](../design/gameplay/hidden-object-rules.md#do-the-objects-fit-on-a-phone) estimate that only about 6 objects and the trace would fit. Centers 11 mm apart are too close for 14 mm areas, but at 2 times zoom they are 22 mm apart. Below full zoom, areas should grow only as far as the gap allows.
- **Text size on desktop.** XAG asks for 18 pixels on a 1080p PC and 36 on a 4K one. It does not say what a smaller screen needs. On a 4K screen at 100% display scaling, our 18 would miss that, so AX-08 asks for 36 there. We use 18 on both examples. That is 5.0 mm on the 24-inch and 4.1 mm on the laptop, which looks slightly larger from its closer seat. On a 14-inch 1080p laptop set to 100% display scaling, it is only 2.9 mm, so the player would need the larger text setting.
- **Text size on phones.** Apple's default is 17 points. In the draft interface, that makes letters about 2.5 mm tall on the SE, measured the same way as XAG's 4.6 mm. We follow XAG on reading screens because it was written for games. **A 17-point default in the search strip would depart from Microsoft's guideline**, which asks for 4.6 mm by default and growth to about 9.2 mm. We accept testing it because a taller strip shrinks the picture, and only if the player can enlarge the strip and open the same text on a reading screen with one tap.
- **Subtitle size.** XAG lets subtitles use its text minimum, 18 pixels on a 1080p PC, and asks for growth to twice that, 36. GAG asks for at least 46 on a 1080p screen, by default or as an option. We chose 46 as the default at 1080p, because a cutscene has no object list competing for space, and the same share of the height elsewhere. **Growth stops at 150%, not 200%.** That gives 69 and 50 pixels, both above XAG's 36. WCAG 1.4.4 leaves captions out of its 200% rule, but without voice acting our subtitles are the dialogue itself, so that exception may not cover them. Players who need more than 150% would rely on the text version (AX-23), which is not in the first playable slice. At 200%, a line of 40 characters may not fit across the screen. The Cutscene Director proposed the sizes, and we agreed the limits with them. On phones, 4.6 mm is already a larger share of the SE's screen than GAG's.
- **Flash area.** WCAG's basic level and GAG allow flashes in small areas, up to about a quarter of a defined area. XAG says about a fifth of the screen. We ignore size and use WCAG's strictest rule. **This is safer but harder to check**, because automatic tools skip small flashes.

## Open points

Each needs a comparison with players. None is settled here.

| Point | Options | What accessibility needs either way |
|---|---|---|
| Highest zoom | 2 or 3 times. On the 24-inch, 3 times needs a source 4,608 pixels wide | Object details that a low-vision tester can use, and sharp art at the chosen number |
| Smallest browser window at launch | Stop below 1024 × 576 CSS pixels, or add "Continue in this window", which keeps the chosen name, Hint and Menu beside the picture | A player at 200% browser zoom on a 1920 × 1080 screen, on the example laptop at 150% or 200% display scaling, or with a docked magnifier or voice bar, can still play |
| Default text in the phone's search strip (mobile) | 17 points (about 2.5 mm on the SE) or 4.6 mm | A setting that reaches at least 4.6 mm, offered at first launch, and the full name one tap away at 4.6 mm |
| Movement limit for a tap in the picture | 3 or 4.5 mm | Taps from players with tremor count, and moving the view does not collect anything |
| Look of the hint circle | Full ring, broken ring, or dimming around it | A mark that works in grayscale and covers no required object |

## Decisions this needs

The Project Manager should carry these to Joff with the Stage 5 proposal. None is decided. **Desktop first changes three of the six.** Reading Filipino aloud now concerns every platform. Portrait play waits for the mobile version. The collect button stays, for different reasons. The other three stay as they were.

| Decision | Our recommendation | Strongest alternative |
|---|---|---|
| Release a game whose search blind players cannot play | Accept, state it openly, and plan option A as the first addition | Build option A for launch, which delays release |
| Let a player collect a hinted object with a button (AX-20) | Yes, as a setting that is off by default and offered at first launch. A keyboard can now reach any spot, so the main reasons are players who cannot see the mark, players who tire, and option A. The cost is that someone could finish a level without looking at the picture, even at Standard speed | Require a tap on the object. This keeps one search action for everyone, but leaves out players who cannot see the mark, is slow with one switch, and rules out option A |
| Portrait play on phones (AX-36), **not needed yet** | Ask him when mobile planning starts, before anyone frames the closer views. Our lean stays landscape only, either way up, stated on the store page, after the Art Director has tried one composition upright | Support both. This serves players whose phone is fixed upright, but needs a second layout and more than halves the picture on a small phone |
| Release a version in Filipino that cannot read its Filipino text aloud, **on any platform** | No. Cost recorded speech first. One set of recordings can serve desktop, web and mobile | Accept the gap for the first desktop version and state it. This would put off recording about 204 to 234 Filipino clips for the first level and its two cutscenes, very roughly 9 to 22 minutes of speech, plus new recordings when text changes ([audio estimate](../audio/audio-research.md#how-much-sound-would-one-slice-need)). Players who cannot read the text would depend on a Filipino voice that we did not find in any desktop screen reader we checked |
| Launch without sign language (AX-33) | Accept for launch, and ask Deaf Filipino players what they want | Sign the opening and ending of the first case |
| What picture an object description shows (AX-04, [Q-029](../management/open-questions.md#for-joff-after-stage-4-research)) | A clear drawing. We expect it to help players who find shapes hard to read or do not know the object's name, but nobody has tested this. At 10 objects a level (`PROPOSED`), the slice needs 10 pictures. The generic six-level case needs 65: 60 clear drawings, and 5 silhouettes for list entries that show a shape instead of a name. All are separate from cutscene art | A silhouette. It needs the same number for the slice, and 60 for the generic case, because those 5 list entries can reuse the silhouettes from their descriptions. We expect each one to take less work than a clear drawing, but nobody has priced either. A silhouette shows no color, material or inner detail, so each description must say in words what the shape cannot show |

## What we could not verify

- We tested no build, scene or device, because none exists for BAKAS. No disabled player has reviewed this page.
- We checked voices and screen readers in documents only. We ran no screen reader, and used no browser except headless Chromium, on a nearly empty test page.
- The desktop sizes and the number of key presses are calculated. Nobody has tried the grid, the subtitle sizes or the first-launch steps, and a native speaker has not checked the Filipino wording, which is not written yet.
- We have not checked how well a system's own on-screen keyboard, voice grid or magnifier works over a game that fills the screen.
- We found no study of asking players to find something a second time. The game does not say that a player already tapped the trace, so players with memory difficulties, magnification or reading aloud may search twice for the same place. Hint is ready at once. Nobody has tested whether that is enough.
- We tried a passage only in the rough prototype, in headless Chromium, without a real screen reader. We searched [ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) for a way for a page to learn that a screen reader has finished speaking and found none, but we did not read it in full. The 10-second limit on waiting for speech is our judgment.
- We read only the abstracts of the CueSee, outline-enhancement and ADHD studies.
- We found no study of a single slow change of light in people with photosensitive epilepsy, migraine or low vision. The limits for "soften" in AX-25 are first values that nobody has tested.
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
| Apple, Google, Microsoft, Unity, Godot, Flutter, Unreal, NVDA, eSpeak NG and Chromium pages | Makers' own documentation | High for what they claim to support. Changes often, so check again before deciding |
| HTML standard | The web's own specification | High for the rule. Browsers may differ |
| Edge voices report, 2022; JAWS reseller list, 2023 | One user's listing, and a shop's help page | Low to fair. Old, and not from the makers |
| [RNIB report, 2022][rnib] | Survey of 464 people and interviews with 21 | Good on barriers. Mostly UK and US. A majority were recruited through sight-loss groups. Weak on genre percentages |
| Luo; Satgunam; CueSee; cerebral visual impairment; ADHD | Peer-reviewed lab studies | Good but small. None tested a game |
| ImageAssist; Surveyor | Peer-reviewed studies, nine participants each | Good for ideas, too small for firm conclusions |
| [Cruz and others, 2010][pjo] | *Philippine Journal of Ophthalmology* | Good for one school. Not national |
| Stories of Blossom review | One low-vision reviewer, with a free copy | One person's experience |
| BROK page and interview | The developer's own claims | Interested party |
| Store reviews | Anonymous players. One set is on a third-party site | Low. Examples only |
| [Epilepsy Society][epilepsy] and [American Migraine Foundation][migraine] pages | Advice from health charities | Good for what can affect people. They set no limits for games |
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
[win-osk]: https://support.microsoft.com/en-us/accessibility/windows/use-the-on-screen-keyboard-osk-to-type
[win-voice]: https://support.microsoft.com/en-US/accessibility/windows/voice-access/use-the-mouse-with-voice
[mac-switch]: https://support.apple.com/guide/mac-help/use-switch-control-mh43607/mac
[narrator]: https://support.microsoft.com/en-us/accessibility/windows/narrator/appendix-a-supported-languages-and-voices
[nvda]: https://api.nvaccess.org/releases/stable/documentation/en/userGuide.html
[espeak]: https://github.com/espeak-ng/espeak-ng/blob/master/docs/languages.md
[jaws]: https://sastltd.zohodesk.eu/portal/en/kb/articles/freedom-scientific-blv-software-product-synthesiser-languages-list-4-8-2023
[mac-langs]: https://www.apple.com/macos/feature-availability/
[edge-voices]: https://github.com/MicrosoftEdge/WebView2Feedback/issues/2660
[edge-cloud]: https://blogs.windows.com/msedgedev/2019/08/14/cloud-powered-voices-microsoft-edge-chromium
[chrome-voices]: https://github.com/chromium/chromium/blob/main/chrome/browser/resources/network_speech_synthesis/mv3/manifest.json
[chrome-reading]: https://github.com/chromium/chromium/blob/main/chrome/browser/resources/side_panel/read_anything/read_aloud/voice_nature_naming.ts
[godot-active]: https://github.com/godotengine/godot/blob/master/doc/classes/DisplayServer.xml
[godot-web]: https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html
[flutter-web]: https://docs.flutter.dev/ui/accessibility/web-accessibility
[html-activation]: https://html.spec.whatwg.org/multipage/interaction.html
[godot-server]: https://docs.godotengine.org/en/stable/classes/class_accessibilityserver.html
[godot-45]: https://godotengine.org/releases/4.5/
[godot-aria]: https://github.com/btzr-io/godot-aria
[flutter-at]: https://docs.flutter.dev/ui/accessibility/assistive-technologies
[flutter-hint]: https://github.com/flutter/flutter/issues/192782
[epilepsy]: https://epilepsysociety.org.uk/about-epilepsy/epileptic-seizures/seizure-triggers/photosensitive-epilepsy
[migraine]: https://americanmigrainefoundation.org/resource-library/photophobia-migraine/
