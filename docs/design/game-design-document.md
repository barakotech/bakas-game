# BAKAS Game Design Document

**Owner:** Game Planning Lead. **Version:** 0.2, 27 Dec 2026. Status labels are defined in the [project vision](../planning/vision.md#how-to-read-status).

This is the first design for how BAKAS plays. The hidden-object core, level progression, cutscenes between levels and episodic cases are **CONFIRMED**. **Every specific rule and number below is PROPOSED** unless a line says otherwise.

The numbers are starting points for discussion. No outside research, prototype or playtest supports them yet. The Gameplay Designer will develop these rules in Stage 4, and the Game Design Expert will review them independently.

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

A level should take about 6 to 9 minutes on a first play.

1. **Arrive.** One or two lines say where we are and why we are looking.
2. **Search.** The player finds 10 to 14 listed objects in any order.
3. **Find the trace.** One sentence asks for the story-critical discovery.
4. **Understand.** A close view shows the trace and what it means.
5. **Continue.** The trace joins the case file, and the next cutscene begins.

### The trace

The trace is the proposed signature of BAKAS. It is one piece of evidence, such as a slipper facing the wrong way, that changes what the player knows.

- The trace is **visible from the start**, so observant players can notice it early.
- The game asks for it after the list is complete, in a plain sentence such as "Something here shows he did not leave alone."
- If the player taps it early, the game acknowledges it, saves it, and skips the request later.
- Hints work on the trace just as they do on listed objects.
- Finding it takes observation only. The player never has to choose a suspect or submit a theory.

The alternative is to put evidence on the ordinary list. That is simpler, but the most important find would then feel like any other. A paper test should compare both.

## Object types

| Type | How it works | Use |
|---|---|---|
| Listed object | Named in the list and visible in the scene | Most objects in every level |
| Silhouette | Shown as a shape instead of a name | An occasional variation |
| Contained object | Inside something that visibly opens, such as a drawer | At most 2 in a level |
| Trace | Asked for after the list | Exactly 1 in a level |

Contextual puzzles are optional. Use at most one or two in a case, only when the story calls for them, and always let the player skip them.

### Rules for every object

- It belongs in that place, region and period, and the scene brief says why.
- Its name matches one object only. If two slippers are visible, either both count or the name separates them.
- It is recognizable at the default zoom on the smallest supported screen, or the scene clearly invites a closer look.
- Its tap area follows its visible shape, with extra room for small objects.
- Difficulty comes from position, overlap and context. It never comes from blur, extreme darkness, near-invisible color or trick names.

### Names and language

Object names affect fairness. A player cannot search for a *bilao* without knowing it is a flat woven tray.

The proposal is to keep the Filipino name when it is the natural one. The player can tap any list entry to see a short description and silhouette, with no penalty. The launch languages are **OPEN**, and the [pre-production plan](../planning/pre-production-plan.md#decisions-for-joff) asks for that choice early.

## Mistakes, hints and scoring

| Rule | Starting proposal | Alternatives to compare |
|---|---|---|
| Time limit | None | Optional timed replay after launch |
| Wrong tap | Small, quiet feedback and no penalty | Short pause after many rapid taps; score loss |
| Hint supply | Unlimited. One is ready when the level starts, then each new hint needs a recharge of about 45 seconds | Fixed number per level; hints earned by finding objects |
| Hint effect | Two steps for one recharge: the first highlights an area, and the second shows the object | A separate recharge for the second step; show the object at once |
| Stuck player | The game offers a hint after a long time with no find | Wait for the player to ask |
| Score | None in the MVP | Optional stars or a completion record |
| Replay | Completed levels can be replayed | Replays with a different object list |

Unlimited hints mean nobody gets stuck, so a level can require every listed object. The recharge still gives players a reason to look first. The main risk is random tapping to clear a level. If playtests show it, a short pause after rapid wrong taps is the first fix to try, with an accessibility setting to turn it off.

### How the two hint steps share a recharge

This rule is **PROPOSED**. The recharge starts when the area is highlighted. The second step is available right away and never needs its own recharge, even if the player waits before using it. If the player finds the object from the highlight alone, the hint is finished and the recharge keeps running.

The reason is waiting time. This table shows the total wait for a player who finds everything with hints and uses both steps each time:

| Finds in the level, with the trace | One recharge for both steps (proposed) | A recharge for each step |
|---|---|---|
| 11 (levels 1 and 6) | 10 × 45 seconds = 7.5 minutes | 21 × 45 seconds = 15.75 minutes |
| 13 (levels 2, 3 and 5) | 12 × 45 seconds = 9 minutes | 25 × 45 seconds = 18.75 minutes |
| 15 (level 4) | 14 × 45 seconds = 10.5 minutes | 29 × 45 seconds = 21.75 minutes |

A level should take 6 to 9 minutes. With a separate recharge, waiting alone would take about 16 to 22 minutes for the players who need the most help. The proposed rule is closer, but **relying only on hints can still exceed the target**, so 45 seconds may be too long.

The strongest argument against sharing one recharge is that players may use both steps at once and ignore the highlight. If tests show that, try a short pause before the second step, not a second full recharge.

## Difficulty across a case

A case would have **6 levels in 4 environments**. Two environments return later in a changed state, with new objects and a new trace. Returning lets the player notice what changed, and it reduces the number of environments to draw.

| Level | Environment | Listed objects | What is new | Story job |
|---|---|---|---|---|
| 1 | A | 10 | Basic search, hint and trace | Show ordinary life and the first wrong detail |
| 2 | B | 12 | Denser scene | Establish the person or place at risk |
| 3 | C | 12 | Silhouettes | Give a believable first explanation |
| 4 | A, changed | 14 | Contained objects | Break that explanation |
| 5 | D | 12 | Mixed types | Bring human and supernatural causes together |
| 6 | B, changed | 10 | Nothing new | Deliver the final discovery |

This makes 70 listed objects and 6 traces, or **76 authored finds in a case**. Level 6 is easier on purpose so that a hard search does not stall the ending.

## Cutscenes

Cutscenes between levels are **CONFIRMED**. The preferred mix of cinematic illustrations, motion comics and illustrated dialogue comes from the master prompt, which still calls it a proposal.

| Format | Best for | Main cost or risk |
|---|---|---|
| Illustrated dialogue | Conversations and interviews | Can feel static, but reuses portraits and backgrounds |
| Cinematic stills | Openings, reveals and endings | Every still is a new image that must match the others |
| Motion comics and parallax | Movement, suspense and arrival | Needs layered art and careful timing |
| Full animation | A rare key moment | Likely the most expensive to produce and keep consistent |

A 6-level case needs 7 cutscenes: an opening, five between levels, and a resolution. At 60 to 90 seconds each, that is 7 to 10.5 minutes.

**Cutscenes could need more artwork than the levels.** If every shot were a new still held for 8 to 10 seconds, one case would need about 42 to 79 images, compared with 4 base environments. The proposal is to use dialogue scenes for conversations, reuse approved environment art, and cap new illustrations at about 4 for each cutscene, or 28 for a case.

Every cutscene can be paused and skipped, and it has subtitles. A skipped cutscene leaves a short summary in the case file, so the next level still makes sense.

## Case length

| Part | Calculation | Time |
|---|---|---|
| Levels | 6 × 6 to 9 minutes | 36 to 54 minutes |
| Cutscenes | 7 × 60 to 90 seconds | 7 to 10.5 minutes |
| **Whole case** | | **About 45 to 65 minutes** |

## Story requirements from gameplay

The Story Orchestrator owns the world, characters, creature rules and case plots. No canon is set here. The design asks each case to supply:

- one new fact in every level, carried by its trace;
- a question at the end of each level that the next location can answer;
- an ending that uses at least three earlier traces;
- a protagonist with a natural reason to search each place closely;
- a record of which traces support a human cause, a supernatural cause or both.

## Interface needs

The UI/UX Designer owns the design. The first version needs a case selection screen, scene view with zoom, object list, hint control, case file, cutscene controls and settings.

The list and controls must never cover a required object. The case file is a readable record of traces and story summaries. It is not a deduction system.

## Accessibility

These are the proposed minimums for the first playable slice:

- Text size can be changed, and text has strong contrast.
- Subtitles are on by default and name the speaker.
- Color is never the only clue, and no required information is given by sound alone.
- Zoom works with one finger or one mouse button.
- Flashing, screen shake and sudden loud sounds can be turned off.
- Music, effects and voice have separate volume controls.

Hidden-object games depend on sight. Research should find out what can be done for players with low vision, and we should state honestly what the game cannot support.

## Audio needs

The Audio and Sound Designer owns the direction. The design needs ambience for each environment, distinct sounds for a correct find, a wrong tap and a trace, and music that leaves room to concentrate. Voice acting is **OPEN**.

## States the design must handle

| Situation | Proposed behavior |
|---|---|
| The player leaves in the middle of a level | Every find is saved, and the level resumes where it stopped |
| The player taps an object already found | Nothing happens, and it does not count as a mistake |
| Two overlapping objects are tapped | The front object is chosen unless only the rear one is still needed |
| A hint is used while the scene is zoomed in | The view moves out if the object is off screen |
| The remaining object is in a closed container | The hint points to the container first |
| The player finds the trace before finishing the list | The trace is saved, and the level ends when the list is complete |
| A level is replayed | Case progress and recorded traces do not change |

## Questions for playtests

1. Is asking for a trace after the list exciting, or does it feel like a delay?
2. Do 10 to 14 objects hold attention for a whole level?
3. Is returning to a changed place satisfying, or does it feel reused?
4. Do name descriptions help players without making the search too easy?
5. Do players remember the case after a break of several days?
6. Do players search the highlighted area before using the second hint step, and does a 45-second recharge feel fair to those who rely on hints? Compare it with 30 seconds. This needs timed play, so a paper test alone cannot answer it.
