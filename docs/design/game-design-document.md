# BAKAS Game Design Document

**Owner:** Game Planning Lead. **Version:** 0.25, 31 Dec 2026. **Review:** version 0.17 put desktop first, as Joff decided. It passed independent review with minor fixes, which version 0.18 applied. Version 0.19 adds a limit on the object count and clarifies the save promise. Those changes passed independent review with minor fixes, which are included. Version 0.20 corrects one line, because rough prototype pictures now exist. Version 0.21 says that a rearranged first-level room now passes the Spread rule in the model. The Project Manager reviewed that change. Version 0.22 responds to Joff's requests for the rough prototype ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)) and adds scripted events. It changes the proposals for found objects and search music. It passed independent review with minor fixes, which are included. Version 0.23 says that the game always asks the [trace](#the-trace) question, to match version 0.31 of the hidden-object rules. It also limits what that question may say. The Game Design Expert reviewed it together with the pages it matches and passed it with one fix, which is included. Version 0.24 matches version 0.33 of those rules: no warning when the trace is tapped early, which Joff asked for, and slower passages between states. The Game Design Expert asked for changes to it, which are included. Version 0.25 matches the engine comparison's change of 31 December 2026, which proposes a one-room test before anyone builds the slice. An independent reviewer passed that change with one minor fix, which is included. Status labels are defined in the [project vision](../planning/vision.md#how-to-read-status).

This is the first design for how BAKAS plays. The hidden-object core, level progression, cutscenes between levels and episodic cases are **CONFIRMED**. **Every specific rule and number below is PROPOSED** unless a line says otherwise.

The numbers are starting points for discussion, and no prototype or playtest supports them yet. This document gives the outline. The Gameplay Designer's [hidden-object rules](gameplay/hidden-object-rules.md) give the exact behavior, and the [level progression](gameplay/level-progression.md) gives the full level map. Earlier versions of both passed independent design review, and each page gives the state of its desktop changes. Joff has approved neither.

## Platforms and controls

**APPROVED ([D-037](../management/decision-register.md#d-037-put-desktop-first-then-web-then-mobile)), the platform order:** "Ok primary platform is desktop, web, then mobile" (Joff, 27 December 2026). The [pre-production plan](../planning/pre-production-plan.md#decided-the-platform-order) lists what is still open, including the release order, operating system and store.

These points are **PROPOSED**:

- Design comes first for a mouse. Everything also works with a keyboard alone, without holding a key, and players can change the keys by launch. In the first playable level, a fixed 3 × 3 grid over the picture is the only way to point by keyboard.
- The game is designed for two screens: 24 inches at 1920 × 1080, and a laptop of about 14 inches at 1366 × 768. It also works in a window.
- Touch still works, for touch laptops, browsers and later phones. Nothing in the picture reacts to the pointer before a click, and nothing depends on a right-click.
- "Web" means a version that runs in a browser. We recommend starting with one free opening level there, which leads to the desktop game. It uses the same pictures and content as desktop.
- We recommend framing scenes for desktop now and keeping the original art in layers. Mobile would come later, with closer views or shorter lists. The alternative is to make every scene fit a phone from the start. Joff decides this, and whether the web version is a free opening level or the whole game.
- Closing the game or the browser tab never loses anything the player has seen confirmed. The only exception is storage that is blocked, full or unavailable, and only if the game has said so. No real build has proven this yet.

In this document, "tap" means a click, a touch, or a press of Enter or Space.

## Core loop

The loop comes from section 4.1 of the master prompt (**BRIEF**):

1. A cutscene introduces the case or situation.
2. The player enters a hidden-object scene.
3. The player searches for the required objects.
4. Important evidence is revealed.
5. The level ends.
6. A cutscene advances the story.
7. The next location or level opens.
8. This repeats until the case is resolved.

## One level

The original target was 6 to 9 minutes on a first play. Untested estimates are about 3.5 to 5 minutes for experienced players and 8 to 12 for newcomers, without cutscenes. Level length is **OPEN**.

1. **Arrive.** After a slow [passage through black](gameplay/hidden-object-rules.md#passages-between-states) (**PROPOSED**), one or two lines say where we are and why we are looking.
2. **Search.** The player finds 10 listed objects in any order.
3. **Find the trace.** One sentence asks for the story-critical discovery.
4. **Understand.** After a second passage, a close view shows the trace and what it means.
5. **Continue.** The trace joins the case file, and a third passage leads to the next cutscene.

**We plan on 10 listed objects in every level, and the number is provisional.** An independent check of the team's box model, which uses guessed sizes, found that 10 can fit, even with every object 10% larger. It did not test our [Spread rule](gameplay/hidden-object-rules.md#requirements-for-every-scene), which depends on [how depth is measured](gameplay/hidden-object-rules.md#how-to-measure-depth), and the first room we modeled failed that rule. **We have since rearranged the room in the model.** With the light we now plan (**PROPOSED**), it finds first-level layouts of 10 objects that pass, even with every object 10% larger. An independent check repeated the results and passed that version with limits, but it does not show that a drawn picture will pass. No person has tested it. The model uses guessed light and leaves out the shadows that people would cast. Some later rooms still need changes. In the first room, twelve can also fit, but more tightly, and no layout was found with objects 10% larger. We choose 10 for that margin, not because 12 is impossible. No scene has been drawn. The alternative for a first level is 8, if newcomers tire or a drawn scene looks crowded. Each scene needs a measured layout before its count is final.

**The phone results stay as evidence for the mobile version.** On a Galaxy A07, there is room for up to 14 simple test shapes in most scenes. If every tap area had to be 14 mm, a level would hold only about 6 objects on the iPhone SE, or 8 to 10 on the Galaxy A07. The rules page shows [how many fit](gameplay/hidden-object-rules.md#do-the-objects-fit-on-a-phone). Ordinary objects at real sizes can need more room than those shapes.

### The trace

The trace is the proposed signature of BAKAS. It is one piece of evidence, such as a slipper facing the wrong way, that changes what the player knows.

- The trace is **visible from the start**, so observant players can notice it early. The game does not react to that.
- The game asks for it after the list is complete, in a plain sentence such as "Something here shows he did not leave alone." Every trace question gives a fact, or a reason to look, that the level had not given before. It never states everything the trace shows: the explanation adds a new fact, and the player can see the evidence for it in the trace, in the scene and without zoom. This example passes if its trace also shows, for example, where the other person came from.
- **If the player taps it before the list is complete, no warning appears.** Joff's words, relayed by the Space on 29 Dec 2026, are "Do not show warning to the last clue when it's clicked while not all items are found yet." He has not said whether this binds the finished game. We propose that it does. The rest is also the team's proposal (**PROPOSED**): the tap gets the same small ring and quiet sound as any unlisted thing, nothing is saved, and the question is the same for every player. If players who tapped it early think it was ruled out, the alternative is one line for everyone, such as "It may be something you already clicked." The rules page gives [the reasons](gameplay/hidden-object-rules.md#why-the-question-is-always-asked).
- A hint is ready when the game asks for the trace. Before then, hints never point to it.
- Finding it takes observation only. The player never has to choose a suspect or submit a theory.

There are two alternatives. The stronger one shows the trace question from the start, beside the list. The search then has a purpose at once, but an early find leaves only chores. The other puts evidence on the ordinary list. That is simpler, but the most important find would then feel like any other. The rules page [compares all three](gameplay/hidden-object-rules.md#the-choice-for-joff) and plans a paper test.

## Object types

| Type | How it works | Use |
|---|---|---|
| Listed object | Named in the list and visible in the scene | Most objects in every level |
| Silhouette | Shown as a shape instead of a name. Opening the entry always gives the name | An occasional variation |
| Contained object | Inside something that visibly opens, such as a drawer. By default the player sees it in place, inside the open container. If it would be hidden or too small there, the container opens in a [container view](gameplay/hidden-object-rules.md#the-container-view), a separate, larger picture. Its list entry carries an "inside something" sign | At most 2 in a level |
| Trace | Asked for after the list | Exactly 1 in a level |

Contextual puzzles are optional. Use at most one or two in a case, only when the story calls for them, and always let the player skip them. We propose none in the first case.

### Rules for every object

- It belongs in that place, region and period, and the scene brief says why.
- Its name matches one object only. If two slippers are visible, either the name separates them or either one completes the entry.
- It is recognizable without zoom on the smallest supported screen. For desktop we propose original pictures of 3,840 × 2,160 pixels, where the smallest object is 142 pixels across its short side and the target is 177. This is calculated, and no person has tested it.
- Its tap area is its visible shape plus a square centered on it. On desktop and web, the square is 154 units wide in a picture 3,840 units wide, with a gap of at least 35 units between tap areas. The [object size study](../ui/object-size.md) gives the phone sizes and a larger setting.
- Difficulty comes from position, overlap and context. Overlap means that an unlisted prop covers part of a find. Finds never cover each other.
- Difficulty never comes from small size, blur, extreme darkness, near-invisible color or trick names.

### Names and language

Object names affect fairness. A player cannot search for a *bilao* without knowing it is a flat woven tray.

The proposal is to keep the Filipino name when it is the natural one. The player can tap any list entry to see a short description and a picture of the object, with no penalty. Whether that picture is a clear drawing or a silhouette is **OPEN** ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)). We expect a clear drawing to help players who find shapes hard to read, but nobody has tested this. A generic case needs 60 description pictures either way, and clear drawings would replace the silhouettes there. The 5 list entries that show a silhouette instead of a name need their silhouettes either way. With silhouettes, those 5 can serve both places, so a generic case needs 60 pictures in all. With clear drawings, it needs 65. The launch languages are **OPEN**, and the [pre-production plan](../planning/pre-production-plan.md#decisions-for-joff) asks for that choice early.

## Mistakes, hints and scoring

| Rule | Starting proposal | Alternatives to compare |
|---|---|---|
| Time limit | None | Optional timed replay after launch |
| Wrong tap | Small, quiet feedback and no penalty | Short pause after many rapid taps, which would punish players with tremor first; score loss |
| Repeated taps | For half a second after a control, object or container reacts, more taps there do nothing. When a container view opens or closes, this covers the whole picture. The buttons that move the view, list paging, volume steps and the digits of the keyboard grid are exempt, unless a proposed setting for 14 mm tap areas is on | No guard |
| Found object | **PROPOSED:** leaves the picture within 1 second, and its list entry is crossed out. Joff's choice for the finished game is **OPEN** | [Stays, with a check mark; leaves, and all return for the trace question](gameplay/hidden-object-rules.md#does-a-found-object-leave-or-stay) |
| Finishing the list | Every listed object is required | A "Move on" button when one or two objects remain |
| Hint supply | Unlimited, with a recharge of about 30 seconds. One is ready when the level starts and one when the game asks for the trace | Recharge of 45 seconds; fixed number per level; hints earned by finding objects |
| Hint effect | Two steps for one recharge: the first highlights an area, and the second can show the object after a pause of about 5 seconds, when the player asks for it. | No pause; a separate recharge for the second step; one step that shows the object at once |
| Hint speed setting | Standard (the default), or No wait, which removes the recharge and the pause | More speeds between the two |
| Stuck player | The game offers help after 90 seconds without a find, a newly opened container or a hint press. The time counts only while the picture accepts taps. The offer waits until a hint or second step is ready, and a setting turns it off | Wait for the player to ask |
| Score | None in the MVP | Optional stars or a completion record |
| Replay | Completed levels can be replayed | Replays with a different object list |

Unlimited hints mean nobody gets stuck, so a level can require every listed object. The recharge still gives players a reason to look first. Players may still stop at the last one or two objects, so tests should watch for that before we keep this rule.

**Blind tapping is OPEN.** A patient player could clear a level by tapping everywhere. A pause after rapid wrong taps would not stop that. If a software test shows people tapping instead of looking, first try offering help earlier, then review the scene.

**Whether found objects leave the finished game's pictures is OPEN.** Joff asked for this in the rough prototype only ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). We now propose it for the finished game too, if every scene passes the [emptied picture](gameplay/hidden-object-rules.md#the-emptied-picture) check. The picture then shows what is left to do. The trace and containers never leave.

It has a cost and a risk. An artist must finish the background behind each listed object that leaves, up to 10 in a level and up to 60 in a generic case. The trace question also comes when the picture is emptiest, so the trace may be too easy to spot, or the place may look abandoned. If tests show that, keep found objects in the picture with a check mark, which needs no extra backgrounds.

**Collecting with the hint button is Joff's choice.** A setting could let the hint button collect an object that it has already outlined, which helps players who cannot see the mark and people who use a single switch. On a desktop the case for it is weaker, because a keyboard can reach any spot in the picture in a few presses. With it on, someone could finish a level without looking at the picture, because hints are unlimited. For 10 objects that takes at least 4.7 minutes at Standard speed, or under a minute with No wait. The gameplay and accessibility pages both recommend offering it, off by default. The rules page [compares the options](gameplay/hidden-object-rules.md#collecting-a-hinted-object-with-the-button). Unless Joff agrees, the setting is not part of this design.

### How hints work

Every rule and number here is **PROPOSED**.

1. **Choosing the object.** The hint is for the chosen entry, whose name stays on screen. The first entry is chosen at the start. Opening the description of an unfound entry chooses it, and it stays chosen after the description closes. When the chosen object is found, the first unfound entry becomes the chosen one. While a hint is in use, the choice is locked to its object. The player can read other descriptions, but must find that object before asking about another, so level 1 should teach players how to choose.
2. **Step one** circles an area around the object, and starts the recharge and the pause.
3. **Step two** becomes available after about 5 seconds and marks the object itself. It never needs its own recharge.
4. **One hint at a time.** The highlight and mark stay until that object is found. The recharge keeps running, but a new hint can start only after that find. Unused hints never add up.
5. **Closed containers.** Step one highlights the area around the container. Step two marks the container, then marks the object once the player opens it. With a container view, both steps mark the container while the scene is open. Inside the view, step one says that the object is in there, and step two marks it.
6. **The trace.** When the list is complete, a hint is ready at once, whatever the recharge shows. It then takes the usual two steps, and the player taps the trace to answer.
7. **Reading, pausing and leaving.** The recharge and pause also run while the list, a description or a container view is open, on every device, so slow readers do not wait longer. They stop for the pause menu, settings, the case file, the trace's close view and cutscenes, and when the game is in the background. The game saves the time left and any hint in use, so leaving and returning does not skip the wait.
8. **Hint speed.** The player can switch between Standard and No wait at any time, with no penalty. Standard is the default. The change applies immediately. After a switch back to Standard, a hint is ready, and the recharge and pause apply from the next step one.

**The pause gives the highlight a purpose.** Without it, a player loses nothing by pressing twice and never looking. The recharge is already running, so the pause does not delay the next hint. The main exception is the last listed object: the trace hint needs no recharge, so the pause before finding that object does delay it.

**We start at 30 seconds because it should be shorter than a newcomer's usual find and longer than an experienced player's.** The paces behind this are untested, so compare 30 with 45. The rules page gives [the full reasoning](gameplay/hidden-object-rules.md#why-the-recharge-starts-at-30-seconds). This table shows the total recharge time for a player who finds everything with hints. The first hint and the trace hint are free of waiting, so a level with 10 listed objects has 9 recharges.

| Listed objects | 30 seconds (proposed) | 45 seconds (alternative) |
|---|---|---|
| 10 (every level) | 4.5 minutes | 6.75 minutes |
| 8 (alternative) | 3.5 minutes | 5.25 minutes |

The pause adds about 10 seconds to each total, because no recharge follows the last two hints. If each step had its own recharge, the 30-second total for 10 objects would be about 10 minutes, so we propose sharing one.

One review of *Enigmatis: The Ghosts of Maple Creek* reports [30 seconds on normal and 60 on expert](https://cogconnected.com/review/enigmatis-the-ghosts-of-maple-creek-review). That shows 30 seconds has been used in this genre, not that it is right for BAKAS.

**No wait is for players who depend on hints**, including some players with low vision. Microsoft's [difficulty guideline](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-108-difficulty-options) advises letting players adjust individual mechanics. The cost is that searching, the core of the game, can disappear for anyone who turns it on. We propose accepting that because the player chooses it. If a score is added, this needs another look.

## Difficulty across a case

A case would have **6 levels in 4 environments**. Two environments return later in a changed state, with new objects and a new trace. Returning lets the player notice what changed, and it reduces the number of environments to draw.

| Level | Environment | Listed objects | New kind of search | Story job |
|---|---|---|---|---|
| 1 | A | 10 | Search, hint and trace | Show ordinary life and the first wrong detail |
| 2 | B | 10 | Hard finds | Establish the person or place at risk |
| 3 | C | 10 | Silhouettes | Give a believable first explanation |
| 4 | A, changed | 10 | Containers | Break that explanation |
| 5 | D | 10 | None: silhouettes and containers together | Bring human and supernatural causes together |
| 6 | B, changed | 10 | None | Deliver the final discovery |

This makes 60 listed objects and 6 traces, or **66 authored finds in a case**. Keep 60 as a provisional planning figure until the scenes have measured layouts.

**Difficulty rises through how objects are hidden,** not through longer lists. Level 5 is the hardest, so players learn containers in level 4 before the hardest search. Level 6 is easier on purpose so that a hard search does not stall the ending. The strongest alternative keeps the peak in level 4, which gives a longer rest before the ending. The [level map](gameplay/level-progression.md#level-map) counts the easy, medium and hard finds in each level.

We propose a small, lit indoor place for the first level. The [comparison with an outdoor scene](gameplay/level-progression.md#indoor-or-outdoor-for-the-first-level) used written layouts only, and no finished picture exists.

## Cutscenes

Cutscenes between levels are **CONFIRMED**. Their format is **OPEN** ([Q-015](../management/open-questions.md#for-joff-after-stage-4-research)), and Joff chooses an art direction first. The master prompt proposes a mix of cinematic illustrations, motion comics and illustrated dialogue.

**The reviewed [format comparison](../narrative/cutscenes/format-comparison.md) recommends one version of that mix (PROPOSED):** illustrated dialogue, with one new view of each new place and extra full pictures only for the opening and the ending. The strongest alternative is illustrated dialogue alone. The comparison covers seven formats, and these are the main ones:

| Format | Best for | Main cost or risk |
|---|---|---|
| Illustrated dialogue | Conversations and interviews | Can feel static, but reuses portraits and backgrounds |
| Cinematic stills | Openings, reveals and endings | Every still is a new image that must match the others |
| Motion comics and parallax | Movement, suspense and arrival | Needs layered art and careful timing |
| Full animation | A rare key moment | Likely the most expensive to produce and keep consistent |

A 6-level case needs 7 cutscenes: an opening, five between levels, and a resolution. At 60 to 90 seconds each, that is 7 to 10.5 minutes.

**Cutscenes could need more artwork than the levels.** If every shot were a new still held for 8 to 10 seconds, one case would need about 42 to 79 images, compared with 4 base environments. Showing approved pictures again, whole or cropped closer, reduces what must be drawn. The recommended version then needs about 21 new pieces for a case, and dialogue alone about 15. A piece is a new view, a new pose or expression, or a changed part of an approved picture.

**We propose a limit of 28 new pieces for a case.** It is provisional until a finished script has been counted and a finished level shows how hard matching pictures is. A first paper count of one unpublished draft case left almost no reserve at 28, so that case may need about 30. These numbers count accepted pieces and rest on assumptions, so do not turn them into a budget.

**Some pictures are outside that limit.** A case also needs 6 level scenes, because two of its 4 environments return in a changed version. It needs 6 close views of traces, 4 pictures of open containers, one more full picture for each container that opens in a separate view, and a reference sheet for each character. It also needs 60 description pictures, whether Joff chooses clear drawings or silhouettes. With clear drawings, it needs 5 silhouettes for list entries as well. If found objects leave the picture, it also needs a finished background behind each one, up to 60. Rejected attempts are not counted either, so any approval for images or spending needs its own limit on attempts.

Every cutscene can be paused and skipped, and it has subtitles. A skipped cutscene leaves a short summary in the case file, so the next level still makes sense.

## Case length

Everything here is **PROPOSED**.

**No case length is set. The earlier 45 to 65 minutes was a planning target, and no player has tested it.** By our calculation, six levels would take an experienced player about 28 to 40 minutes and a newcomer about 56 to 80. Both are untested.

Do not promise a length or set scope, budget or price from these numbers. A paper test may show that they are wrong, but cannot show that they are right. Planning the length of a whole case needs both kinds of player timed in a finished level on a computer. Both tests need Joff's permission.

| Part of six levels | Experienced player | Newcomer |
|---|---|---|
| 60 listed objects | 12 to 20 seconds each: about 12 to 20 minutes | 40 to 60 seconds each: about 40 to 60 minutes |
| Arrival, trace and close view, 6 × 1.5 minutes | 9 minutes | 9 minutes |
| Cutscenes, 7 × 60 to 90 seconds | 7 to 10.5 minutes | 7 to 10.5 minutes |
| **Total** | **About 28 to 40 minutes** | **About 56 to 80 minutes** |

The seconds for each object come from thin evidence in the reviewed research on [other hidden-object games](../research/hidden-object-games.md) (RB-02). The newcomer pace rests on one game maker's guess. RB-02's own totals count 76 finds and leave out arrivals, so use the totals here. The level progression [compares 4, 5, 6 and 10 levels](gameplay/level-progression.md#case-length). Five is the strongest alternative.

## Story requirements from gameplay

The Story Orchestrator owns the world, characters, creature rules and case plots. No canon is set here. The design asks each case to supply:

- one new fact in every level, carried by its trace;
- a question for each trace that gives a fact, or a reason to look, that the level had not given before, but never states everything the trace shows;
- an explanation for each trace that adds a new fact, with the evidence for it visible in the trace, in the scene and without zoom, never first in the close view;
- a question at the end of each level that the next location can answer;
- an ending that uses at least three earlier traces;
- a protagonist with a natural reason to search each place closely;
- a record of which traces support a human cause, a supernatural cause or both.

## Interface needs

The UI/UX Designer owns the design, and the reviewed [interface direction](../ui/interface-direction.md) proposes the screens and controls. The first version needs a case selection screen, scene view with zoom, object list, hint control, case file, cutscene controls and settings.

The list and controls must never cover a required object. **For the rough prototype only,** Joff asked for the list and dialogue to lie over a larger picture, with the characters shown ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). He later said that the dialogue scene is OK, that the player should have no face, and that the team should check how other games handle the list. Whether the finished game uses any of this is **OPEN** ([Q-016](../management/open-questions.md#for-joff-after-stage-4-research)). The interface direction still plans a separate column. If the list does lie over the picture, it must also leave every object's tap area and hint outline clear. Dialogue may cover objects, because the search waits until it closes.

The case file is a readable record of traces and story summaries. It is not a deduction system.

## Accessibility

These are the proposed minimums for the first playable slice. The reviewed [accessibility requirements](../ui/accessibility.md) give the numbers and a check for each one. That page proposes 19 of its 30 requirements for the slice, one of them only if Joff agrees to the collect setting. It leaves separate volumes and softer sudden sounds for launch, but we keep both here.

- Text size can be changed, and all text meets the size and contrast limits in AX-08 and AX-09.
- All text can be read aloud in each launch language, on every platform. The game does the reading itself, because we found no Filipino voice in the desktop screen readers we checked. We recommend releasing no Filipino version on any platform until the game can read its Filipino text aloud. An English-only version would not wait.
- Subtitles are on by default, name the speaker, and use at most 40 characters a line and two lines at a time (AX-13).
- Color is never the only clue, and no required information is given by sound alone.
- Single taps or clicks can do everything, including zooming and moving the view.
- Controls and objects meet the tap sizes and gaps in AX-18, including its setting for 14 mm tap areas.
- On a computer, the game works with a keyboard alone, and no key ever has to be held. By launch, players can change every game key except those a browser keeps for itself. The game also works with the system's own switch, voice and pointer tools, on a computer and later on a phone. The pointer never jumps between hidden objects (AX-21).
- Flashing, flicker and bold stripes stay within the limits in AX-26, whatever the settings. A setting to turn unsafe flashing off would come too late for someone's first seizure.
- One setting replaces shake, parallax, animated zoom and sudden movement with fades or cuts, and follows the device's own reduced-motion setting (AX-27). In the slice, it also stops all scene movement, such as rain, mist, swaying plants, smoke or a moving curtain.
- Sudden loud sounds can be turned off.
- Music, effects, ambience, voice and reading aloud have separate volume controls.
- Hint speed can be set to No wait.
- Searching in the slice needs a window of at least 1024 × 576 after screen scaling and browser zoom. That shuts out some players who enlarge their screen or page, so we would test a smaller layout before setting the limit for launch.
- The first launch offers every choice in AX-30, including hint speed. It offers the collect setting only if Joff agrees.

Hidden-object games depend on sight. Zoom, strong hints and reading aloud should let many players with low vision finish a case, but some people with very little sight may still be unable to search. **A blind player cannot play the search**, and we should say so before anyone buys the game. The accessibility page proposes [what we can offer instead](../ui/accessibility.md#what-we-can-offer-blind-players).

**Screen readers in a browser are an open risk.** The engine is **OPEN**, and we propose testing Godot beside a browser-made game first. Godot lists no support for screen readers in a browser, so it would need a layer added to the web page. A browser-made game should not need that layer, but nobody has tried ours with a screen reader. If the option we test fails there, the Technical Architect compares the options that have not failed before Joff chooses.

## Audio needs

The Audio and Sound Designer owns the direction. The design needs ambience for each environment, music, a voice that reads all text aloud, and distinct sounds for a correct find, a wrong tap, a hint, a trace, an opened container and a finished level.

The [audio research](../audio/audio-research.md) recommends the following, all **PROPOSED**. Its move to music during the search is new:

- Test quiet, uneasy music during the search first. Short variations on the cutscene music come and go over the sounds of the place, with long gaps. None plays during hints or the trace's explanation. The first level would need two or three. Nobody has estimated a whole case.
- The strongest alternative is the sounds of the place alone, with music only in the cutscenes. Choose it if it is just as frightening, or if the music hides words, distracts or tires players.
- Characters are not acted. A recorded reader speaks all game text, including Filipino.

**The audio direction is OPEN** until Joff chooses one ([Q-017](../management/open-questions.md#for-joff-after-stage-4-research)). The rough prototype has eerie music because Joff asked for it there ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). The team has measured that sound, but no listening test has taken place. Nothing has been recorded for the finished game. Rights for each sound, Filipino reading on each platform and what makes the music recognizably BAKAS are also **OPEN**.

**In a browser, sound starts only after the player presses a button.** A player who cannot see and has no screen reader gets no spoken help before that.

## States the design must handle

| Situation | Proposed behavior |
|---|---|
| The player leaves in the middle of a level | The game saves every find and opened container, the chosen entry, any name the player has revealed, whether they dismissed the offer of help, the recharge and pause time left, and any hint in use. The level resumes in the scene, at the starting zoom and with any container view closed. If found objects leave the picture, they stay gone. **PROPOSED** exception: if an update changes a level's items or trace, an unfinished search in that level [starts again](gameplay/hidden-object-rules.md#11-leaving-and-replaying) |
| The player closes the game or the browser tab | Everything the player has seen confirmed is kept. The only exception is storage that is blocked, full or unavailable, and only if the game has said so. Safari can delete a site's saves after seven days of browser use in which the player does not use that site, so the web version warns players. If Joff agrees, it also offers a save file to download |
| A save is slow | The game shows a result only after its save has finished. After one second, a small "Saving…" sign appears. The player can still zoom, move the view, use the list and pause |
| A save fails, or gives no answer within five seconds | The game carries on as it does when storage is unavailable. A fault in the game itself never counts as unavailable storage. The result shows with a steady "Not saved" sign, which stays until the latest progress is saved. Neither sign excuses losing progress. Only storage that is blocked, full or unavailable does, and only if the game has said so |
| The player taps an object already found | Nothing happens, and it does not count as a mistake. Once the object has left the picture, a tap there counts as a tap on empty picture |
| The picture changes for a moment to set the mood, such as a curtain that stirs | **PROPOSED:** a [scripted event](gameplay/hidden-object-rules.md#12-scripted-events) happens at most once in a level and lasts up to 3 seconds. Most levels need none. No tap or hint counts while it plays, and the clocks stop. It gives no clue. One unlisted background thing may stay changed |
| A tap could belong to two objects | Only things still unfound or unopened count. The one whose visible shape contains the tap reacts. If there is none, and the tap is inside more than one tap area, the one with the nearest square center reacts. A scene passes only if, at the normal tap size, the tap areas of things still unfound or unopened do not overlap. On desktop and web, they also need a gap of at least 35 units. The rules page gives the [full order](gameplay/hidden-object-rules.md#2-a-tap-has-one-result) |
| A hint is used while the scene is zoomed in | The view centers on the hint circle and zooms out only as far as needed to show the part inside the picture. One press of a separate return control goes back to the place and zoom the player last chose. The second step uses the zoom the player last chose, centers on the object, and zooms out only if its outline does not fit. If the whole circle, or the whole outline at the zoom the player last chose, is already in view, nothing moves |
| The hinted object is in a closed container | Step two marks the container, then the object once it is open. With a container view, the mark is on the container in the scene and on the object in the view |
| The recharge ends while a hint is still in use | The hint button finishes the current hint first |
| The player taps the trace before finishing the list | It gets the same small ring and quiet sound as any unlisted thing. Nothing is said, marked or saved, and it never counts as a mistake. The question comes when the list is complete, and is the same for every player |
| A level is replayed | It plays no cutscene and has its own save. Case progress and recorded traces do not change |

## Questions for playtests

1. Is asking for a trace after the list exciting, or does it feel like a delay? Do players who tapped the trace early think it was ruled out?
2. Do 10 objects hold attention for a whole level, and do newcomers tire?
3. Is returning to a changed place satisfying, or does it feel reused?
4. Do name descriptions help players without making the search too easy?
5. Do players remember the case after a break of several days?
6. Do players search the highlighted area before using step two? Compare no pause with 5 seconds. If most players still go straight to step two, remove step one and show the object at once.
7. Does a 30-second or 45-second recharge feel fair to people who rely on hints? Record how long they sit idle, especially with one listed object left.
8. Can players with low vision or slower movement finish a level comfortably with the hint speed setting? Also record how many players who do not need No wait turn it on.
9. If found objects leave, does the emptied place still feel real? Do players reason about the trace, or pick it because little else is left?
10. Does quiet music during the search keep players uneasy without hiding words, distracting or tiring them?

The rules page has a written [paper test plan](gameplay/hidden-object-rules.md#paper-test-plan) that could give early answers to questions 1 and 6. It would also give a first pace for each group. It needs four experienced players and four newcomers who have not seen the scenes, so it needs Joff's permission. Questions 7 to 10 need play in software, which also needs his permission ([Q-004](../management/open-questions.md)). The [testing plan](../playtesting/qa-and-playtest-plan.md#what-each-question-gets) gives questions 1 to 9 a test round. Question 10 has no round yet, but the audio research [describes a comparison](../audio/audio-research.md#two-directions-for-the-same-pictures). No test is scheduled.
