# Hidden-object rules

**Owner:** Gameplay Designer. **Version:** 0.33, 29 Dec 2026. **Phase:** pre-production. The Game Design Expert's review passed v0.6 on 27 Dec 2026. Version 0.7 changed the scene checks to match the QA review and clarified the return control. Version 0.8 split the paper test into experienced players and newcomers. That split passed independent review with minor fixes, which version 0.10 applies. Version 0.13 added the rule for game updates in section 11. It passed independent review with minor fixes, which version 0.14 applies. Version 0.15 marked the picture in a description as open. It passed independent review with minor fixes, which version 0.16 applies. Version 0.17 added the container view in section 5 and an untested estimate about real object sizes. Both passed independent review with minor fixes, which version 0.18 applies. The review did not reproduce the estimate. Version 0.19 adds points about the container view from the accessibility check, and a limit of the size estimate. They passed independent review with minor fixes, which version 0.20 applies. Version 0.21 says that the Size, Room and Hint circles checks cover every layout the game offers. That wording passed independent review with minor fixes, which are included. Version 0.22 makes two small edits from the independent reviewer. Version 0.23 plans for desktop first ([D-037](../../management/decision-register.md#d-037-put-desktop-first-then-web-then-mobile)), sets 10 objects a level, and rewrites when the game saves and what happens if saving fails. The independent review asked for changes. Version 0.24 makes them, uses the independent check of the layout trial, and includes the changes from a second independent review of the text on saving and the keyboard grid. It also adds later rulings on saving. The same reviewer then checked the changes to that text. Version 0.25 says that the layout trial did not test the Spread check, and that no first-level layout we checked passes it. That change passed independent review with minor fixes, which are included. Version 0.26 adds [scripted events](#12-scripted-events), says how to measure depth, and allows more than one light source. It also says that the rearranged first-level room now passes the Spread check in the model. The UI/UX Designer and the Accessibility Specialist checked the rule for scripted events and asked for changes, which are included. The Game Design Expert reviewed scripted events, depth and light and asked for changes, which are included. The Expert then passed the revised text with minor fixes, which are included. Later wording changes from the Accessibility Specialist, about the lasting change and the caption, are also included, and the Expert has not seen them. Version 0.27 proposed that a found object leaves the picture and added the [emptied picture](#the-emptied-picture) check. The independent review asked for changes. Version 0.28 makes them. It passed an independent recheck with minor fixes, which are included. Version 0.29 proposes that the game [always asks the trace question](#why-the-question-is-always-asked), even if the player noticed the trace early. The Game Design Expert agreed with that default for every level and asked for changes to the text. Version 0.30 makes them in the Expert's wording, including that every trace question must give a new fact or a new reason to look. Version 0.31 adds two connected changes. A player who noticed the trace early gets a reminder with the question, and one press of Hint then outlines the trace, as the Accessibility Specialist asked. The question also never states everything the trace shows, as the Game Planning Lead asked. The Expert passed both, and that wording is included. The version also adds two points from QA, on retesting a scene and on scoring readers, and updates the [table of changes](#changes-to-send-to-the-game-planning-lead). The Expert then reviewed version 0.31 as a whole, together with the other pages that changed with it, and passed it with fixes, which are included. No player has tested it. Version 0.32 says that a character may also tell new facts, but that the player can still work out the added fact from the trace. The Expert asked for changes to that text, which are included in its wording. Version 0.33 follows two requests from Joff. He asked for no warning when the trace is clicked early, so the early line and mark are gone, and that tap gets [no special response](#6-the-trace). **Removing the reminder and the one-press hint as well is the team's own proposal.** He also called the changes between levels and scenes too fast, so [slower passages](#passages-between-states) open each level and lead to the explanation and the cutscene. The Game Design Expert reviewed version 0.33 together with the pages it matches and asked for changes, which are included. The Accessibility Specialist passed it with minor fixes, also included, and the Cutscene Director set the time into a cutscene. Joff has not approved this page.

**Recommendation (PROPOSED):** the player finds every object on a list, then the game asks for one last discovery, the trace. List 10 objects and the trace in each level on desktop. Eight is the strongest alternative for a first level. Twelve is an option only where a measured layout shows room for it.

This page gives the exact rules, the requirements every scene must meet and a paper test. It builds on the [Game Design Document](../game-design-document.md) (GDD), which explains the loop, the trace and the hint rule. The [level progression](level-progression.md) covers case length and the level map. Joff decides the rule set ([Q-012](../../management/open-questions.md)).

**Every rule and number here is PROPOSED and untested** unless a line says otherwise. The working assumption is a desktop computer with a mouse, a touchpad or a keyboard, then the same game in a web browser. Mobile comes later (D-037), and the phone results on this page are evidence for that version only. On this page, a **tap** also means a click of the main mouse button. Three other pages inform this one: [object sizes](../../ui/object-size.md) (RB-03), [comparable games](../../research/hidden-object-games.md) (RB-02) and the [accessibility requirements](../../ui/accessibility.md) (RB-10).

**The sizes used here** come from the UI/UX Designer. In an original picture 3,840 pixels wide, the visible short side of every find is **at least 142 pixels, with a target of 177**. By calculation, the minimum still works in a 1280 × 720 window on both example screens. It fails in that window on a denser 14-inch 1920 × 1080 laptop, and the remedy is `OPEN`. A find's tap area is at least a square 154 pixels wide in that picture, with at least 35 pixels between tap areas. For phones, the page keeps RB-03's trial: a shape at least 5 mm across its short side and a 9 mm tap area, with 6 mm and 14 mm also on trial.

## The choice for Joff

All three options use the same picture, objects and trace, and all three end by explaining the trace. They differ in when the player looks for it, so switching later costs little art.

| | A. List, then trace (recommended) | B. Evidence on the list | C. Trace question from the start |
|---|---|---|---|
| What the player does | Finds the list, then answers one question | Finds the list, which includes the evidence | Sees the list and the question together, and works in any order |
| The search for the evidence | Has a moment of its own, with nothing else left to find | Is one of 11 similar searches | Competes with the list for attention |
| Strength | The question gets the player's full attention | Simplest to explain and build | The search has a purpose from the first second |
| Weakness | One more search when the player may feel finished | The key find feels like any other | An early find leaves only chores |
| Choose it if | Players remember what the trace showed | Players ignore or dislike the extra step | Players like the question but find it late |

**We recommend A** because only A gives the trace its own final search. C is the strongest alternative: it keeps the question and removes the possible delay. RB-02 found no game or study that compares these options, so this is design reasoning. "Several equal modes", an option in an earlier pre-production plan, is left out because section 4.2 of the [master prompt](../../management/master-prompt.md) wants other mechanics as occasional variations.

## Terms

- **Find:** a listed object or the trace.
- **Item:** anything in the picture that can react to a tap: a listed object, the trace or a container that opens.
- **Live item:** an item that can still react. A found object that has not left the picture yet, a found trace, and a container that has opened in place are **spent**. A container with a container view is spent only when its object is found. In option A, the trace becomes live only when Ask begins. Before that it is not spent either: the game treats a tap on it exactly like a tap on an unlisted prop.
- **Early tap:** in option A, a tap on the trace during Search. It is not a find.
- **Container view:** a separate, larger picture of one open container. It is part of the search, unlike the close view that explains the trace.
- **Unlisted prop:** anything else in the picture. It never reacts.
- **Selection area:** the item's visible shape plus a square centred on it, as RB-03 defines. On desktop and web the square is 154 pixels wide in the 3,840-pixel picture. On phones it is 9 mm. The square keeps its size on screen at every zoom.
- **Chosen entry:** the one unfound list entry that the next hint is for.
- **Level clock:** drives the hint recharge and pause. It runs in Search and Ask, including while the list, a description or a container view is open. It stops for a [scripted event](#12-scripted-events), the pause menu, settings, case file, the trace's close view and cutscenes, while the game waits for a save before showing a result, and when the game is in the background.

## Rules

### 1. The level moves through five states

| State | What happens | What ends it |
|---|---|---|
| Arrive | A [passage](#passages-between-states) opens the level. Then one or two lines appear over the picture. Taps on the picture do nothing | The player presses Start |
| Search | The level clock runs. Every listed object is live, except objects in closed containers and objects that can be collected only in a [container view](#the-container-view). The trace is visible but [not live](#6-the-trace). A hint is ready | The last listed object is found |
| Ask | One sentence replaces the list and asks for the trace, which is now live. It is the same for every player. The level clock runs. A hint is ready | The trace is found |
| Understand | A [passage](#passages-between-states) leads to a close view, which shows the trace with one or two sentences. The game saves the level as complete before this opens. If that save [fails](#if-saving-fails), it opens anyway | The player presses Continue |
| Done | The trace joins the case file. A [passage](#passages-between-states) leads to the cutscene | |

**Search always leads to Ask (`PROPOSED`).** [Below](#why-the-question-is-always-asked) are the reasons and the alternatives. After the find that ends Search or Ask, the game waits 1 second so the player can see it. During that second the level clock stops, the picture and every button ignore input, and nothing counts as a wrong tap. **Nothing has a time limit.**

Options B and C change this table and the points of rule 6 about the list and an early tap. In both, the trace is live from the start, and tapping it at any time completes its entry. In B, the evidence is an ordinary named entry, and Search ends when the last entry is found. In C, the question is the last entry on the list, so hints can point to the trace, and Search ends when every entry is complete. Neither has an Ask state, so wherever this page says that Search leads to Ask, it leads to Understand instead. In both, a trace found before the end keeps its mark until Understand. **So B and C answer a tap on the trace before the list is complete.** We do not know whether Joff's words in [rule 6](#6-the-trace) cover these options. If a test favors one of them, ask him first.

#### Passages between states

Joff's words, relayed by the Space on 29 Dec 2026, are "The transition in between levels and majors cnese are too fast there's no dramatic effect". We read "majors cnese" as "major scenes". He has not said whether this binds the finished game ([D-041](../../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)), and he gave no lengths, so **everything below is `PROPOSED`**. The first two lengths come from the rough prototype. The third is a judgment.

- **Into a level,** the picture before it fades to black. A card gives the place and the time of day, and then the level's picture fades in. This takes about 7 seconds.
- **Into the explanation,** the picture fades to black, and then the trace's close view fades in. Its text or first line comes about 6 seconds after the answering tap. That includes the usual 1 second after the tap.
- **Into a cutscene,** after Continue, the close view fades to black over about 1 second. The black holds for about 1 second, and then the cutscene's first picture fades in over about 2 seconds. The picture is complete about 4 seconds after Continue, and the first line comes about 1 second later. A skip shows the complete picture and the first line at once. In a replay, which has no cutscene, Continue returns at once to the screen where the replay was started.
- **The search keeps its pace.** Finds are as quick as before, and the last listed find leads to the question after 1 second, with no passage.
- **A Skip button shows during the whole passage and has the focus.** A click or tap anywhere except on another control, or Enter or Space, skips the rest of the passage and does nothing else. The next picture then appears at once and complete, without a fade. If the focus is on another control, Enter and Space use that control instead. A skip never presses Start or Continue. For half a second after a passage begins, and again after it ends or is skipped, those presses skip and start nothing.
- **Menu, speech and volume controls work from the first moment,** with the mouse and with the keyboard, and skip nothing. Back opens the menu. The passage waits while the menu is open or the game is in the background. The picture behind the black takes no focus, and a screen reader cannot reach it.
- **Nobody has to read the card in time.** The lines at Arrive give the same place and time, and stay until the player presses Start. With the game's own reading aloud on, the passage also waits for the card to be spoken. **That wait always ends by itself:** when the speech finishes, is stopped, is turned off, fails or has no recording, and at the latest 10 seconds after the passage would normally have ended (first value, not counting time in the menu). The player can still skip. The game cannot tell when a system screen reader has finished, so it never waits for one. Instead, the focus at Arrive starts at the place and time, not at Start.
- **It is not play.** The level clock and the time toward the offer of help stop, and nothing counts as a wrong tap.
- **It saves nothing of its own.** The answering tap has already saved the level as complete, and Continue has saved that the cutscene comes next. If the game closes on the way into a cutscene, the player returns to the start of that cutscene. A level that resumes, or that [restarts after an update](#when-an-update-changes-an-unfinished-level), opens at once in its saved state, without a passage. A replay has the passages into the level and into the explanation.
- **Fades happen in place,** so they stay with reduced motion on. Each goes in one direction only, takes at least 1 second and passes the [flash checks](../../ui/accessibility.md#flash-testing-needs-two-checks). A skip must pass them too, at any moment of the passage.

Together they add up to about 16 seconds to a level, or about a minute and a half to a six-level case. The [case length estimate](level-progression.md#case-length) does not count this yet. The strongest alternative is a card that waits for a press. It gives the player full control, but Arrive already waits for Start, so each level would open with two stops. Shorten the passages if testers skip most of them or call them slow. Inside a cutscene, the Cutscene Director owns the pace.

### 2. A tap has one result

A tap is one finger or the main mouse button, pressed and released. How long it is held does not matter, and a second finger cancels it.

**With the keyboard alone,** the player chooses a point with a fixed 3 × 3 grid over the visible part of the picture. Each key from 1 to 9 picks a part, and the grid shrinks to it. The fourth digit puts a marker at the center of the last part. A separate press of Enter or Space then taps at the marker. Before the fourth digit, Enter and Space do nothing. Digits, and undoing them, never count as a wrong tap. The grid looks, sounds and behaves the same whatever a part holds, and a hint never places the marker. In the first playable level, this is the only way to point with a keyboard. The [interface page](../../ui/interface-direction.md) covers the keys, undo and when the grid starts again.

**Nothing depends on hovering or on the right button.** Nothing in the picture reacts when the pointer passes over it. The pointer, picture, sound and any shown or spoken text stay the same. Nothing reacts to a press until the tap is complete. Otherwise, a player could find objects by sweeping the mouse, or by pressing and then dragging away. Controls outside the picture may react to hovering.

- **On a control,** a tap counts only if the press starts and ends on that control. Movement in between does not matter.
- **In the picture,** a tap counts if it starts there and moves less than the limit. On phones that is 3 mm, with 4.5 mm also on trial. On desktop and web the limit is `OPEN`, because the game cannot measure millimeters reliably and a mouse or touchpad needs its own value. The point where the press began decides the result. A longer movement is a drag, not a mistake.

Unless a [scripted event](#12-scripted-events) is playing, check these in order and stop at the first match:

1. **The half-second guard** covers the point. Nothing happens.
2. **An interface control** is under the point. Only the control reacts.
3. **A live item's visible shape** contains the point. That item reacts.
4. **A live item's selection area** contains the point. That item reacts. If there are several, the one with the nearest square centre reacts.
5. **A spent item's selection area** contains the point. Nothing happens.
6. **Anything else** is a wrong tap. During Search in option A, an early tap ends here too. It looks and sounds like any other wrong tap, but [never counts as a mistake](#7-wrong-taps).

**The half-second guard.** For half a second after a control or item reacts, taps within the area of the control or item that reacted do nothing, even if something else has replaced it there. This keeps a shaky double tap from doing two things. The time runs from the reaction, and an ignored tap does not restart it. Four kinds of control are exempt, because people press them repeatedly on purpose: the buttons that move the view, list paging, volume steps and the digits of the keyboard grid. A corner of the grid needs the same digit four times. With the larger tap setting on, the guard covers all four too, so the same digit then counts again after half a second.

A scene passes only if the selection areas of live items do not overlap. This check includes the trace, although it is not live during Search. The nearest-centre rule is a fallback that keeps one answer if a setting enlarges the areas and two of them meet. A larger setting still needs [its own placement check](#do-the-objects-fit-on-a-phone).

### 3. Finding an object

- The object gets an outline and a check mark, its name appears for 1 second, and a sound plays. Its list entry gets a check mark and is crossed out.
- **The object then leaves the picture (`PROPOSED`, and open for the finished game).** It is gone, with its shadow, by the end of that second, and stays gone until the level ends. A container view closes at the end of that second, so its picture needs no version without the object. Joff asked for this in the rough prototype only ([D-041](../../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). He has not said whether it binds the finished game. [Below](#does-a-found-object-leave-or-stay) are the alternatives.
- **How it leaves.** It fades, or moves to its name on the list. If its name is not showing, it moves to the List button. With reduced motion on, it only fades in place. Clicks work as usual under a moving object. Until it is gone, its selection area is spent. After that, the place reacts like any other part of the picture.
- **What never leaves.** The trace stays. A container stays, open and empty, with a small check mark once its object is found.
- **Leaving means "done", not "taken".** Unless the story says so, nobody in the story has removed the object. Close views, cutscenes and return visits may show it in its place.
- A resumed level opens without the found objects, and nothing replays.
- Every visible listed object can be found from the start, even when its entry is not on screen.
- If two visible objects fit one name, finding either completes the entry and only that one leaves. The other becomes spent and gets a small check mark. A hint for that entry marks the one with the lower object ID, and ends when either is found.

#### Does a found object leave or stay?

| | A. It leaves (recommended) | B. It stays, with a check mark | C. It leaves, and all return for the trace question |
|---|---|---|---|
| Strength | The picture shows what is left to do, and nobody searches a found object twice | The place stays whole, and nothing needs to be painted behind objects | Combines a clear search with a whole room for the question |
| Weakness | The room empties, which can expose the trace or make the place look abandoned | Check marks collect over the picture | Things that were finished come back, which may confuse |
| Extra art | Finished background behind up to 10 listed objects a level, up to 60 in a generic case | None | The same as A |
| Choose it if | Players feel progress and still have to think about the trace | Players call the emptied place wrong or stripped | Players like A during the search and miss the objects at the question |

**We recommend A, on the condition that every scene also passes the [emptied picture](#the-emptied-picture) check.** It follows what Joff asked to see in the prototype. It should not make the last finds unfairly easy: with check marks, players can already rule out what they found, so the same unmarked things are left to look at in A and B. A mainly removes clutter, just when players may get stuck on the last one or two. This is reasoning, not a test. The larger risk is the trace question, which comes when the picture is at its emptiest.

### 4. The list and the chosen entry

- The scene brief sets the order, and it never changes during play. The first two entries are easy finds in different parts of the picture.
- **The name on screen is the hint target.** On desktop, the list beside the picture marks the chosen entry with a word or shape, not color alone. On a phone, a strip shows it.
- At the start, the first entry is chosen. Opening the description of an unfound entry chooses it, and it stays chosen when the description closes.
- When the chosen object is found, the first unfound entry on the list becomes chosen. When another object is found, the choice stays.
- While a hint is in use, the choice is locked to its target. Other descriptions can be read, and they say which hint is in use.
- A description shows the full name, a short text and a picture of the object. It is free. Whether that picture is a clear drawing or a silhouette is `OPEN` and Joff's choice ([Q-029](../../management/open-questions.md#for-joff-after-stage-4-research)). RB-10 recommends the clear drawing.
- A **silhouette entry** shows a shape in place of the name. Opening it reveals the name, which then stays on screen and in the list for the rest of the level. Reading aloud always gives the name.
- A **contained object's** entry carries an "inside something" sign, with text or a symbol, because every other entry promises something already visible.

### 5. Containers

- One container holds one listed object. It never holds another container or the trace.
- Only containers that open look openable, for example a drawer left ajar.
- A tap that opens a container counts as neither a find nor a wrong tap, and the container stays drawn open in the scene.

**A container opens in place by default.** Its contents become live half a second after the container is shown open. With reading aloud on, the game says the container's name and that it is open, but never what is inside.

**It opens a container view only if its object fails a measured check in the scene.** Measure at 1×. The object fails if any part of it lies outside the opening or is hidden by the container, or if its short side is under 142 pixels in a 3,840-pixel picture. Missing the 177-pixel target is not a reason. The mobile version repeats the check on its smallest supported phone, where the limit is 5 mm. First try a larger object, then a container that opens toward the player. The scene brief says how each container opens and, for a view, records the measurement and what was tried.

#### The container view

- **Opening and closing.** A tap on the container replaces the scene with the container view, at 1×. It appears and disappears with a cut or a fade in place, never a zoom into the container. When a hint closes the view, it is a cut. Only what is in the view can react. For half a second after the view opens or closes, taps on the picture do nothing. For half a second after the view opens, a press on "Back to the scene" or of Back does nothing. For half a second after a container view closes, another press of Back does nothing.
- **Collecting.** The object can be collected only in the view, never in the scene.
- **Returning.** A worded control, **"Back to the scene"**, returns at any time, and so does Back. It is separate from the return control that restores the zoom after a hint. The scene keeps the place and zoom it had.
- **Opening again.** The container stays live until its object is found, so another tap opens the view again. Leaving and opening again cost nothing.
- **After the find,** the object is marked for 1 second and the view closes by itself. In the scene, the container then carries the small check mark, because its object cannot be seen there. During that 1 second the level clock stops, the picture and every button ignore input, and nothing counts as a wrong tap.
- **If that was the last listed object,** the same second also ends Search. The view closes into Ask. There is no second wait.
- **A wrong tap** works as in the scene: a small ring, a quiet sound and no penalty. It never closes the view.
- **The list, descriptions and zoom** work as in the scene. The scene and the view each keep their own place and zoom, and zooming in one never changes the other. Each time the view opens, it starts at 1×, and that counts as the zoom the player last chose there. Closing the list or a description returns to the view. Opening the view does not change the chosen entry.
- **Leaving the game.** The opened container is already saved. The level resumes in the scene at 1× with the view closed, the container drawn open and still live, and any hint in use kept. If the player only pauses and resumes, or returns from the background while the game is still in memory, the view is still open.
- **Reading aloud.** On opening, it says the container's name, that it is open and how to return. It never says what is inside or where. On returning, it says that the player is back in the scene. If a hint closed the view, the hint's message follows. If the player comes back from another app with the view still open, a short reminder gives the container's name and how to return, and never says what is inside. After a find, it says the object's name first. If that was the last listed object, the question follows instead. The view never waits for speech, and closing it never cuts off the object's name.

[Hints](#8-hints) and the [collect setting](#collecting-a-hinted-object-with-the-button) have their own points for this view.

| | Container view | The trace's close view |
|---|---|---|
| When | During Search | Understand, after the search |
| Purpose | Find an object | Explain the trace |
| Taps on the picture | Can find the object or be wrong | Do nothing |
| Level clock | Runs | Stopped |
| How it ends | The player returns, or finds the object | The player presses Continue |
| After leaving the game there | Resumes in the scene | Resumes in the close view |

### 6. The trace

- It is visible from the start, and in option A it is never on the list.
- **An early tap gets no special response.** Joff's words, relayed by the Space on 29 Dec 2026, are "Do not show warning to the last clue when it's clicked while not all items are found yet." We read "the last clue" as the trace and "warning" as the message and mark that came with it, and propose the same for the finished game. He has not said whether his words bind that game ([D-041](../../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)), or whether the ordinary ring and sound may stay. Keeping them, and the rest of this rule, is `PROPOSED`.
- **An early tap looks and sounds exactly like a tap on any unlisted prop:** the small ring and the quiet sound of a [wrong tap](#7-wrong-taps). There is no message, mark or spoken line, however often the player taps it. Nothing is saved. The half-second guard, the time toward the offer of help, the digits of the keyboard grid and the hint also behave as they do after any wrong tap.
- **The game never tells the player about an early tap,** then or later. The question, its hint and a resumed level are the same for everyone.
- **The question comes when the list is complete,** and the trace becomes live. The player answers by tapping it, and can use the [hint](#8-hints) first, in its usual two steps. That tap gives the trace its own mark and sound.
- **The player can reopen the question,** and read or hear it again, at any time until they answer. The [interface page](../../ui/interface-direction.md) decides where it appears.
- **Reading aloud gives the last object's name, then the question.** The change to Ask cuts off neither.
- The game explains the trace only in Understand, so everyone gets the meaning at the end.
- A trace made of several marks, such as footprints, is one item. Each mark has its own selection area, these may overlap each other, and a tap on any of them counts as a tap on the trace.

#### Why the question is always asked

**The question gives every player the same ending to the search (`PROPOSED`).** A question can carry a fact. The GDD's own example, "Something here shows he did not leave alone", does. An early tap shows at most that the player saw something. It does not show that they know why it matters. Skipping the question for them, or showing them the answer, would also reveal that the game had noticed a tap it seemed to ignore.

What can still differ is whether the question says anything about earlier taps:

| | Say nothing (recommended) | Add one line for everyone | Remind only players who tapped early |
|---|---|---|---|
| With the question | Nothing more | A line such as "It may be something you already clicked." | "You noticed something earlier. Hint shows where.", and one press of Hint outlines the trace |
| Strength | Shortest, and nothing about an early tap needs saving | Tells players that an earlier tap did not rule anything out, without showing who tapped what | Spares those players a second search |
| Weakness | A player who tapped the trace early may think it was ruled out | One more line, which most players may not need | Turns a tap that seemed to mean nothing into a notice, only later, and suggests the answer |
| Choose it if | Players who tapped early still consider the trace | They pass over it because they "already tried that" | The line for everyone does not help them, and Joff agrees |

**We recommend saying nothing. This is the team's proposal, and Joff has not asked for it.** Version 0.32 had the reminder because the game had just told the player "You noticed something. It may matter later." Without that line, the player has nothing to remember, and a reminder would be the same notice given late.

**The risk is a trace that seems ruled out.** A player taps it, sees a ring, and crosses it off in their mind. The question then sends them everywhere else. Three things limit this: the ring [never says "wrong"](#7-wrong-taps), the question gives a new fact or a new reason to look, and a hint is ready at once. If testers still pass over it, try the line for everyone first.

**Some players may search twice for a place they already tapped.** That costs more with memory difficulties, magnification or reading aloud. The Accessibility Specialist asked for the reminder for these players, and accepts its removal, because it would now be the warning given late. Two presses of Hint, 5 seconds apart, still show the trace to anyone, and No wait removes the 5 seconds. Nobody has tested whether that is enough, so include these players when testing whether people pass over the trace.

**Always asking does not excuse a trace that most players notice early.** For them the search for it is already over. So every trace question must give a new fact or a new reason to look, as the [scene requirements](#requirements-for-every-scene) say. This matters most where the trace is prominent.

**The question never states everything the trace shows.** The question adds one fact or reason to look, and the explanation adds at least one more, the added fact. So a question passes only together with its trace and explanation. Example, not story: the trace is two sets of footprints, counted as one trace. The question is "What shows he did not leave alone?" Both sets leave together. The explanation adds that the second set first comes in from the road, so someone came to him from there. A character may then say whose prints they are. "One print is muddy" would not pass as the added fact: anyone can see it, but alone it does no job in the case. The example works only if people can see which way the prints point, in the scene and without zooming. Otherwise nobody could work the fact out before the game explains it, and on this page [zoom is never needed](#10-zoom).

This is reasoning, not a test. In one private check, two of three AI readers were drawn to a prominent trace while they searched. That is a hint only. No test with people has compared the three choices in the table.

### 7. Wrong taps

A small ring appears at the point and fades within half a second, with a quiet sound. There is no message, count or penalty.

**The ring never says "wrong" (`PROPOSED`).** During Search it means only that nothing on the list is there. It has no cross, no warning color and no error sound, because the player may be tapping the trace, which they will need later.

**An early tap on the trace is never a wrong choice (`PROPOSED`).** It counts for nothing, and the game never shows a difference. In a test, the team may record it, but under its own heading and never among the wrong choices.

**So no later rule may give wrong taps a cost while option A stands,** such as a pause, a count or a lower score. If the trace were exempt, the missing cost would point to it. If it were not, the game would punish a player for noticing the right thing.

**Blind tapping is `OPEN`.** With a tap area this size, about 336 clicks can hit everything on desktop. On a phone with 9 mm areas, it takes 45 taps on an iPhone SE and 72 on a Galaxy A07. At two or three clicks a second, that is about 2 to 3 minutes, which may be quicker than searching. So blind tapping needs a test on desktop too. We removed the pause after rapid wrong taps that an earlier draft held in reserve. It would not stop a patient tapper, it would punish players with tremor first (RB-10), and there is no score to protect. If a software test shows that people clear scenes this way instead of looking, first try showing the offer of help earlier, then review the scene itself.

### 8. Hints

The [GDD](../game-design-document.md#how-hints-work) owns the rule: two steps, one 30-second recharge and a 5-second pause. The trace follows it too, whether or not the player tapped it early. [Why 30 seconds](#why-the-recharge-starts-at-30-seconds) is explained below. This table says what the button does at every moment.

| Moment | Button shows | A press does this |
|---|---|---|
| A hint is ready | Hint | Fixes the target: the chosen entry, or the trace in Ask. Closes the list or description, shows a circle and starts the recharge and the pause |
| The 5-second pause is running | The seconds left | Brings the circle back into view. The press is not saved for later |
| The pause is over | Show me | Outlines the target |
| The target is outlined | Show again | Brings the target back into view. The [collect setting](#collecting-a-hinted-object-with-the-button) changes this press |
| No hint is in use and the recharge is running | The seconds left | Nothing else. The press is not saved for later |
| A [scripted event](#12-scripted-events) is playing | What it showed when the event began | Nothing. The press is not saved for later |

- The hint ends when its target is found, at any step. The recharge keeps running.
- Finding something else does not change the hint.
- For an object in a closed container, the circle and outline show the container. If the player opens it before "Show me", the outline will show the contents. If they open it afterwards, the outline moves to the contents at once.
- **With a container view,** hints also point to the container first and then to the object:
  - In the scene, the circle and outline always show the container, even if it was opened before.
  - In the view, step one is a line around the visible picture area, at any zoom, so nothing moves. It is a light line beside a dark line, and a short text says "It is in here." The rules for circles do not apply to it. The line and the text stay until step two. They are always in sight, so a press during the 5-second pause changes nothing. With reading aloud on, that press also repeats the text. "Show me" outlines the object.
  - Opening the view keeps the step. If the container is outlined, the outline moves to the object at once. Returning without the object moves it back to the container.
  - If the target is somewhere else, any hint press that shows a mark first closes the view. The mark then appears in the scene as usual, in the same press. This includes a press during the 5-second pause: it closes the view and shows the circle in the scene. It does not use another hint or restart the pause or the recharge. With the collect setting on, a press that closes the view opens and collects nothing.
- With No wait, the recharge and pause are 0, and the two presses remain.
- Holding does not repeat. Releasing counts as one press. The half-second guard in rule 2 applies to the button.

**The view.** At 1× it never moves. When the player is zoomed in:

- **A press that shows the circle** centres the view on the circle, not the object. It keeps the zoom, or zooms out only as far as needed to show the part of the circle that lies inside the picture, with its line.
- **Whenever a hint press zooms out,** one press of a separate return control restores the place and zoom the player last chose, never a view that a hint set. This lasts until the player moves or zooms the view, or the next hint step. Zoom-in keeps its normal job.
- **"Show me" and "Show again"** use the zoom the player last chose, never one that a hint set. Using the return control counts as choosing, and a resumed level starts from 1×. The view centres on the object and zooms out only if its outline does not fit.
- If the circle, or the outline at the zoom the player last chose, is already fully in view, nothing moves. The view moves only on a press, so the player can look elsewhere at any time.
- With reduced motion on, the view cuts instead of sliding.

The circle often cannot fit at the player's zoom. With a 2 mm line, it fits up to these zooms:

| Circle | 14-inch laptop | 24-inch desktop | iPhone SE | Galaxy A07 |
|---|---|---|---|---|
| Standard areas | 1.95× | 1.97× | 1.84× | 1.88× |
| Sized for compact larger areas | 1.95× | 1.97× | 1.40× | 1.85× |

So a player at 2× sees a small step out, and one at 3× always sees a larger one.

**The circle.** It is at least 28% of the picture width across, about 69 mm on the laptop example and 119 mm on the 24-inch one. On phones it is about 24 mm on the iPhone SE and 31 mm on the Galaxy A07. Near an edge, part of it may fall outside the picture. It contains the target's whole selection area, and **its centre lies outside that area**, so tapping the middle does not find the object. It grows when both cannot fit. On the laptop that means a larger circle for any object bigger than about 30 × 30 mm on screen. On the SE it means just over 24 mm for a 16 mm long object, and 31 mm if areas are 14 mm. Check it at the largest selection area the game offers. The scene brief sets each position.

#### Why the recharge starts at 30 seconds

**We keep 30 seconds as the first value to test, but for a new reason.** An earlier GDD justified it by a level of 6 to 9 minutes, but our untested estimates put experienced players below that target and newcomers above it. The new reason compares the recharge with how long one find takes, using RB-02's untested paces:

- **Newcomers** may take 40 to 60 seconds a find. At 30 seconds, a hint is usually ready again before they need it. At 45, some would wait.
- **Experienced players** may take 12 to 20 seconds a find. A hint is ready only every second or third find, so hints cannot replace most of the search.

A player who uses a hint for every object waits 4.5 minutes in a 10-object level, or 6.75 minutes at 45 seconds. With arrival and the trace, that makes about 6 or 8.3 minutes. **This is the case for 45:** at 30 seconds, hinting everything may be quicker than searching for a newcomer, who would take about 8 to 11.5 minutes. At 45 seconds, hinting everything is still quicker for anyone who needs more than about 41 seconds a find, so 45 weakens this shortcut and does not remove it. Test both. Try 45 if newcomers use hints instead of looking, and keep it only if they then search more and do not find the wait unfair.

### 9. Offering help

After 90 seconds without a find, a newly opened container or a hint press, the hint button changes shape once and shows "Need a hand?" **The 90 seconds count only while the picture accepts taps, and never while the game waits for a save.** On desktop, a list that is always visible beside the picture does not pause the count. On a phone, reading the list or a description pauses it and does not restart it. The offer uses no hint and blocks nothing. It waits until a hint or second step is ready. It never covers the list or a description, and never appears while either has replaced the picture. It stays until the player presses Back or its on-screen equivalent, makes a find, opens a new container or presses Hint. Wrong taps, moving or zooming the view, and reading or choosing entries do not dismiss it. It is hidden while the list or a description covers the picture, and returns afterwards. Dismissing it does not change the chosen entry. The 90 seconds start again only after the next find, newly opened container or hint press. Opening a container view again does not count, and neither restarts the time nor dismisses the offer. In a container view, the time runs and the offer can appear. Back returns to the scene there and leaves the offer showing. Closing a description, even with Back, turning its pages, and stopping or repeating its speech do not dismiss the offer; with reading aloud on, the offer waits for the current text to finish and is then spoken. A setting turns it off.

### 10. Zoom

- Buttons zoom between 1× and 2× around the centre of the view. When zoomed in, **four buttons move the view** half a screen at a time, so nobody has to drag. Dragging, pinching and the mouse wheel are optional extras.
- The view can move slightly past the edge of the picture, by a margin the interface sets, so that no find is stuck under a control.
- **Zoom is a comfort and is never needed to find anything.** There is no double-tap zoom, because the first tap could count as a wrong tap.
- On desktop, the mouse wheel and keys may also zoom, but the buttons are always there.
- The maximum is `OPEN`: this page plans for 2×, and RB-10 leaves 2× or 3× to a test. The rules work at either.

### 11. Leaving and replaying

- **The game saves each of these:** a find, an opened container, a hint press that starts or changes a hint, a newly chosen entry, a revealed name, a dismissed offer of help and a state change. It also saves when the player pauses or leaves, or when the game goes to the background. Pausing never waits for its save.
- **It finishes the save before it shows, sounds or announces the result,** unless the save [fails or gives no answer within 5 seconds](#if-saving-fails). If the game closes before the player sees or hears the result, the action may be kept or missing. Once the player has seen or heard it, closing the game must never undo it. The only exception is storage that is blocked, full or unavailable, where the game has said so. This promise does not cover a loss of power.
- **One press makes one save.** Opening a silhouette entry both chooses it and reveals its name. A find also chooses the next entry. The find that ends Search or Ask also saves the state that follows, and the level's completion if that state is Understand. If the game closes during the 1 second after that find, the level resumes in the state that follows.
- **While the game waits for a save,** which is at most 5 seconds, the level clock and the time toward the offer of help stop. A slow save therefore never uses up a waiting time or triggers the offer. After 1 second, a small "Saving…" sign appears. It confirms nothing about the tap.
- **During that wait, the player can still** zoom, move the view, page through the list, point with the keyboard grid and pause. Stopping speech, turning reading aloud on or off, and changing the volume also work, because they need no level save. Other presses, including Hint and opening a description, do nothing until the result appears. If the player pauses, the result appears when they return. The 5 seconds keep running, and a "Not saved" sign does not wait.
- **The game remembers one tap during that wait:** the first one on another live item. It counts as soon as the first result appears, if that item is still live, and then has its own save. Every other tap on the picture is ignored. The game drops the remembered tap if the first result ends Search or Ask, or opens or closes a container view. No tap made during the wait is ever a wrong tap.
- **The digits of the keyboard grid clear when the game counts a find or an opened container,** as its save starts or, if an older save is still running, joins the queue. Other saves leave them alone. Digits typed during the wait stay, unless the view changes. When the remembered tap counts, the digits clear only if they are still the ones that placed it. The digits clear silently. Neither that nor the "Saving…" sign is a result, so the action may still be missing after a sudden close.
- The half-second guard starts when the result appears.
- **The waits are the one exception.** The recharge, the pause and the time toward the offer of help keep running between saves. After a sudden close, they resume from the last save, so a wait may be longer than the player last saw, but never shorter. There are two exceptions. If storage failed and the game said so, the last save may be older than a hint press or a find. An update that restarts the level also clears the waits.
- Wrong taps, early taps on the trace, zooming, moving the view and rereading an entry save nothing.
- It saves the state, found objects, opened containers, chosen entry, revealed names, hint target and step, remaining recharge and pause, time toward the offer of help, whether the [scripted event](#12-scripted-events) has played, and whether the offer was dismissed, so a resumed level does not show it again. It also saves the ID, type, container and completed entry of every item in the level, including the trace, and whether the [restart message](#when-an-update-changes-an-unfinished-level) is still waiting to be shown. For each completed level, it keeps a trace ID for the "updated" mark, explained below. The level resumes at 1× with descriptions closed, unless [an update forces a restart](#when-an-update-changes-an-unfinished-level).
- A player who leaves during Understand returns to Understand.
- **A replay** starts at Arrive with the same objects and trace, and plays no cutscene. Continue in Understand returns to the screen where the replay was started.
- A replay has its own save. The screen where replays start offers Resume or Start again for it. Finishing it, or starting another replay, removes it. It never changes a level in progress, case progress, unlocks or the case file.

#### If saving fails

A save can fail or stall during a level, for example because the browser's storage is full.

- **If a save fails, or gives no answer within 5 seconds,** the game carries on as it does when storage is unavailable. A fault in the game itself never counts as unavailable storage. The game shows the result and says at once that progress is not being kept. While the "Not saved" sign shows, later results appear without waiting. No message blocks the picture, and nobody has to choose anything.
- **"Not saved" is a warning, not an excuse.** If a save finishes within 5 seconds, nothing that the player has seen may be lost. Unavailable storage excuses a loss only from the moment the game shows the sign until the sign clears.
- **A steady "Not saved" sign stays on screen,** through pauses and cutscenes too, until the latest state is saved. Where it goes in cutscenes, menus and reading pages is `OPEN`, but it must never cover captions. It gives the reason, such as full storage, only if the game knows it.
- **After a failed save, the game tries again within 10 seconds (a first value) and at each later save.** Each try saves everything so far, not only the last action. Only one save runs at a time. While one has given no answer, the game waits for it and cannot start another. If it never answers, the sign stays until the game restarts. It does not repeat the result. A save that finishes late never undoes or repeats anything, and never replaces a newer save. When a save finishes and nothing newer is waiting, the sign says "Saved" and disappears.
- **When the player leaves with unsaved progress,** the game tries the save once more, for up to 5 seconds in all. If a save is still running, even one whose result has not appeared, the game waits for it within that time instead of starting another. If the latest state is still not saved, it asks the player to confirm, and says that progress since the last save will be lost if the game closes now. Going to Home does not close the game. It keeps the progress and the sign, and goes on trying. It asks at no other time. When a browser tab is closed, the game cannot wait for a save or ask. It can only request the browser's own warning, which may not appear.
- **With reading aloud on,** the sign is read once when it appears and once when it clears. A result that comes with it is read first.
- **In a browser, the game would also offer a save file,** which the player keeps and loads later. This is `OPEN`, because Joff has not agreed to that feature.

Closing a browser tab or a crash may give no warning. So while the sign shows, a player can lose everything since the last save.

**The strongest alternative stops the game with a message** that offers Retry, Keep playing without saving, and Leave. It makes sure that the player knows, but it interrupts a search and asks them to solve a technical problem. Choose it if testers do not notice the sign. The UI/UX Designer owns the wording and layout.

**Nobody has measured how long a save takes on a real player's computer.** The 5 seconds is a judgment. Engine test T5 would record how often a working save takes longer than 0.1, 1 and 5 seconds, and its result can change the limit. If saves often take close to 1 second, players would notice the delay. Then change the way of saving, because losing an action that the player has seen is not an option.

#### When an update changes an unfinished level

**PROPOSED: restart an unfinished level only if the update adds, removes or replaces an item, changes an item's type, container or the entry it completes, or replaces the trace.** Any other change keeps all progress. That covers moved or redrawn objects, new selection areas or hint circles, a new list order, corrected names, texts or translations, and a container that now opens in the other way. Its object is then reached in the new way, even if the container was already open. If the object is still unfound, a container that now has a view is live again, and an opened container that now opens in place is spent. If the object was found, it stays found and out of the picture, and the check mark stays on the container.

- **When the game checks.** When the player next opens the level, the game compares its items with those in the save: their IDs, types, containers and the entries they complete. Several updates in between count as one. Each level is checked alone, so a change to one never restarts another, even if both show the same place.
- **If progress is kept,** every find, opened container and hint in use stays with its object, wherever the object has moved. The hint keeps its step and its remaining waits, and whatever it was showing, the circle or the outline, appears at the new position. If the way of opening changed, the mark appears on what the scene now shows: the container if it has a view or is still closed, or the object if its container is open in place.
- **If the level restarts,** it goes back to Arrive, and everything from the old search is cleared: finds, opened containers, the chosen entry, revealed names, the hint and its waits, the time toward the offer of help, whether the offer was dismissed and whether the scripted event has played. Search then begins as on a first visit, with the first entry chosen and a hint ready. No cutscene plays. One line at Arrive explains why, for example: "This level was updated, so this search starts again. Your case progress is safe." Leave the line out if there was no search to lose, because the player had never pressed Start. Otherwise keep showing it until they press Start, even if they leave and return or another update arrives. The save marks the message as waiting in the same step as the restart, and pressing Start clears the mark. An unfinished replay has its own mark. Choosing Start again for that replay removes the mark with the old replay save, so no message appears, because the player chose to start over.
- **Completed levels, the case file and settings always stay.** A level is complete once Understand opens. If the trace was replaced, a player in Understand sees the new explanation, and the case file shows the new version for every completed level, because the game no longer has the old one. Mark that entry as updated until the player opens it.
- **The "updated" mark** appears when a completed level's current trace has a different ID from the one in the save. The saved ID is set when the level is completed, and after that it changes only when the player opens the entry in the case file. Seeing the new trace in Understand or in a replay does not clear the mark.
- **An unfinished replay** follows the same rule.

This rule does not cover adding, removing or reordering levels. Do not ship such an update until it has its own rule.

**A new meaning needs a new ID.** The game cannot notice that a redrawn object or a reworded trace now means something else. If an object now needs a name for a different thing, or a trace now tells the player something different, give it a new ID. A new ID must never match any ID from any earlier release, because a player who skipped updates may still have the old one in a save. Anything that is still the same thing keeps its ID. Before an update ships, a person compares every changed level with the last released version and confirms the IDs, and each new ID is checked against every earlier release. If a trace was replaced, they also check that later levels, cutscenes and the ending still agree with it. If the place returns in another level, they also check that no object is asked for twice. A tool can list the changes, but it cannot judge the meaning.

**The strongest alternative keeps all progress, matched by ID,** even when items change. It is kinder to the player. It also needs separate rules for a missing chosen entry, hint target, container or trace, and it could mix finds from the old scene with a trace from the new one. A restart costs one unfinished search, by our untested estimates about 3.5 to 5 minutes for an experienced player and 8 to 12 for a newcomer if the level was nearly finished. Some players, including those with low vision, may lose much more. Avoid updates that force a restart unless a level is broken or unfair.

### 12. Scripted events

**A scripted event is a short moment in Search when the picture changes for the mood of the story and then settles,** for example a curtain that stirs and settles. Afterwards the picture is exactly what it was, except for [one background change](#one-background-change-may-stay) that the scene brief may allow. While it plays, clicks and hints do not count. A sound without a change in the picture is not a scripted event, and never stops the search.

- **How many.** A level has at most one, and most need none. The scene brief describes it and sets the number of listed finds that makes it due.
- **When it starts.** The game checks once after each listed find: when its name disappears, or, after a find in a container view, once that view has closed. The event starts then if all of these are true:
  - at least the set number of listed objects are found, and at least two are not;
  - the event has not played in this attempt at the level;
  - the scene is on screen, and no menu, list or description covers it. A list beside the picture may stay visible;
  - no save, remembered tap, newer result, press or drag is still under way.

  Otherwise it does not start late. The game checks again after the next listed find. The trace, time, wrong taps, hints, zoom and pointer never start it.
- **How long.** At most 3 seconds, from the first change until the picture has settled. Input returns at that moment, and never waits for "One moment" or the caption to go.
- **What works during it.** Pause, stopping speech, turning reading aloud on or off, and the volume work. Escape and B open Pause at once, except that Escape in browser full screen only leaves full screen. Grid digits, undoing them, and moving the focus also work. Enter and Space work on these controls, but never tap the picture. If the Grid buttons setting steps through the parts by itself, it stops and then continues from the same part.
- **What is ignored.** Everything else. This comes before every check in [rule 2](#2-a-tap-has-one-result). No tap is a find or a wrong tap, and no press, including Hint, is remembered. A tap counts only if its whole press falls outside the event.
- **What shows that input is paused.** One small, steady pause mark appears beside the search controls, outside the picture. The pointer has the same waiting shape everywhere in the picture, and it is not the system's busy pointer. Buttons stay where they are, keep the focus and their labels, and are not marked as unavailable to a screen reader. The first time a press is ignored, a short text outside the picture says "One moment", or a shorter form where space is tight. It stays for at least 2 seconds from that press, even if the event ends first. With reading aloud on, it is spoken only if nothing else is being read, and never after the event has ended.
- **Clocks and hints.** The level clock and the time toward the offer of help stop. The Hint button keeps its label and number. A hint in use keeps its target, step and mark, and an offer of help stays. Everything continues from the same point afterwards.
- **What it may show.** The view never moves. The event never moves an item, leaves one covered, lights one up or points to one. No unfound item stands out more from its surroundings during the event than before it. The list, text, captions, buttons, save signs, hint marks, keyboard grid and its marker, focus outline and pointer never dim. A change of light fades down once and back once, each over at least 1 second. Each fade goes in one direction only, and no tenth of a second holds more than a fifth of the change. The fade takes no part of the picture below a quarter of its normal relative luminance. No part turns saturated red. No other light changes brightness during the event. Anything that moves must also pass the flash checks. It makes at most one flash, as the accessibility page defines it, and never flickers. Every event must pass both [flash checks](../../ui/accessibility.md#flash-testing-needs-two-checks), at the starting zoom and at full zoom.
- **Nothing may depend on it.** It gives no clue and no fact the player needs, because it may never play. Any larger change that stays belongs in a cutscene or in a changed version of the place.
- **Comfort settings.** With reduced motion on, or scene movement switched off, nothing moves. A background change that stays then appears by a fade in place over at least 1 second, never by a cut while the player can see it. If the setting for flashes and changes of light is on "soften" or "remove", the light does not change. Reduced motion alone does not stop a fade. A version without this setting has no change of light in a scripted event. The sound setting softens a sudden sound. If the settings, or a version without the light setting, leave nothing in the picture to change, only its sound and caption play. They stop no input and no clock, and no pause mark appears. If only a background change that stays is left, it fades into place over at least 1 second. That also stops no input and no clock, and shows no pause mark. Either way, the event still counts as played. The scene brief says what remains under each setting.
- **Captions and reading aloud.** The scene brief supplies one short line that says what happens. It is the caption, which sits outside the picture and may wrap at enlarged text. It is read aloud after the find's name, and never cuts off a warning about saving. The event does not wait for speech, and its end does not cut the line off. The caption stays for at least 3 seconds, so nobody has to rush. A press after the event but before those 3 seconds are up works as usual and does not clear the caption. The first press that starts after both the event and the 3 seconds clears the caption, then works as usual. Pausing, stopping speech, turning reading aloud on or off, and changing the volume never clear the caption. The 3 seconds, and the 2 seconds for "One moment", do not run while a menu hides the text. The line has at most 40 characters in each language. The caption never covers or replaces a control, so "Back to the scene" stays usable if that early press opens a container view. Players who have sound captions off do not see it, but reading aloud still speaks the line.
- **Leaving.** The event freezes when the player pauses or the game loses focus. When the player resumes, it continues from the same moment, and its sound and caption do not start again. If the player turns off changes of light or movement while paused, that part of the event does not continue, and the picture returns to normal out of sight, behind the menu. If nothing is left to change, the event ends and input returns when the menu closes. A background change that stays is then already in place. The game marks the event as played when it starts, and the next save includes that mark. It makes no save of its own. If the game closes, the event does not continue. If a save included the mark, the event has played, and the level resumes with the later picture if there is one. Otherwise the level resumes with the first picture, and the event can still play. A replay or a restarted level returns to the first picture and may play the event once more.

**The strongest alternative lets the search go on during the change.** Nothing interrupts the player, but a find could then be too dark to see fairly, and a click made in the dark could be wrong through no fault of the player. The safest choice is to keep such moments in cutscenes. Choose cutscenes if testers call the event an interruption, or say that the game ignored them or froze. Keep changes of light in cutscenes if testers with light sensitivity feel unwell.

#### One background change may stay

**PROPOSED: one unlisted background thing may end the event in a new place or shape.** The scene brief shows it in a first and a later picture.

- It never covers, reveals, moves or points to a listed object, container or trace. No item, selection area or hint circle differs between the two pictures. In both pictures it stays outside every selection area, and no unfound item stands out more in the later one. It is never a fair answer to the trace question.
- It is never a light, and it never makes the place brighter or darker. The event's one line says what has changed, without hinting that it matters.
- Both pictures pass every check in [Requirements for every scene](#requirements-for-every-scene).
- Once the event has played, the later picture stays until the level ends. A resumed level shows it only if the save says that the event has played. A restart or a replay returns to the first picture.
- Players who never see the event miss nothing they need, because the change carries no clue. Cutscenes, close views and container views must fit both pictures.

### 13. Puzzles and scores

The first case has no contextual puzzles and no score. Finding objects already carries each discovery, and a score would punish hints. Add a puzzle only when the story needs an action that a search cannot show. It must be skippable at once and at no cost.

## Two choices that need a closer look

### Collecting a hinted object with the button

RB-10 proposes a setting that lets a player collect an outlined object with the hint button instead of tapping it. **This is Joff's choice, because it affects what finishing a level means.**

After "Show me", the outline has already given the answer, so the button removes a movement and not a discovery. With the setting on, 33 presses of one button, plus one for each container, would finish a 10-object level without looking at the picture. On Standard that takes at least 4.7 minutes, of which 4.5 are recharges. With No wait it takes under a minute.

| Option | Effect |
|---|---|
| **A setting, off by default (recommended here and in RB-10)** | Offered at first launch beside hint speed, and separate from it. Players who need it can finish, and others still touch what they find |
| Always on | Nobody has to discover a setting, but pressing one button becomes an easy habit for everyone |
| Never (strongest alternative) | Keeps the tap, but shuts out some switch users and rules out RB-10's later story mode for blind players |

With the setting on:

- **Objects:** the button shows "Collect" once the target is outlined. A press collects it as if tapped.
- **Containers:** the button shows "Open", then "Collect". That is two separate presses. With a container view, "Open" opens the view and "Collect" collects the object there, and the view then closes by itself. If the player returns without the object, the button shows "Open" again.
- **The trace:** it can be collected too, and its close view still plays in full.
- **Accidental presses:** after an outline appears, moves to the contents or moves back to the container, the button ignores presses for **one second**, so nobody opens or collects something they have not seen. Half a second applies everywhere else. Holding does not repeat. If the target is out of view, the press brings it back into view and collects nothing.

Move to "always on" if people who need the setting miss it. If many who do not need it use it and cannot say what the trace showed, change how it is offered.

### Must players find everything?

RB-02's strongest alternative lets players leave after most of the list and the trace. In this design, a "Move on" button would appear when one or two listed objects remain. It would mark them as not found, without a penalty, and go to Ask.

**We recommend requiring every object at first.** Unlimited hints already guarantee a way forward, and one ending is simpler to explain. The alternative is better if the last object is where people give up. It would also remove the longest forced wait, which is the recharge with one object left, up to 30 seconds.

Watch for this in every test. If players stop or complain with one or two objects left, first make a hint ready when one listed object remains. If that is not enough, add "Move on".

## A level traced on paper

This is a check of the text, not a test. The level has 10 listed objects, one of them in a drawer.

1. The card with the place and time appears, and the player skips it with a click. That click does not press Start. They press Start, find 5 objects and tap the trace by chance. A ring and a quiet sound follow, as anywhere else in the picture. Nothing is marked or saved.
2. The player opens the entry for the object in the drawer, closes it and zooms in elsewhere. The list still marks that entry. They press Hint. The view centres on the circle around the closed drawer, zooming out just enough to show it, and the recharge starts.
3. They look elsewhere and press again after 2 seconds, and the view returns to the circle. After 5 seconds the button shows "Show me", and a press outlines the drawer at the zoom the player last chose. A shaky double tap opens it and does nothing more. The object inside is outlined, and the player finds it.
4. The first unfound entry is now chosen. The player finds 3 more and leaves with 11 seconds of recharge left. On return, 11 seconds remain and the 9 found objects are gone from the picture.
5. The tenth is found. For one second nothing reacts. Ask opens with the question and a hint ready. The player taps the trace, and the game saves the level as complete. After one more second the picture fades to black, and Understand opens.
6. **If the player does not know the answer,** they press Hint. The circle appears, the clock runs for 5 seconds, and "Show me" outlines the trace. The tap in step 1 changes none of this.

**The same level with a container view instead of the drawer:**

1. The player taps the container, looks inside, taps beside the object by mistake and returns. The container is drawn open and still reacts.
2. They choose its entry and press Hint, then "Show me". The circle and then the outline show the container. They tap it, and the outline moves to the object.
3. They leave the game without collecting it. On return they are in the scene, with the container outlined. One tap opens the view, with the object outlined.
4. They collect it as the last find. After one second the view closes into Ask.

**No dead end was found.** Every listed object can be reached by a hint, a hinted container leads to its contents, and Ask always starts with a hint ready.

## Why these rules, and what would change them

| Major rule | Reason | Strongest alternative | Evidence that would change it |
|---|---|---|---|
| Trace after the list | Gives the trace its own final search | Option C, asked from the start | The paper test's C row, then a software test |
| Every object required | One clear ending, and story objects are always seen | "Move on" with one or two left | Players stop at the last one or two objects |
| An early tap on the trace gets no special response | Joff asked for no warning. It also keeps the trace for the question | One line for everyone with the question, such as "It may be something you already clicked." | Players who tapped early pass over the trace because they think it was ruled out |
| Trace question always asked | Every player gets the question, with any fact in it, and a chance to make the link | Option C, asked from the start | Players call the question a delay |
| Passages into a level, the explanation and a cutscene | Joff finds the changes too fast. A pause gives them weight | A card that waits for a press | Testers skip most of them or call them slow |
| All listed objects live from the start | A listed object noticed early counts at once | A short list that refills, which suits small screens | Players lose track of a list that does not fit on screen |
| 10 listed objects | On desktop, leaves natural places, fair light and quiet space, and keeps a level short enough for a newcomer | 8, for a shorter first level; or 12 where a measured layout shows room | Scene briefs that fit 12 comfortably, or testers who find 10 sparse, crowded or tiring |
| Hint follows the name on screen | The player always knows what a hint is for | Ask which object after each press | Players get hints for the wrong object |
| The clock runs while reading | Slow readers do not wait longer | Stop it for descriptions on every device | Players sit in the list to pass the time |
| Found objects leave | Shows what is left to do, and clears the view for the last finds | They stay with a check mark, which keeps the place whole and needs no hidden backgrounds | Players call the room stripped or abandoned, or pick the trace only because little else is left |
| "Inside something" sign | Keeps the promise that listed objects are visible | No sign, so opening things is a surprise | Players go straight to containers and stop looking elsewhere |
| A container opens in place unless its object would be hidden or too small | The player stays in the scene, and a container needs an extra view only when its object fails the check | Every container opens a view, so there is one behavior to learn | Players expect one behavior and get the other, lose their place when they return, or find the first hint step in a view pointless |
| No penalty for wrong taps | Mistakes are part of looking, and calm games support it (RB-02). A penalty would also point to the trace, or punish an early tap on it | A short pause after rapid taps | Blind tapping replaces looking, and earlier help does not change it |
| Two-step hint | The first step still leaves something to find | One step that shows the object | The paper test's hint rows |
| 30-second recharge | Shorter than a newcomer's likely find, longer than an experienced player's | 45 seconds | Newcomers use hints instead of looking. Keep 45 only if they then search more and do not find the wait unfair |
| A scripted event stops input, and at most one background thing differs afterwards | Adds dread without an unfair click, and items never move | The search goes on during the change | Testers call it an interruption, or say that the game ignored their clicks |
| No time limits | Searching needs calm, and timers shut people out | Optional timed replay | Finishers ask for a challenge after launch |
| Zoom never needed | Everyone sees the same clues at the starting view | Small finds that need zoom | Testers find 1× scenes sparse or too easy |
| No score | Hints stay free of shame | A completion record | Players say finishing a case feels unrewarded |
| An update restarts an unfinished level only if it changes which items there are, their type, container or entry, or the trace | Few cases to build and test, and no mix of old finds and a new trace | Keep all progress, matched by ID | Such updates turn out to be common, or tests show that players with access needs take much longer to finish a level |
| No puzzles in the first case | Protects the hidden-object core (D-003, D-009) | One or two skippable puzzles | A case outline has a key action that no search can show |

## How many objects fit on desktop

**Ten, in a picture about 2 to 2.5 m wide.** A desktop picture is larger than a phone's, but each object still needs a natural place, fair light and quiet space around it.

- **Places and light.** In a private trial, a computer searched for layouts of one indoor scene about 2.4 m wide. It used plain boxes with guessed real sizes, half as many props, modelled light, and the sizes and gaps on this page. An independent reviewer then checked the model and searched it with a second method. Ten objects fit, and still fit with every object 10% larger, but neither found a layout at 20% larger. Twelve can also fit, but more tightly, and no layout was found at 10% larger. **So we choose 10 for its margin, not because 12 is impossible.** A failed search does not prove that a skilled designer cannot do it. The trial did not test the Spread check in [Requirements for every scene](#requirements-for-every-scene). In our first arrangement of the room, the layouts we checked for it, with 10 objects and with 8, all had nothing to find on one side of the picture, so none of them passed. **We have since rearranged the room in the model.** With the nightfall lighting now planned (`PROPOSED`), the model finds layouts of 10 objects that pass the Spread check, at normal size and with every object 10% larger. Fewer searches succeed at the larger size. An independent check passed an earlier daylight version of the rearranged room, with limits. An independent check repeated the results and calculated the light separately, and passed the nightfall version with limits. The model uses plain boxes with guessed sizes and guessed light. It does not show that a drawn picture will pass, that props hide the finds by size, that objects stand out from what is behind them, or that people can find and name them. No person has tested it. This page leaves out the details, so nobody can repeat the trial from it.
- **Quiet space.** In that trial, finds, props and fixed things covered about a quarter of the picture.
- **Search time.** At RB-02's untested paces, 10 objects make a level of about 3.5 to 5 minutes for experienced players and 8 to 12 for newcomers. Two more add 0.4 to 0.7 and 1.3 to 2 minutes.
- **Work.** Each extra object needs its own drawing, a description, a description picture, a hint circle, the background behind it and checks. Every two objects also need one more prop.

**Eight is the strongest alternative for a first level.** It leaves the scene designer much more freedom and makes a shorter level, of about 3 to 4 minutes for experienced players and 7 to 9.5 for newcomers. Choose it if newcomers tire, or if a drawn scene looks crowded. First try swapping an awkward object or moving the furniture. Never shrink the objects or the quiet space.

**How much of a place to show.** This table gives the smallest visible short side that passes, at the object's own distance from the viewer. Things further back need to be larger.

| Real width shown at that distance | Minimum, 142 pixels | Target, 177 pixels |
|---|---|---|
| 1 m | 3.7 cm | 4.6 cm |
| 1.5 m | 5.5 cm | 6.9 cm |
| 2 m | 7.4 cm | 9.2 cm |
| 2.5 m | 9.2 cm | 11.5 cm |
| 3 m | 11.1 cm | 13.8 cm |
| 4 m | 14.8 cm | 18.4 cm |

A slipper about 10 cm wide passes in a picture up to 2.7 m wide at that distance, and reaches the target up to 2.1 m.

**Spacing.** Keep the centers of small finds at least 189 pixels apart, sideways or up and down, in the 3,840-pixel picture: 154 for the tap area and 35 for the gap. A straight line of 189 pixels at an angle is not enough, because the tap areas can overlap. Larger finds need more. The larger tap setting needs its own check, as on phones.

## Do the objects fit on a phone?

**This section is evidence for the mobile version only.** It no longer limits the desktop scenes. It supports giving mobile its own closer views or shorter lists: an object that just passes in a 2 m wide desktop picture is 7.4 cm, but needs 11.8 cm on an iPhone SE and 9.1 cm on a Galaxy A07. Shorter lists alone do not make an object larger, so a wide scene will need closer views.

**With small abstract shapes on an iPhone SE, 10 fit easily, 12 fit in a well-planned indoor scene and 14 rarely fit. On a Galaxy A07, 14 of these shapes fit in most scenes.** Ordinary objects at real sizes often need more room. So on a phone as small as the SE, 10 to 12 is the range to try, and 12 needs a measured layout first. This is geometry with assumed shapes. It says nothing about fun, fairness or what a skilled designer can arrange.

**Real objects need their own check.** "Fit easily" comes from small abstract shapes. Many ordinary objects take more room at their real sizes, so every mobile scene must check its own objects, at the size they appear in its picture, on the smallest supported phone. **An untested estimate:** in three trial levels, with pictures about 1.7 or 2 m wide, guessed real sizes and two large objects each, 10 objects and the trace fit in 52% to 92% of random layouts on the iPhone SE, and 12 in 13% to 52%. On the Galaxy A07, 12 fit in 65% to 99%. The layouts are random, so a low share means a cramped scene, not an impossible one. The shares leave out lamps and other fixed things, which also take room. In one of the three levels, adding a lamp cut the share for 10 objects on the SE from about 52% to between 27% and 47%. This page does not list the sizes, usable share or number of runs, so nobody can repeat the estimate from it. Use it only as a reason to measure each scene.

RB-03 calls the iPhone SE a small stress case, not a typical Filipino phone. It adds the low-cost Galaxy A07 as a comparison. The table shows how often a random layout had room for every listed object and the trace.

| Trial | Usable share of the picture | iPhone SE: 10 / 12 / 14 objects | Galaxy A07: 10 / 12 / 14 objects |
|---|---|---|---|
| **Mixed shapes:** a third each 9 × 9, 9 × 12 and 9 × 16 mm | 100% | 100% / 84% / 24% | 100% / 100% / 100% |
| | 80%, such as a full shelf wall | 96% / 51% / 5% | 100% / 100% / 100% |
| | 55%, such as a road at night | 26% / 2% / 0% | 100% / 96% / 64% |
| **All compact:** every area 9 × 9 mm | 100% | 100% / 100% / 94% | 100% / 100% / 100% |
| | 80% | 100% / 96% / 61% | 100% / 100% / 100% |
| | 55% | 75% / 20% / 1% | 100% / 100% / 98% |
| **Mixed, plus one similar prop for each object** | 80% | 95% / 28% / 0% | 100% / 100% / 100% |
| **Mixed, plus one similar prop for every two objects** | 80% | 95% / 51% / 4% | 100% / 100% / 100% |
| **Areas of 14 mm** | 80% | 0% / 0% / 0% | 76% / 22% / 1% |

**Props cost space on a small phone.** Matching every object with a prop of similar size drops 12 objects from 51% to 28% on the SE. We require one for every two objects, which costs almost nothing in this model.

**Areas of 14 mm would change the design.** On the SE at 80% usable, 6 objects and the trace fit 72% of the time and 8 fit 2%. On the A07, 8 fit 99% and 10 fit 76%. If 14 mm became the layout rule, a level would hold about 6 objects on the SE and 8 to 10 on the A07.

**A 14 mm setting needs its own check, as RB-03 says.** On a 9 mm layout, neighbouring squares can overlap at 1×. RB-10 suggests that objects reach 14 mm only at full zoom. By our geometry that can work, because two centres 11 mm apart are 22 mm apart at 2×, and 14 mm squares with a 2 mm gap need 16. Check every scene at both sizes before offering the setting. The nearest-centre rule only settles a tap; it does not replace that check.

**Method.** The pictures are about 85 × 48 mm on the SE and 110 × 62 mm on the A07, from RB-03 and the interface draft, before cutouts. The tables use the normal picture size. A setting that makes the scene smaller, such as the largest text on the A07, leaves less room than they show, and needs slightly larger objects. Each result is 1,000 random layouts, or 4,000 for the SE rows with props. Areas are placed largest first, turned either way, fully inside the picture and 2 mm apart, with up to 400 tries each. "Usable" is modelled by blocking one connected patch on an 8 × 5 grid, which no area's centre may enter. Props are 5 × 10 mm and stay off every area. The 14 mm trial uses two 14 × 14 areas for each 14 × 16. A repeat run can differ by about 3 points.

**Scale limits the scene too.** If objects keep their real size, a phone picture can show only a small piece of a place. This table gives the smallest real short side that passes. Its desk column uses RB-03's earlier large display, so use the [desktop table](#how-many-objects-fit-on-desktop) for desktop scenes.

| Real width shown, at the object's distance | iPhone SE, 5 mm trial (6 mm) | Galaxy A07, 5 mm trial (6 mm) | Tablet, 6 mm, full width (side column) | Desk display, 10 mm |
|---|---|---|---|---|
| 1 m | 5.9 cm (7.1) | 4.5 cm (5.4) | 2.9 cm (3.5) | 2.1 cm |
| 1.5 m | 8.8 cm (10.6) | 6.8 cm (8.2) | 4.3 cm (5.2) | 3.1 cm |
| 2 m | 11.8 cm (14.2) | 9.1 cm (10.9) | 5.8 cm (7.0) | 4.2 cm |
| 3 m | 17.7 cm (21.2) | 13.6 cm (16.3) | 8.7 cm (10.4) | 6.3 cm |
| 4 m | 23.6 cm (28.3) | 18.2 cm (21.8) | 11.5 cm (13.9) | 8.4 cm |

A slipper about 10 cm wide needs a picture no wider than 1.7 m at that distance on the SE, or 2.2 m on the A07. In the 6 mm trial, those are 1.4 m and 1.8 m. Phone scenes are therefore a counter, a shelf or a bench. That limits environmental storytelling, so a whole room or road must appear in the cutscene before the level.

## Requirements for every scene

These apply to artists and scene designers. The object rules in the [GDD](../game-design-document.md#rules-for-every-object) and the size, contrast and spacing checks in the [object-size draft](../../ui/object-size.md) also apply. **Measure in the original picture, 3,840 × 2,160 pixels, with the whole picture visible.** The picture keeps its size at normal and enlarged text on desktop, by the UI/UX Designer's calculation, so one measurement covers both. **The Size, Room and Hint circles checks in the table below must pass in every layout the game offers,** including the smallest supported window and the larger tap setting. **With the larger tap setting on, the Room check at the starting zoom still uses the normal areas.** Check the larger areas and their gaps at full zoom: 238 of the picture's 3,840 pixels on desktop and web, and 14 mm on phones. The scene layout for that setting is still `OPEN`, so do not offer the setting until every scene passes in it. A container view may be shown smaller than the scene, but its object must still pass at the smallest size the view is shown.

**The mobile version repeats these checks on its smallest supported phone,** with RB-03's 5 mm minimum, 6 mm aim, 9 mm areas and 2 mm gap. On phones, some settings make the picture smaller, as the largest text does on the Galaxy A07, so check at that size too. Keep the picture as close to its normal size as possible, about 85 × 48 mm on the iPhone SE. Tap areas keep their size when the picture shrinks, so the gaps between them shrink.

| Requirement | Pass condition |
|---|---|
| Frame | A 16:9 picture of a place about 2 to 2.5 m wide where most finds sit. A closer view, down to about 1.7 m, is allowed if the scene brief gives the reason. The real size of each find passes the [desktop scale table](#how-many-objects-fit-on-desktop) at its own distance |
| Count | 10 listed objects, exactly 1 trace and at most 2 containers, as the level map says |
| Spread | Divide the picture into 3 columns and 2 rows. Each part holds 1 to 4 finds. Near, middle and far depth each hold at least 2, [measured as below](#how-to-measure-depth) |
| Size | The visible short side of every find, trace and closed container is at least 142 pixels without zoom, and so is that of an open container that has a container view. Aim for 177 pixels where the scene allows. Measure an object in a container view in that view |
| Room | Selection areas lie fully inside the picture and clear of the interface. On desktop and web, each is at least 154 pixels wide, with 35 pixels between them, so the centers of small finds that line up are at least 189 pixels apart |
| Overlap | Finds never cover each other. An unlisted prop may cover up to a third of a find, if the part that identifies it still passes the size check |
| Thin things | Keys, cigarettes, candles and closed umbrellas usually fail the size check. Replace them or give them a broader shape |
| Names | Each name fits one visible object in every launch language, checked separately. "Bakas" means both a trace and a footprint, so never use it alone as an object name |
| Unlisted props | At least one recognizable prop of similar size for every two listed objects, outside every selection area, so size does not give the finds away. None fits a listed name |
| Emptied picture | With every listed object gone, the picture still passes [the check below](#the-emptied-picture) |
| Light | Believable sources light every find. At least one is visible. A source outside the picture, such as a side window, shows clearly in the light it casts. Each find can be named in a grayscale copy |
| Containers | Closed: looks openable, passes as an item and shows nothing of its object. Open in place: its object lies fully inside the opening and passes the size check at 1×, and the open container covers no other find. Container and contents share one place in the layout |
| Container views | A 16:9 picture of the open container. At 1×, the object is whole, has a short side of at least 142 pixels in a 3,840-pixel view, and has a full selection area. That area is clear of the "Back to the scene" control at the largest text size and with the larger tap setting on. Nothing else in the view fits a listed name. The object also passes RB-03's contrast checks, and the picture passes the sharpness check below. In the scene, the open container shows nothing of the object, covers no other find, and passes the size, room and overlap checks in its open shape |
| Trace | Has at most one hiding factor and no glow. No listed name could describe it. It is visible from the start. Its question gives a fact, or a reason to look, that the level had not given before. "What was left here?" alone does not pass. The question never states everything the trace shows. The explanation, which is the text with the close view, adds at least one new fact, the **added fact**, and the player can see the evidence for it in the trace, in the scene at the starting zoom. Any detail that this evidence depends on passes the [size and light checks](../../ui/object-size.md) for an identifying cue. The close view may show it more clearly, but never for the first time. Neither the level nor its question has given the added fact. The player can work it out from the trace before anyone explains it, using only everyday knowledge, what this level has told them up to and including the question, and what their case file holds. Without any other new fact, it does the trace's job in the [level map](level-progression.md#level-map), such as contradicting an earlier explanation. A character may also tell other facts, there or in the cutscene that follows. Those need no evidence in the picture, but never replace the added fact. The scene brief writes down what the question gives, the trace's job, the added fact, and one plain question that checks whether [fresh readers](#hiding-factors-and-scene-checks) can see the detail behind it |
| Hint circles | Each circle contains its target's selection area, and its centre lies outside it. For a container with a view, this holds for both its closed and its open shape |
| Difficulty | Matches the hiding factors in the [level map](level-progression.md#level-map) |
| Sharpness | An original 3,840 × 2,160 pixels, kept in layers. That is sharp at 2× on both desktop examples, which need 3,072 and 2,176 pixels. Nobody has shown that an image tool delivers this much real detail. For other screens, 2× takes twice the picture's width on screen: 2,176 pixels for the iPhone SE, 2,272 for the Galaxy A07, 4,320 for the example tablet in the preferred full-width layout (3,584 with a side column) and 8,192 for RB-03's desk display. At 3×, multiply those by 1.5 |

### How to measure depth

Before placing anything, the scene brief fixes two ends. The near end is the front edge of the nearest place where a find may go, such as a counter or a patch of floor. The far end is the back wall indoors, or the back of the farthest place where a find may go outdoors. Measure straight away from the viewer along the floor, ignoring height and left or right. Divide that distance into three equal parts: near, middle and far. The brief's floor plan records each find's distance. A checker measures there, then confirms that the picture shows each find in that place.

A find belongs to the part that holds the middle of its own depth, front to back. A hanging find counts at its distance, not its height. A container and its contents count once. The ends do not move when finds move. Keep at least two finds at each depth. Indoors, avoid relying on one within 5 cm of a limit.

### The emptied picture

**PROPOSED: check every scene twice, once full and once with every listed object gone.** The trace question is asked over the second picture. If found objects stay in the finished game, only the last point still applies, and it then covers the listed objects too.

- **Clean backgrounds.** Behind each object the picture is complete, without its shadow, reflection or outline. Players find objects in any order. So check each object gone alone, each pair of neighbors gone together, and all of them gone. Neighbors are two objects whose shapes, shadows or reflections touch or overlap. If the scene has a [background change that stays](#one-background-change-may-stay), check with both pictures.
- **Nothing left floating.** No listed object holds up or carries anything, including another listed object, because players find them in any order.
- **The trace has company.** At least one recognizable unlisted thing of similar size stays in the trace's own sixth of the picture, and at least one stays inside its hint circle. They may be the same thing. Similar size means a short side between half and twice the trace's (a first value). Leaf litter, cobwebs, furniture and the building do not count.
- **Nothing points to the trace.** When any object leaves, the trace and the unfound objects become neither brighter nor clearer, and nothing that covered them goes. Measure this with the [contrast check](../../ui/object-size.md#3-check-the-light-and-identity) in the object-size study, at the same points before and after.
- **The place still tells the truth.** With only unlisted things left, it still looks as the story needs, for example lived in and not abandoned. Unlisted props must carry that, not the listed objects.
- **The question has one fair answer.** Nothing else in the picture answers it as well as the trace. The scene brief lists the two next best answers and says what rules each one out. The player must have been told this in the level itself, not only in a cutscene that can be skipped.

**Risk: players may eliminate instead of thinking.** The question comes over the emptiest picture. If only one other thing in the hint circle compares with the trace, a guess there is right one time in two, and a wrong click costs nothing. **We keep 1 as the value to test.** Before a hint, the player still faces every unlisted thing in the picture. After it, half the answer is given on purpose, and the close view explains the trace to everyone, including those who guessed.

Two comparable things in the circle are the strongest alternative, which makes a guess right one time in three. In our own rough trial of one indoor scene, with every listed object 10% larger, we found a layout with one such thing and none with two. That does not show that two cannot fit, and nobody else has checked the trial. Use two where the scene has room, and make two the rule if testers find the trace but cannot say why it matters.

### Hiding factors and scene checks

**A scripted event does not need to pass these checks while it plays,** because no click counts then. The picture before it and the picture after it must each pass them all.

**Hiding factors** are how we count difficulty. A find has 0 (easy), 1 (medium) or 2 (hard), never more:

- a prop covers part of it;
- it sits somewhere unexpected but logical;
- it lies beside unlisted props of similar shape or color.

These match the position, overlap and context that the GDD allows. Small size is never a source of difficulty. Silhouette and contained objects have at most 1 factor.

**Prefer a container that opens toward the player, and use a view when the check calls for one.** RB-03 allows objects that are too small for the scene in a marked close view that opens with one press. Each one adds a second view and a "Back to the scene" control. It also adds one full 16:9 picture. The scene still needs its own picture of the open container, as it does for a container that opens in place. Containers that open upward, such as boxes, chests and deep drawers, often hide their contents behind the near rim when seen from standing height. In a level with two containers, try to make both open in the same way, so the player learns one behavior at a time.

**The scene brief supplies for each item:** object ID, name, accepted names, identifying cue, description, the description's picture (a clear drawing or a silhouette, as Joff chooses), a silhouette if it is a silhouette entry, type (named, silhouette, contained, container or trace), any second object that also counts, hiding factors, visible shape, square centre and hint circle. For each container, it also says whether it opens in place or in a container view. The Technical Architect decides the file format.

**Before a scene passes,** four fresh readers check the finished picture at the size the laptop example shows it, 247 × 139 mm. A fresh reader has not seen the place, its layout or its list.

1. **Without names, two readers:** we point to each item's place, and they say what it is and how they know.
2. **With the list, two other readers:** they find every item and say whether it was visible and fairly named. The trace is not on the list, so it comes last: they see the emptied picture and the trace question, answer it and say how they knew. If a reader points out the trace before then, the checker notes it, says nothing about it and still asks the question. If both readers do, the scene's designer checks that the question still gives them a new reason to look.

After the trace question, these two readers also answer the brief's plain question about the detail behind the added fact, then point to the evidence, without the close view. The [QA plan](../../playtesting/qa-and-playtest-plan.md) gives the steps (QT-72).

A reader misses the trace by not choosing it, or by giving another answer. If one reader misses it, the second-look rule below applies. The trace question fails at once if both miss it. It also fails at once if both choose it but give no reason except that little else was left, or that they had already noticed it. If the scene brief does not rule out a wrong answer, fix the scene or the question before the second look.

For an object inside a container, the first check uses the picture with the container open, or its container view. In the second, we show that picture once the reader points to the container. Not finding the container counts as missing the object.

**Nobody does both checks,** because the first one shows where every hidden object is. Readers may check other new places, but not a changed version of a place they have seen.

If one reader misses an object, two new readers repeat that check on the unchanged picture, except for a fix that the trace question needed first, and it fails if either of them misses it. If both readers miss it, the check fails at once. In the first check, a reader misses an object by not giving an accepted name for it, or by not pointing out what identifies it. In the second, a reader misses it by not finding it, or by calling it not visible or misnamed. The scene's designer writes the accepted names and the identifying cue beforehand.

## Values

| Value | Start | What would settle it |
|---|---|---|
| Identifying shape, short side | Desktop and web: at least 142 pixels in a 3,840-pixel picture, target 177. Mobile, later: 5 mm phone, 6 mm tablet; 6 and 7.5 mm also on trial (RB-03) | RB-03 device test |
| Listed objects in a level | 10; 8 as the alternative for a first level | Software test: do players tire, or find it sparse? |
| "Saving…" sign appears; the game carries on as if storage were unavailable | 1 s; 5 s | Engine test T5, which needs Joff's permission |
| Selection area; gap | Desktop and web: 154 and 35 pixels in a 3,840-pixel picture. Mobile, later: 9 mm square or platform default if larger; 2 mm; 14 mm also on trial (RB-03) | RB-03 device test |
| Tap movement limit in the picture | Desktop and web: `OPEN`. Mobile, later: 3 mm; 4.5 mm also on trial (RB-10) | Software test, including players with limited dexterity |
| Guard after a control or item reacts; before the button can open or collect | 0.5 s; 1 s | The same test |
| Maximum zoom | 2×; 3× also on trial (RB-10) | Software test with low-vision players |
| Recharge; pause | 30 s, with 45 s as the alternative; 5 s (GDD) | Software test with newcomers and experienced players; paper test for the pause |
| Hint circle | At least 28% of picture width | Software test: share of players who find the object from the circle |
| Help offer | 90 s | Software test: did they notice it? Do players welcome it, or had they nearly found it? |
| Unlisted props | 1 for every 2 listed objects | Software test: do players guess finds from their size? |
| Found object gone from the picture | By the end of the 1 s in which its name shows | Software test: do players see which object they found? |
| Unlisted things near the trace in the emptied picture | 1 in its sixth of the picture and 1 in its hint circle, which may be the same; 2 in the circle as the alternative | Software test: can players say why the trace matters, or did they pick it because little else was left? |
| Similar size, for things near the trace | Short side between half and twice the trace's | The same test, and the fresh readers' answers to the trace question |
| Delay between states; container opening | 1 s; 0.5 s | Software test |
| Passage into a level; into the explanation, from the answering tap; into a cutscene | About 7 s; about 6 s; about 4 s to the complete picture | Software test: do players skip them, or call them slow or too fast? |
| Scripted event: longest; most in a level; listed objects still to find | 3 s; 1; at least 2 | Software test: do players notice it, feel uneasy, or think the game stopped responding? |
| Fade in a scripted event: each way; fastest change; darkest point | At least 1 s; a fifth of the fade in 0.1 s; a quarter of normal relative luminance | Both flash checks, then a software test that includes players with low vision, migraine or light sensitivity, under the QA plan's safety rules |

## Paper test plan

**Status: written only. Nobody has been contacted, and nothing is scheduled.** QA and Playtesting owns the test, including a written plan for finding testers, consent and age rules. It needs eight people who have not seen the scenes: **four experienced players and four newcomers**. Agents cannot stand in for them. Nobody may be contacted before Joff approves.

**Questions**

1. Do players understand and enjoy the trace more in option A than in B or C?
2. Does a 5-second pause make players search the hint circle?
3. How long does a find take for experienced players, and how long for newcomers? The [case length estimate](level-progression.md#case-length) uses a separate pace for each group.
4. Which objects in the two drawings are hidden or named unfairly?

**Materials.** Two hand-drawn line scenes marked "TEST ONLY, NOT CANON", one set indoors and one outdoors. The Hidden-Object Scene Designer writes both briefs to the requirements above. Do not use an image generator (Q-003). Each scene has 10 listed objects (4 easy, 4 medium and 2 hard) and a trace. One of the easy or medium objects is in a paper-flap container. Draw them large, then print them 247 × 139 mm, the size the laptop example shows, on landscape A4 paper. Use the same print in the interview. Also prepare list cards, description cards, the trace question, a close-view card, clear hint rings, two stopwatches and an observation sheet with each object and its difficulty already printed. The rings are 69 mm wide, 28% of the print's width. Make a larger ring for any object bigger than about 30 × 30 mm on the print.

### Placing testers in a group

Ask about experience before booking, after QA's first consent step. Describe the games first: "You search a detailed picture on a screen for the things on a list." Hidden-object scenes inside other games count. Printed puzzle books do not count as playing. Also ask experienced players which device they usually play on, and report it. It does not affect their group. Then use the first row that fits:

| Group | Who belongs in it | Tester numbers |
|---|---|---|
| Experienced player | Has played hidden-object games for at least 5 hours in total and, in the past 12 months, either reached the end of one or played in at least 4 different weeks | 1, 3, 6, 8 |
| Newcomer | Has played hidden-object games for an hour or less in total, ever, and has not used printed hidden-object puzzle books in 4 or more different weeks in the past 12 months | 2, 4, 5, 7 |
| Not in this test | Anyone else | None |

- These answers alone decide the group. Skill at other games does not count, and nobody changes group after booking.
- Draw lots for the tester numbers within each group.
- Someone who drops out before starting, or withdraws their results before the report, is replaced from the same group and the replacement plays the same rounds. Someone who stops partway counts as a result, unless they withdraw it.
- Aim for a similar spread of ages in both groups. With four people in each, we could not tell the effect of age from the effect of experience.

The limits of 5 hours, 12 months, 4 weeks and 1 hour are our judgment. Leaving out the people in between makes the two groups clearly different.

### Schedule

Every tester plays both scenes, once with option A and once with a rival.

| Tester | Group | First round | Second round |
|---|---|---|---|
| 1 | Experienced | A, indoor, 5 s pause | B, outdoor, no pause |
| 2 | Newcomer | A, outdoor, no pause | B, indoor, 5 s pause |
| 3 | Experienced | B, indoor, no pause | A, outdoor, 5 s pause |
| 4 | Newcomer | B, outdoor, 5 s pause | A, indoor, no pause |
| 5 | Newcomer | A, indoor, 5 s pause | C, outdoor, no pause |
| 6 | Experienced | A, outdoor, no pause | C, indoor, 5 s pause |
| 7 | Newcomer | C, indoor, no pause | A, outdoor, 5 s pause |
| 8 | Experienced | C, outdoor, 5 s pause | A, indoor, no pause |

**These rounds work with four people in each group.** Everyone plays option A. Within each group, A is balanced for scene, order and pause, and two people meet each rival. So experience is not mixed up with the option a person saw.

**One thing is tied together.** Experienced players meet B without the pause and C with it, and newcomers the reverse. Any split of these rounds that keeps A balanced and gives each rival two people from each group ties the rival to the scene, the order or the pause. We chose the pause because it begins only after a hint, so it should affect search times least. **Read the option and hint results across both groups, and never compare what the two groups think of a rival.**

The strongest alternative drops B and gives all eight people C. Nothing would be tied, but we would learn nothing about B. We keep B because it tests whether the trace needs a search of its own.

### Running a session (about 40 minutes)

1. Follow QA's consent steps. Record a tester number and group, not a name. Head each round's sheet with the option, scene, order and pause.
2. Read the same short introduction to everyone. It says: "Find the things on the list. Hints are free, and you can ask for one at any time. Point at each thing as you check it, and say its name when you choose it. If you choose something that is not on the list, I will tap the table once." Seat the tester about 50 cm from the picture.
3. The tester points with a pencil. Only a named choice counts as a find or a wrong choice. The facilitator marks finds and applies the hint rule with a second stopwatch. Do not help or explain. **For every choice that finds nothing, tap the table once and say nothing.** In option A, this includes the trace until the list is complete. React and write in the same way each time, so the tester sees no difference. After the tenth object, give the trace question to everyone in the same words. A wrong answer to it gets the same tap on the table, and a hint for the trace has the usual two steps. In options B and C, an early choice of the trace counts as finding it.
4. Start the stopwatch when the tester first sees the picture and list, and let it run while they read. For **every find by every tester**, the observer marks the object on the sheet and writes the stopwatch time and whether it had a hint. They also write the time of each wrong choice, opened description, hint step and early choice of the trace, and the first time the tester points at the trace. **Record an early choice under its own heading, never as a wrong choice.** For the trace question in option A, they write when it was given, each choice made, any hint, and when the tester chose the trace.
5. For each hint, the observer notes whether the tester **searched the ring**: before asking for step two, they pointed at or named at least one thing inside it. Silent looking cannot be counted reliably, so remind a tester once per round if they stop pointing.
6. After each round ask: "What did you learn about this place?" and "How did the last part feel?" Do not say "trace" or "delay" first.
7. After both rounds ask which one they would play again and why. Show the same print again and ask whether each missed object was visible and fairly named. Last, on the option A print, point to the trace and ask: "When did you first see this?" If they chose it before the question, also ask: "What did you think when I tapped the table?" Ask both only after the second round, so they give nothing away.

### Reading the result

These limits are set now so nobody can bend them later. Report counts, not percentages. If testers had no real preference, 3 or more of 4 would still choose the rival about one time in three. The test therefore chooses what to try next in software and settles no rule.

**Before using the table below, check how many testers noticed the trace early in option A.** A tester noticed it early if they chose it before the question, or if they pointed at it before the question and also said afterwards that they had seen it by then. Pointing alone is not enough, because testers point at everything they check. Memory alone is not enough either, because people remember this badly once they know the answer. Report beside the count how many only pointed at it and how many only remembered it. Four testers see each scene there. If 6 or more of the 8 noticed it, or all four in one scene did, fix each scene where 3 or more did. Retest with people who have not seen that scene, and do not use the table on the first results.

For the choice between A, B and C, use the first row that fits. Count a tester as calling the question a delay if they call it slow, a chore, or a repeat of something they had already done. Count a tester as able to say what the trace showed only if they give the added fact that the scene brief names. Repeating the question does not count, and neither does a fact that only a character tells.

| Result | What we do |
|---|---|
| 3 or more of 8 call the question in option A a delay, and more than half of those had noticed the trace early | No answer yet, because they already knew where to look, or had to choose the trace twice. In software, compare option A as written with [one line for everyone](#why-the-question-is-always-asked) and with option C. Add option B if the B row below also fits |
| 3 or more of 8 call the question in option A a delay, and 3 or more of testers 5 to 8 prefer C | Make C the lean, and compare it with A in software |
| 3 or more of testers 1 to 4 prefer B and recall its evidence as well as A's | Make B the lean, and compare it with A in software |
| 6 or more of 8 can say what the trace showed in option A, at most 2 call the question a delay, fewer than 3 of testers 5 to 8 prefer C, and fewer than 3 of testers 1 to 4 prefer B | Keep A as the lean |
| Any other pattern | No answer. Compare A and C in software |

**Beside the result, give the same counts for testers who noticed the trace early in option A and for those who did not:** how many there were, how many called the question a delay, and how many could say what the trace showed. If both groups called it a delay about as often, say that the test gives no sign that noticing it early is the cause.

**Also say how many testers chose the trace early, and how many of those thought that the tap on the table ruled it out.** If any did, try the line for everyone in software. If nobody chose it early, say that this test tells us nothing about that risk.

For hints, count only each tester's first three uses in each pause setting, and report the rest beside them, so that one heavy user cannot decide the result. Draw no conclusion until each pause setting has at least 10 counted uses from at least 4 testers. With fewer, leave the question to the software test. That may well happen, because eight testers can give at most 24 counted uses in each setting, and experienced players may rarely ask for a hint. Say how many uses came from each group, because newcomers may supply most of them.

| Result | What we do |
|---|---|
| With the pause, testers searched the ring in at least half of uses, and clearly more often than without it (by 3 or more uses in 10) | Keep both steps and the pause |
| With the pause, testers searched in at least half of uses, but not clearly more often than without it | Keep both steps, and try no pause in software |
| With the pause, testers searched in fewer than half of uses | Try a one-step hint in software, as the GDD proposes |

**Do not compare the pauses within option A alone.** There, the 5-second pause always comes with the indoor scene first or the outdoor scene second. A difference could come from the pause or from that pairing of scene and order. The table above counts both rounds, where each pause meets every pairing in the same number of rounds. Hint uses may still be uneven, so say how many came from each pairing.

For the scenes:

| Result | What we do |
|---|---|
| In option A, nobody notices the trace early or says afterwards that they had, 6 or more notice it, or all four testers of one scene do | Make the trace easier or harder to notice, then retest. Report first-round and second-round testers separately |
| Across all eight testers, the middle search time for hard finds is no longer than for easy ones | Rewrite the hiding factors. If "at least" times could change this answer, or fewer than half of the hard finds have a time, give no answer |
| 2 or more testers call the same object hidden or misnamed | Redesign that object |

For the times, work out two things:

- **Search time for each find** runs from the listed find before it, or from the start of the round. An early choice of the trace does not restart it. If the find had a hint, stop at the request for step one and write "at least", because the tester was still looking. If the request came before the previous find, record no search time for this one. A find counts as hinted only if the hint was for that object. Use these times to compare easy, medium and hard finds.
- **Each tester's pace** comes from their option A round: the time from the start to the last listed find, divided by 10. It includes hinted finds, because players will use hints too. State the number of hints beside it. If a tester stops early, report the time and number of finds instead of a pace, and use "Any other pattern" for that group.

Report the four paces in each group separately, as paces "on paper at laptop size". **Never average all eight into one "typical player".** Compare each group with the pace in our estimate: 12 to 20 seconds for experienced players, and 40 to 60 for newcomers.

| Result for a group | What we do |
|---|---|
| All four paces are above the range, or all four are below it | Say that our range may be too low or too high, and show the four paces beside it. If all are above, say that pointing may be the cause. If all are below, say how many hints were used. Do not work out a new case length |
| Any other pattern | Keep the range, and show the four paces beside it. This does not confirm the range |

**Neither result sets a case length or changes the number of levels.**

### What four people per group can show about case length

**Four people can suggest that our estimate is wrong. They cannot tell us how long a case is.**

They can show:

- **that a range may be wrong.** If our range held a group's true middle pace, four people picked at random would all land above it, or all below it, at most 1 time in 16 for each direction.
- **that newcomers are slower,** as our estimate assumes. If the groups did not really differ, all four newcomers would be slower than all four experienced players only 1 time in 70.

They cannot:

- **give a precise pace.** Even with four people picked at random, a group's true middle pace would fall outside their fastest and slowest about 1 time in 8. Volunteers are not a random sample. If people's paces vary by a spread of 0.4 on a log scale (our assumption, untested), the true middle pace could be about one and a half times what we measure, or two-thirds of it.
- **choose between 5 and 6 levels.** Our estimates for those differ by only about a fifth.
- **describe all players.** The test leaves out people between the two groups, and it does not show how common each group is.
- **give the time on a screen.** Pointing at everything slows people down, and a line drawing may be easier or harder to search than a finished scene. Two short rounds also miss silhouettes, cutscenes, and how people speed up or tire over six levels. In each group, two of the four paces come from a second round, after practice. Hints can make a slow player look faster: asking for one on every object takes about 27 seconds a find.

So **case length stays `OPEN` after this test.** Timing both groups in a finished level on a desktop computer would give the first pace worth planning with. Only a whole case, played through, shows its real length. Both need work that Joff has not approved.

**What else paper cannot show:** objects that leave the picture, because a print keeps them all, whether the game's ring and sound seem to say "wrong", passages between states, tap accuracy, zoom, blind tapping, sound, whether 30 seconds feels fair or how a real screen looks. Line drawings also leave out night light and reflections, so **this test cannot compare indoor with outdoor places.** Those questions need the small software test in Q-004 or real scene images, which Joff has not approved.

## Changes to send to the Game Planning Lead

Version 0.18 of the GDD and version 0.14 of the pre-production plan include these changes. The table records what they took from this page.

| Page | Place | Change |
|---|---|---|
| GDD | The loop, step 2, and the paragraph on the range of 10 to 12 | 10 listed objects on desktop. Keep the phone range as evidence for mobile |
| GDD | Tap areas | Add the 142-pixel minimum and 177-pixel target |
| GDD | Collecting with the hint button | 10 objects take at least 4.7 minutes, not 5.7 for 12 |
| GDD | Table of recharge times | One row: 10 objects in every level, 4.5 or 6.75 minutes. If each step had its own recharge, about 10 minutes |
| GDD | Level map, its total and the reason for rising difficulty | 10 objects in every level. 60 listed objects, 6 traces, 66 finds. Longer lists leave fewer natural places and less quiet space |
| GDD | Case length table | 60 objects: 12 to 20 and 40 to 60 minutes. Totals about 28 to 40 and 56 to 80 minutes. Time both kinds of player on a desktop computer |
| GDD | Description pictures | 60, or 65 with clear drawings |
| GDD | Edge cases: the player leaves in the middle of a level | Also saves the chosen entry and revealed names. The game saves before it shows a result. Add what happens [if saving fails or stalls](#if-saving-fails) |
| GDD | Open question on 10 to 12 objects | Ask whether 10 hold attention |
| Plan | Smallest supported phone and screen direction | Frame for desktop. The phone choice now affects only the mobile version |
| Plan | Case length, and the slice and MVP table | 28 to 40 and 56 to 80 minutes. 60 listed objects, and 60 or 65 description pictures |
| Plan | Paragraphs on a 12-object level and the strongest alternative | Every level lists 10, so the slice's level has the size of every other. The strongest alternative for the slice is 8 |

Between them, version 0.22 of the GDD and version 0.20 of the pre-production plan also include the changes from versions 0.26 to 0.28 of this page: scripted events, how depth is measured, found objects that leave the picture, and the cost of their backgrounds.

Version 0.23 of the GDD includes the changes from versions 0.29 to 0.31 of this page. What it says about the trace question still holds: every question gives a new fact or a new reason to look, and never states everything the trace shows. **Version 0.33 replaces the rest. Version 0.24 of the GDD includes these changes (`PROPOSED`, except Joff's words):**

| Page | Place | Change |
|---|---|---|
| GDD | The trace, the point on an early tap | Before the list is complete, a tap on the trace gets the same small ring and quiet sound as any unlisted thing. No message, no mark, nothing saved. The question is the same for every player |
| GDD | How hints work, the point on the trace | The trace always takes the usual two steps |
| GDD | Edge cases: leaving in the middle of a level; a hint while zoomed in; tapping the trace before finishing the list | Remove the saved notice, the one-press outline, the early mark and the reminder |
| GDD | Question 1 for playtests | Ask whether players who tapped the trace early think it was ruled out |
| GDD | One level, steps 1, 4 and 5 | Passages of about 7 seconds into a level, 6 seconds into the explanation and 4 seconds into a cutscene, which the player can skip |
| GDD | The table of options, the row on hints | The trace is no longer an exception |

## Conflicts to settle

1. **How the mobile version gets its pictures (Q-008).** Desktop comes first (D-037), and this decision affects every picture. **Our evidence supports framing scenes for desktop and giving mobile its own closer views or shorter lists later.** The [phone results](#do-the-objects-fit-on-a-phone) show that a scene 2 to 2.5 m wide leaves many ordinary objects too small on a small phone. The alternative is to make every scene fit a phone from the start. It saves rework later, but it limits desktop scenes to about 1 to 2 m. The order has a cost: in two surveys, phones reached 95% of Filipino gamers, and PC 28% to 49% ([RB-01](../../research/players-and-platforms.md)).
2. **The size of tap areas (RB-03).** On phones, a 14 mm layout rule would cut a level to about 6 objects on the iPhone SE, or 8 to 10 on the Galaxy A07, and reopen the counts, times and case length. On desktop, nobody has checked a layout at 14 mm yet. A 14 mm setting would keep the counts, but every scene needs a placement check at both sizes.
3. **Zoom of 2× or 3×.** At 3×, the picture needs 4,608 pixels across on the 24-inch desktop example, more than the 3,840 planned. For other screens, the picture needs 3,264 pixels across on the iPhone SE, 3,408 on the Galaxy A07 and 12,288 on the desk example. The Technical Architect and Art Director should say what is affordable.
4. **The master prompt's test road (section 17).** Its slipper, cigarette and broken mirror are too small to find in a wide road view. At 4 m wide, a find needs a visible short side of 14.8 cm on desktop, and more on a phone. Use the road for art tests and cutscenes, and a closer view for play.
5. **Tap movement of 3 or 4.5 mm.** RB-10 leaves both open. A larger limit helps players with tremor but may turn a short drag into a find.
6. **The picture in a description.** A clear drawing or a silhouette is Joff's choice ([Q-029](../../management/open-questions.md#for-joff-after-stage-4-research)). RB-10 wants a clear drawing that can be enlarged, one for each listed object. We expect that to help players who find shapes hard to read, but nobody has tested it. A generic case needs 60 pictures for its descriptions either way, and clear drawings would replace the silhouettes there. The 5 silhouette entries need their silhouettes either way. With silhouettes, those 5 can serve both places, so a generic case needs 60 pictures in all. With clear drawings, it needs 65.
