# How should BAKAS be built? (RB-08)

**Owner:** Technical Architect · Topics 14 (technical part) and 19 · Pre-production, 27 Dec 2026 · **PROPOSED.** An earlier version for phones first passed independent engineering review, and its container view text passed a design review. **The changes for desktop first passed independent engineering review with minor fixes, now applied.** They cover clicks, saving in a browser, loading, speech, the checker and picture sizes. The reviewer also wrote the new text on saving. A second reviewer then checked it in a last joint check of the six desktop pages, and made small edits. An independent reviewer then asked for changes to the text on saving and the keyboard grid, which are included. **The text on found objects leaving the picture was added on 28 Dec 2026. It passed independent review with minor fixes, which are included.** **The trace question and what a save keeps about the trace were changed on 29 Dec 2026 to match version 0.31 of the rules. They passed the Game Design Expert's joint review with no fixes.** Joff has not approved an engine or this structure.

**PROPOSED: keep each case as a package of data, text and art that no engine owns, and build one player that can play any package.** A new case is then new files, not new code. A program can check every scene before anyone opens the game, and the content survives if the engine changes.

The [engine comparison](engine-comparison.md) recommends Godot 4.8, on a condition. This page works with any of the three engines there, and one package serves desktop, web and later mobile ([D-037](../management/decision-register.md#d-037-put-desktop-first-then-web-then-mobile)). Joff approves the architecture (Q-018). Nothing here is built, and the folders named below do not exist.

## Three ways to hold the content

| | A. Engine-neutral packages (recommended) | B. Content made inside the engine | C. A script for each level |
|---|---|---|---|
| How a level is made | Data and text files, plus art, checked by a separate program | Arranged in the engine's editor and saved in its own format | Code written for each level |
| Strength | Checks run without the engine; changes are easy to review; survives an engine change | Fastest to see; uses the editor's own tools | Any level can do anything |
| Weakness | We must build the checker, the shot player and a preview, in any engine | Tied to one engine; its checks need that engine | Every level can break in its own way |
| New case without new code | Yes | Mostly | No, which fails [section 20](../management/master-prompt.md) |

**We recommend A, with one part of B:** motion that data describes poorly, such as rain or mist, may be an effect made in the engine. The package refers to it by name and gives a still version.

**What would change this:** if the test shot (T4) takes much longer to describe in data than to arrange in the editor, make cutscenes in the engine's editor and keep the levels as data. That weakens Flutter, so compare Godot and Unity again.

## The parts

| Part | What it does | What it must not do |
|---|---|---|
| **Case package** | Holds levels, cutscenes, text, sound and art | Contain code |
| **Rules** | Decides taps, hints, clocks, states and completion | Draw anything, or know which engine or case it runs in |
| **Scene view** | Draws the picture, zooms, and turns a mouse, keyboard pointer or finger position into a place in the picture | Decide whether a click was correct |
| **Cutscene player** | Plays a list of shots and lines | Change progress, except to report that it ended |
| **Interface** | Shows the list, settings and case file, and speaks. In a browser, it can also repeat its text and buttons as ordinary page elements for screen readers | Repeat a rule |
| **Save** | Stores and restores progress | Know what a level means |
| **Checker** | Tests packages on a computer, before the game opens them | Ship with the game |

Keeping the rules separate lets the QA plan's automated tests run in seconds with a simulated clock. Write the expected results, such as "this tap finds this object", as data too, so they would still apply after an engine change.

## The picture and the pointer

A "tap" on this page also means a mouse click or a press with the keyboard pointer.

**One coordinate system.** Every shape is stored in scene units: 3,840 wide and 2,160 high, whatever size the art is exported at. A container view is a separate picture with its own 3,840 × 2,160 units. A larger or smaller export then needs no change to the data.

```text
fit    = the smaller of (view width ÷ 3840) and (view height ÷ 2160),
         but never less than (the scene's stored minimum width ÷ 3840); below that, the view pans
screen = view center + (scene point − camera center) × fit × zoom
scene  = camera center + (screen point − view center) ÷ (fit × zoom)
```

**One function does this** for drawing, taps, hints and the test overlay. Two versions would drift apart, and taps would miss.

**Shapes are stored; tap squares are calculated.** The visible shape grows with zoom. The square does not, so it is worked out on screen from the shape's center:

```text
desktop and web:  side = 154 scene units × fit
mobile, later:    side = the larger of the chosen tap size (9 mm, or 14 mm if offered)
                         in pixels and the platform's minimum control size
```

The desktop rule is **PROPOSED to UI/UX and Gameplay**. It needs no millimeters, which a game cannot measure reliably on a desktop screen. On the 14-inch example laptop, 154 units are 44 pixels, about 9.9 mm. [Clicks](engine-comparison.md#clicks-use-a-share-of-the-picture-not-millimeters) gives the sums and the limits. If a larger setting is offered, the same method gives 238 units for 14 mm.

The shape and the square together are the **selection area**. Under AX-18, the 14 mm setting applies in full only at full zoom, because at 1× the areas may not fit. Below full zoom, areas grow only as far as the gap allows: 35 units on desktop, or 2 mm on a phone. The exact steps are not designed yet, and the checker must test them once they are.

The order of tests follows [Rules 2](../design/gameplay/hidden-object-rules.md#2-a-tap-has-one-result): guard, interface, visible shape, square with the nearest center, spent item, then wrong tap. The engine page explains [real millimeters on phones](engine-comparison.md#phones-report-real-millimeters-unreliably).

**Drawing:** use one uncompressed picture with smaller copies for the zoomed-out view, which stops fine detail from shimmering. Add tiles only if art is wider than 4,096 pixels. Add GPU compression only if a test shows a need, and only after the Art Director compares the results. **One picture is enough only if found objects stay in it.** That choice is `OPEN`, and [removing them](#if-found-objects-leave-the-picture) needs more pictures.

## A level as data

A shortened example. **TEST ONLY, NOT CANON.** The names come from the interface draft's test copy. A real level on desktop would list 10 objects (`PROPOSED`, [Q-012](../management/open-questions.md)).

```json
{
  "format": 1,
  "level": "test-level-01",
  "scene": { "art": "test-scene-01", "units": [3840, 2160] },
  "list": ["mirror", "envelope"],
  "items": [
    {
      "id": "mirror", "type": "named", "depth": "near", "hiding": [],
      "shape": [[620, 1250], [980, 1250], [980, 1550], [620, 1550]],
      "center": [800, 1400],
      "hint": { "center": [1130, 1400], "radius": 730 }
    },
    {
      "id": "drawer", "type": "container", "depth": "middle", "contains": "envelope",
      "shape": [[2290, 1320], [2910, 1320], [2910, 1680], [2290, 1680]],
      "center": [2600, 1500], "opens": "in-place", "openArt": "test-drawer-open",
      "hint": { "center": [2600, 1170], "radius": 730 }
    },
    {
      "id": "envelope", "type": "contained", "depth": "middle", "hiding": [],
      "shape": [[2430, 1380], [2770, 1380], [2770, 1620], [2430, 1620]],
      "center": [2600, 1500]
    },
    {
      "id": "trace-01", "type": "trace", "depth": "far", "hiding": ["context"],
      "shape": [[1750, 570], [2050, 570], [2050, 830], [1750, 830]],
      "center": [1900, 700], "closeView": "test-trace-close",
      "hint": { "center": [2230, 700], "radius": 730 }
    }
  ],
  "props": [
    { "id": "jar", "shape": [[300, 500], [600, 500], [600, 800], [300, 800]] }
  ],
  "next": "test-cutscene-02"
}
```

**This example assumes that found objects stay in the picture.** [If they leave](#if-found-objects-leave-the-picture), `scene.art` becomes the picture without them, and each one gets its own layer.

**A container opens in one of two ways**, as [Rules 5](../design/gameplay/hidden-object-rules.md#5-containers) explains. `opens` is `in-place`, as above, or `view` for a container view. If the drawer above had a view, these two items would replace its own and the envelope's:

```json
[
  {
    "id": "drawer", "type": "container", "depth": "middle", "contains": "envelope",
    "shape": [[2290, 1320], [2910, 1320], [2910, 1680], [2290, 1680]],
    "center": [2600, 1500],
    "opens": "view", "openArt": "test-drawer-open",
    "openShape": [[2240, 1300], [2960, 1300], [2960, 1700], [2240, 1700]],
    "openCenter": [2600, 1500],
    "view": { "art": "test-drawer-view", "units": [3840, 2160] },
    "hint": { "center": [2600, 1170], "radius": 730 }
  },
  {
    "id": "envelope", "type": "contained", "depth": "middle", "hiding": [],
    "shape": [[1500, 880], [2340, 880], [2340, 1400], [1500, 1400]],
    "center": [1920, 1140]
  }
]
```

- **The scene still needs `openArt`,** its own picture of the open container. `openShape` and `openCenter` are needed because a container with a view still reacts while it is open.
- **The object's shape and center are places in the view's picture,** not in the scene.

Text lives apart, one file for each language, with the same keys:

| Key | Filipino | English |
|---|---|---|
| `mirror.name` | Basag na side mirror | Broken side mirror |
| `envelope.name` | Punit na sobre ng liham | Torn letter envelope |
| `trace-01.question` | Ano ang patunay na hindi siya umalis mag-isa? | What shows he did not leave alone? |

- **Each object also needs** a description, a picture for it, accepted names and its identifying cue. The picture is either a clear drawing or a silhouette, as Joff chooses (AX-04, Q-029). An object listed as a silhouette needs its silhouette either way. The accepted names and the cue are for reviewers and stay out of the game.
- **Every trace question must give a new fact or a new reason to look,** as the [scene requirements](../design/gameplay/hidden-object-rules.md#requirements-for-every-scene) say. It may not state everything the trace shows, because the explanation must add another fact. The question above is `PROPOSED`, and its Filipino still needs a native speaker's check.
- **Lines that are the same in every level stay out of the case's files.** They belong to the program that plays the cases, in its own text files, one for each language. Two examples are the line for an early click on the trace and the reminder that later comes with the question. The [interface page](../ui/interface-direction.md) owns their wording. The checker also fails if one is missing in a launch language.
- **A recorded line** uses the same key as its text, so a missing recording is easy to find.
- **A trace with several marks** has a list of shapes and centers. **A second object that also counts** gets its own item, which names the entry it completes.
- **Unlisted props** have an ID and shape, so the checker can count them and keep them outside selection areas. They never react. A prop that partly covers a find does not count toward the total and is not listed here.
- **A contained object has no hint circle of its own.** If its container opens in place, the container's circle must hold both. With a container view, the circle must hold the container in its closed and its open shape. Inside the view, the first hint step marks the whole picture instead.
- **IDs never change or get reused** after release, because saves refer to them. An object or trace with a new meaning gets a new ID. IDs are compared alphabetically where the rules ask for the lower one.

**The case's data file** lists its levels and cutscenes in order, and what each one unlocks. It needs no branching, because no approved design asks for it.

### If found objects leave the picture

**This section applies only if Joff chooses that for the finished game, which is `OPEN` ([Q-012](../management/open-questions.md)).** He asked for it in the rough prototype ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). If found objects stay, skip this section. Everything below is `PROPOSED`.

**Each scene then needs one finished background without its listed objects, and a layer for each object.** That is up to 10 layers a level, and up to 60 in a generic case of six levels. If a second object also counts for the same entry, it needs its own layer too, because the player may find either one. Only the one they find leaves. The trace stays, so it needs no layer.

```json
{
  "scene": { "art": "test-scene-01-empty", "units": [3840, 2160] },
  "items": [
    {
      "id": "mirror",
      "layer": { "art": "test-mirror-layer", "box": [[580, 1210], [1020, 1590]] }
    }
  ]
}
```

- **This shows only what changes.** Shapes, centers and hint circles stay as they are.
- **The layer is a small picture with transparency,** cut to `box`, which is in scene units. It holds the part of the object that the player can see, and the shadow and reflection that must leave with it. A full-size layer for each object would waste [far more memory](engine-comparison.md#object-layers-add-little-if-they-are-cut-to-size).
- **The background must be finished behind every object,** including the surface, its light and anything the object hid. Nothing may rest on a listed object, or it would float afterwards.
- **If a container opens in place, its object lies over the picture of the open container.** That picture must be finished without the object.
- **In a container view, the object need not leave,** because the view closes one second after the find. That picture needs no version without it. [Rules 3](../design/gameplay/hidden-object-rules.md#3-finding-an-object) says the same. The scene's own picture of that open container never shows the object.
- **Layers load with their scene** and are drawn in the order the file lists them.
- **Saving does not change.** The save already lists found objects, so a resumed level leaves their layers out.

**The strongest alternative keeps the complete picture, and stores a small patch of finished background for each object.** It needs the same finished background and about the same space, and the approved picture is shown unchanged at the start. The rough prototype works this way in one room, with patches cut so that they touch no other object. We prefer layers for scenes where shadows and objects meet, because a patch of empty background would erase part of any unfound object it overlaps. A patch that still showed that object would bring it back after it was found. Choose patches if every scene can keep them apart.

## Cutscenes

The format is `OPEN` (Q-015), so the player should support the proposed mix and nothing more.

| Option | Strength | Weakness |
|---|---|---|
| **A list of shots and lines (recommended)** | Covers stills, layered motion and dialogue. Subtitles, skipping and reduced motion work the same everywhere | Complex movement is awkward to describe |
| Scenes made in the engine's animation editor | Best for rich movement | Tied to the engine, and each scene must handle pausing, skipping and reduced motion |
| Finished video files | Looks the same on every device, and suits full animation | Lines cannot wait for the player, and a change means a new export |

Each shot names its picture layers, their start and end positions, a still version, and its lines with speaker, text and sound. **A line waits for the player** (AX-22). Every cutscene must have a summary for skipping and a text version (AX-23). The checker rejects one without them.

## Saving

| Option | Strength | Weakness |
|---|---|---|
| **A full snapshot after every action that saves (recommended)** | Simple to load and to test. It is only a few kilobytes | Rewrites the whole file each time |
| A log of every action | Shows how a player got there | Must be replayed to load, and old logs can break when rules change |

1. **Save first, then show.** Finish the save before the game marks, sounds or announces a find, a noticed trace, an opened container, a hint press, a chosen entry, a revealed name, a dismissed offer of help or a change of state. Once the player has seen or heard the result, the action is finished and must not be lost (QT-22). All of this is `PROPOSED`:
   - **While storage works, wait for the save,** up to five seconds. After one second, show a small "Saving…" sign, which confirms nothing about the tap. The five seconds is the Project Manager's judgment.
   - **If the save fails, or gives no answer after five seconds,** carry on as when storage is unavailable. A fault in the game itself never counts as unavailable storage. Show the result with a steady "Not saved" sign, which stays until the latest state is saved. Say it aloud too if reading aloud is on. While the sign shows, later results appear without waiting. After a failed save, try again within 10 seconds (a first value) and at each later save. Once the sign clears, results wait for their saves again. In a browser, also offer the save file, if Joff agrees to it. Only storage that is blocked, full or unavailable excuses a loss, and only if the game has said so.
   - **A save that finishes late must not undo or repeat anything.** It never replaces a newer save, and its result is not shown again. To make sure of this, run one save at a time. If more actions follow, only the latest state waits its turn. If a save never answers, later ones cannot run, so the sign stays until the game restarts. If a late save does finish, the sign clears only if that save holds the latest state. Count the five seconds from the player's action, even if its save had to wait its turn.
   - **During the wait,** the player can zoom, move the view, page through the list, point with the keyboard grid, pause, stop speech, turn reading aloud on or off, and change the volume. If the player pauses, the result appears when they return, but the five seconds keep running and the "Not saved" sign does not wait. Remember only the first click on another live item, and count it when the first result appears, if that item is still live. Drop it if that result ends the search, or opens or closes a container view. Save the remembered action before its own result shows. Other presses do nothing, including Hint and opening a description. Nothing pressed during the wait is a wrong tap. The level clock stops.
   - **If the player leaves with unsaved progress,** including while a save is still running, try once more, for up to five seconds in all, then ask them to confirm if the latest state is still not saved. If a save is still running, wait for it within that time, because a second one cannot start. Going to Home keeps the progress and the sign while the game stays open. Ask at no other time. When they close a browser tab, the game cannot wait for a save first. It can only ask the browser to show [its own general warning][w-leave], which does not always appear.
2. Write the new save to a temporary file, then rename it into place as one of two copies. It replaces a missing or damaged copy first, otherwise the older one. Each copy has a counter and a checksum.
3. On loading, if both copies pass their checksums, use the newer. If one is damaged, show the progress in the other and offer Resume, because the damaged one may have been newer. Never roll back silently. A missing copy is not damage. With one copy, use it. With none, start a new game. If neither passes, show the choices in the [interface draft](../ui/interface-direction.md#pause-read-and-recover).
4. Keep settings, each case and an unfinished replay in separate files, so one damaged file cannot harm the others. To remove a replay, do not delete its files. Write its next save as "no replay", or as the new replay if the player chose Start again or started another. Otherwise, a sudden close between two deletions could bring the old one back. If there is no replay file, there is no replay. If there is no settings file, use the default settings. Ignore a replay whose level is not complete in the case's save.
5. Store waits as time remaining and count them with a clock that ignores the device's date. Changing the date then never shortens a hint (QT-24). After a sudden close, the waits resume from the last save, so one may be longer than the player last saw, but never shorter, unless storage failed and the game said so, or an update restarts the level.

Each save starts with a format number. Together, the case and replay saves hold everything in [Rules 11](../design/gameplay/hidden-object-rules.md#11-leaving-and-replaying). **The case's save** holds its current level, including the ID, type, container and completed entry of each item and whether the [restart message](#when-an-update-changes-a-level) is still waiting. It also holds one trace ID for each completed level. **The replay's save** holds the same details for its own level only, and never the trace IDs of completed levels. The game must be able to read every save format it has ever released.

**Opened is saved apart from found.** The save lists opened containers and found objects separately. It does not store how a container opens, or whether it is finished. The game works that out from the package: a container that opens in place is finished once it is opened, and one with a view only when its object is found. The save also never says that a view is open, so a resumed level starts in the scene.

**Noticing the trace is saved apart from answering its question** (`PROPOSED`, [Rules 6](../design/gameplay/hidden-object-rules.md#6-the-trace)). The save holds one yes or no value: whether the player noticed the trace during the search. Never put the trace in the list of found objects. Otherwise a level resumed in Ask could treat the question as already answered, and the player could be stuck.

- **During Search,** yes means that another click on the trace does nothing. A resumed level shows the trace's early mark, without its line or sound.
- **The last listed find always saves Ask as the next state,** with a hint ready. It never saves Understand, even if the trace was noticed.
- **During Ask,** the trace can be clicked again, whatever the value is. If it is yes, two things change:
  - The question comes with the reminder "You noticed something earlier. Hint shows where." It stays until the player answers, and returns when a level resumes in Ask.
  - If no hint is in use, a press of Hint [outlines the trace at once](../design/gameplay/hidden-object-rules.md#8-hints), without the circle or the 5-second pause. The recharge starts as usual. The player must still choose the trace to answer.
- **The reminder and the shorter hint need nothing else in the save.** The game works both out from the state, this value and the hint's saved target and step. After that press, the save says that the trace is outlined, so a resumed level shows the outline and not the circle.
- **Answering needs no value of its own.** One save moves the level from Ask to Understand, marks it complete and sets its trace ID. Noticing the trace does none of these.
- **A restart after an update, or a new replay,** sets the value back to no.

This fits option A in the rules, which they recommend. Options B and C have no Ask state, so there the trace is saved like any other find.

**This covers the game being closed. Losing power is harder**, because Godot does not force data to the disk. The second copy helps, but several recent actions could still be lost. If that matters, add a small native call that forces the save to disk. T5 does not test power loss. QT-29 does, and it reports counts, not a pass. Cloud saves are left out until someone asks for them.

### Saving in a browser

**A browser can delete saved progress, and the player may get no warning.** Both of our copies live in the same storage, so they go together. A game that finds nothing cannot tell a deleted save from a first visit.

| Browser | What its maker or Mozilla's guide says |
|---|---|
| Safari | [Deletes a site's saved data after seven days of Safari use without the player touching that site][wk-7]. Days without using Safari do not count. A site added to the Home Screen has its own count, so WebKit does not expect its data to be deleted. [Mozilla's guide][w-quota] adds that this applies when tracking prevention is on |
| Chrome and Edge | [No such time limit][w-quota]. They may delete the least recently used sites when the computer runs short of space. Mozilla cites Chrome research that this is very rare |
| Firefox | The same as Chrome, but [the player is asked][w-quota] before a site may keep its data for good |
| Any, in a private window | Data is [usually deleted when the private session ends][w-quota] |

**PROPOSED for Joff, because it decides what we promise players:**

| Option | Strength | Weakness |
|---|---|---|
| **A. Clear warning and a save file (recommended)** | The player can download a small file and load it later, also in the desktop version. No account, no server, no personal data | Players must remember to do it |
| B. Clear warning only | Least to build | A Safari player who returns after a break may lose a whole case |
| C. Accounts with online saves | Progress follows the player | A server to run and pay for, private data to protect, and a sign-in before play |

With A, the promise would be: "Your progress is kept in this browser on this computer. The browser may delete it. Download a copy to be safe." Show it before the first level, and offer the file after each completed level. **C becomes the better choice** if players move between devices often, or if a test shows that they ignore the file.

How the browser version saves:

1. Write each save to IndexedDB, the browser's own database, with its [`strict` setting][w-strict]. Show the result only after the browser reports that the whole save is complete (the transaction's `complete` event, not the success of one write), within the five-second limit above. A small script on our page does this, and [Godot][g-bridge], [Unity][u-callback] and [Flutter][f-promise] can each wait for its answer.
   - Keep both copies of the save there. A save is a few kilobytes, so it fits.
   - Do not rely on Godot's normal saving, which [copies files to the browser a moment later][g-os].
   - Do not rely on the page's [local storage][w-local] either. It finishes at once for the page, but Chrome [writes it to disk about five seconds later, or more when saves are frequent][c-ls].
2. Ask the browser to keep the data for good. It may refuse, and we could not confirm that a yes stops Safari's seven-day rule.
3. Test at the start whether storage works at all, and warn if not. Godot's own check [can wrongly say yes][g-web].
4. Let only one tab play at a time. A second tab shows a message, because two would overwrite each other.
5. Check a loaded save file like any other save, and ask before it replaces progress.

**A small test supports IndexedDB over local storage.** On 27 Dec 2026, the reviewer saved 4 KB from a blank page in Chrome 159 on Linux, without a visible window (headless), then ended every browser process as soon as the save was reported finished:

| Way of saving | Saves kept | Middle time | Longest time |
|---|---:|---:|---:|
| Local storage | 0 of 10 | 0.1 ms | 0.7 ms |
| **IndexedDB, `strict` (recommended)** | 10 of 10 | 1.8 ms | 11.7 ms |
| [Private file storage][w-opfs], written and flushed by a background script | 10 of 10 | 0.7 ms | 8.0 ms |

The times come from 200 saves each. An older save, made more than six seconds earlier, survived every time. Private file storage is the strongest alternative. It is as safe in this test, but needs a background script and our own protection against half-written files.

**What this does not show:**

- Ten tries without a loss still allow a true rate of about 1 in 4. This was one browser on one system, with no game running, and ended processes are not a real crash.
- It does not show that `strict` itself helped. Ending processes does not test whether data reached the disk. We chose `strict` because the [standard][s-idb] says it lowers the risk in a system crash or loss of power.
- We did not run Firefox, Safari or Edge. Mozilla's data lists `strict` for all four browsers, but the standard calls it a hint, not a promise.
- Nothing here tests a loss of power (QT-29), and a browser can still delete all saved data.

**`OPEN`, and it needs Joff's decision if it happens:** what we promise in a browser that still loses a finished action after a crash or forced close of the whole browser. The rule in QT-22 stays as it is until then. QT-67 tests it in each browser.

### When an update changes a level

**PROPOSED, agreed with the Gameplay Designer:** restart an unfinished level only if the update adds, removes or replaces an item, changes an item's type, container or the entry it completes, or replaces the trace.

The [full rule](../design/gameplay/hidden-object-rules.md#when-an-update-changes-an-unfinished-level) says when the game checks, what a restart clears and how a hint in use follows its object.

- **What counts as a change:** a different set of item IDs, or a different type, container or completed entry for any item. The trace is an item too. Unlisted props do not count, and neither does the way a container opens. The game compares these with the save.
- **Why a person confirms each ID:** the game cannot see that a redrawn object or reworded trace now means something else. A new meaning needs a new ID, and anything that is still the same thing keeps its ID. To help, the checker compares each package with the last released one, and lists every redrawn scene or container view and every item whose name, shape, cue or trace text changed. It also compares every new ID with all IDs ever released, because a player who skipped updates may still have an old one in a save. This needs a kept list of released IDs and what each one meant.
- **What keeps all progress:** moved objects, redrawn art, new tap areas or hint circles, a new list order, corrected names, texts or translations, and a container that now opens in the other way. If its object is not found yet, an opened container that now has a view can be tapped again, and one that now opens in place is finished.
- **What always stays:** completed levels, the case file and settings. A level is complete once the trace's close view opens. The case file stores level IDs, so a completed level shows its current trace. An unfinished replay follows the same rule as an unfinished level.
- **How a replaced trace is marked as updated:** the save keeps one trace ID for each completed level, and the case file shows the mark while that ID differs from the current trace's. The ID is set once, in the save that completes the level. After that, it changes only when the player opens the entry in the case file. Seeing the new trace in Understand or in a replay does not change it.
- **A level left in Understand** is already complete, so the game must check for that before it compares items. It shows the current trace, does not restart the level, and does not set the saved ID again when Understand reopens or the player continues. The entry is then marked as updated.
- **What the player sees:** a short message at Arrive that says why, and that the case is safe. It stays until they press Start, even if they leave and return or another update arrives. It is left out only if they had never pressed Start, because there was no search to lose. The level starts with a hint ready, and no cutscene replays.
- **Why the save remembers the message:** after a restart, the save holds the new items and the level is back at Arrive, so nothing else shows that a search was lost. In the same save as the restart, the game marks the message as waiting if the level was past Arrive. If it was still at Arrive, the mark stays as it was. Pressing Start clears it. An unfinished replay has its own mark. Choosing Start again removes that mark with the old replay save.

This rule does not cover adding, removing or reordering levels. Do not ship such an update until it has its own rule.

Avoid updates that force a restart unless a level is broken or unfair. **The strongest alternative** is to keep progress by ID. Choose it if such updates become common, or if tests show that players with access needs take much longer to finish a level.

## Loading and memory

- Hold one scene at a time. While a container view is open, keep the scene too, and hold only one view. Load the next cutscene's pictures while the trace explanation is open, and release the scene when the cutscene starts.
- Load list pictures only when the list opens.
- If loading takes more than a moment, show the loading screen. If it fails, offer Retry and Back, as the interface draft asks.
- **Desktop: ship everything at install,** with lossless art (`PROPOSED`).
- **Web: load in stages,** with art stored with light loss. First the engine, the opening cutscene, the first scene and their sound in one language. Then, while the player searches, the clear object drawings, later speech, the trace's close view, the next cutscene and the next level. [The sums](engine-comparison.md#the-first-scene-can-load-in-60-seconds) are about 27 MB before the first scene. If the next part is late, the player waits at the end of a cutscene or level, never during a search.
- **Web sound:** keep only the clips in use unpacked, and play music in the mode that does not unpack it all.
- **Mobile, later:** ship one case at install, using an install-time asset pack on Android. Release scene art when the game goes to the background if memory runs short. Consider separate downloads when a second case exists, or if the store's 200 MB warning puts players off. [Sizes](engine-comparison.md#phone-memory-and-store-size) shows the sums.

## Language and accessibility

Build these in from the first slice, because each is costly to add later:

- No text in code or inside pictures, unless the same words are also given as text (AX-10).
- Test every screen with the longest Filipino name at 200% size.
- Every control has a spoken name, role and state. The scene picture is one element with a short description, so it does not reveal where objects are.
- The game reads the system's text size and reduced motion when it can, and always offers its own settings.
- Every action works by keyboard alone. Nothing depends on hover or right-click alone.
- **In a browser, ordinary page elements repeat the game's text and buttons for screen readers,** if the engine does not do this itself. Test T1 decides whether it works.
- Speech looks for a recorded line first, then the system's voice for that language, then shows a clear notice that this text cannot be read aloud, and plays a recording of that notice. **For Filipino, plan on recordings or a voice inside the game,** because the Accessibility Specialist found no built-in Filipino voice on desktop. In an online browser voice, the text may be sent to another company, so do not use one without telling the player.
- The game's reader can name the control in focus, stop, repeat and play a clip on demand. **How it works beside a screen reader needs test T1.**

## Checking scenes by program

| Option | Strength | Weakness |
|---|---|---|
| **A separate checker (recommended)** | Runs on any computer and on every change, without an engine | A new tool to build |
| A check inside the engine's editor | Shows problems while arranging | Runs only where the engine runs |
| Checking by hand | Nothing to build | Every find in a case, at two tap sizes, on every example screen. The phone-first plan had 74 |

**It fails a level** when any of these is true:

- An ID is repeated, an ID that was not in the last release matches one from an earlier release, or a picture, name, text or recording is missing in any launch language.
- A listed object has no shape, or a selection area leaves its picture.
- **Only if found objects leave the picture:** a listed object that must leave has no layer, or its layer does not cover its whole shape or leaves its picture. The background is missing, has a hole, or still shows an object, so that the picture looks the same with and without that object's layer. The background with every layer in place does not match the approved picture.
- Selection areas that are live together overlap or sit closer than 35 units at 1×, with squares of 154 units. For mobile later, the test is 2 mm and 9 mm on each test phone. Marks of one trace may overlap. If the game offers 14 mm, it checks that too, at full zoom.
- A container view fails its own checks, which are separate from the scene's. In the view at 1×, the object must be whole and at least 142 units across its short side (5 mm on a phone, later), and its selection area must be clear of "Back to the scene". In the scene, the open container must pass the same size, overlap and gap checks as when it is closed.
- There are too few unlisted props, or a listed one overlaps a selection area. If found objects leave the picture, this includes too few props of similar size [near the trace](../design/gameplay/hidden-object-rules.md#the-emptied-picture).
- Counts, spread, depth, hiding factors or containers break the [scene requirements](../design/gameplay/hidden-object-rules.md#requirements-for-every-scene).
- A hint circle is too small, does not hold its target's whole selection area, or has its center inside that area, at the largest tap size offered. For a container with a view, this covers its closed and its open shape.
- The art of a scene or container view is too narrow for the chosen zoom.
- A cutscene has no summary, text version or still version, or a subtitle is too long.

**It also draws a picture for people:** the scene and each container view at each example screen's size, with every shape, square and hint circle on top. A person compares it with the art (QT-06), because a program cannot tell whether a shape sits on the right object. If found objects leave the picture, it also draws the scene without each one and without all of them. A person checks for edges, leftover shadows and unfinished background, which a program cannot judge.

**It cannot judge** whether an object is recognizable, fair, well drawn or culturally right, or whether a trace question gives a new fact or reason to look, leaves something for the explanation to add, and has one fair answer. Those checks stay with people and reviewers.

For the slice, about a dozen finds and one container can be typed in and checked on the overlay. A drawing tool for shapes becomes worthwhile for a whole case.

## The path of a picture into the game (topic 14)

This is the technical part. The Art Director owns creation and review, in the [consistency strategy](../art/consistency-strategy.md).

1. **Master.** The approved original at full size, with layers if it has them. If found objects leave the picture, it needs a layer for each one. It is never edited in place; a change makes a new version.
2. **Record.** One small file for each version, with every field in [section 16.2](../management/master-prompt.md) and a checksum of the master.
3. **Export.** A program makes the game's copies from the master, always with the same settings. Nobody edits an export by hand.
4. **Check.** The program confirms that the record says approved, the checksum matches, the size is right and the color profile is sRGB.
5. **Compare.** A reviewer looks at each export beside the master on the test screens (QT-44). Desktop and web have different exports, so compare both.

**Master size:** 3,840 × 2,160 for a scene, with layers (`PROPOSED`, as the Art Director plans). That is sharp at 2.5× on the 24-inch 1920 × 1080 example and 3.5× on the 14-inch laptop. It is also the widest standard size that needs no tiles in a browser. Going to 3× on the 24-inch example takes 4,608 × 2,592 and tiles. **Settle zoom before final art starts**, because enlarging a finished picture cannot add detail. Nobody has shown that the image tool delivers real detail at 3,840 pixels.

**For mobile later,** the same master is sharp at 2× on all three example phones. The example tablet needs 4,320 × 2,430 in its preferred layout. For 3×, the long phone needs 5,760 × 3,240 and the tablet 6,480 × 3,645.

### Mobile closer views, later

**PROPOSED:** frame each scene for desktop, and give mobile its own closer views or shorter lists when its turn comes. This needs three habits now, and no extra building:

- Keep layered masters, with clean background behind movable objects. **Desktop may need this too:** if [found objects leave the picture](#if-found-objects-leave-the-picture), every listed object needs its own layer and a finished background from the first version.
- Keep item IDs separate from places in the picture. A mobile layout can then reuse the same items with its own shapes.
- Note possible closer crops in each scene record. Half the width of a 3,840-pixel master still has 1,920 pixels.

**The cost comes later:** each level needs a second layout, placed and tested. The alternative is to make every scene fit a phone from the start, which avoids that work but keeps phone limits on the desktop art.

### Where masters should live

**This repository is public, so any art saved here is published.** The art license is also undecided (Q-027).

| Option | Strength | Weakness |
|---|---|---|
| **Private storage for masters, with records and checksums here (recommended)** | Nothing is published by accident | A second place to manage, and someone must choose and pay for it |
| GitHub's large file storage in this repository | One place for everything | Public. Every version counts toward [10 GiB of free storage, and every download toward 10 GiB of bandwidth][lfs] |
| Ordinary files in this repository | Simplest | Public and permanent. GitHub [blocks files over 100 MiB][gh-size] |

Records here must leave out private links and unpublished story details. The choice of storage is Joff's, because it may cost money.

## Where files would go (Q-024)

**PROPOSED** for the Project Manager and the Steward. Do not create these until Joff approves the engine, this structure and the start of implementation.

| Folder | Holds |
|---|---|
| `docs/` | As now |
| `content/cases/<case>/` | Levels, cutscenes and text for one case |
| `content/records/` | Asset records and checksums |
| `game/` | The engine project |
| `tools/` | The checker and the art exporter |

This replaces the `assets/` tree sketched in section 22, because masters would not live here.

## Left out on purpose

Accounts, online features, cloud saves, analytics, branching stories, a puzzle system, a level editor and downloadable cases. No approved design needs them. Each could be added later without changing the parts above.

## Risks

| Risk | Response |
|---|---|
| A small window makes click squares too small | Store a smallest picture width for each scene, and move the view below it |
| A browser deletes progress | A warning and a save file, if Joff agrees |
| A crash or forced close of the whole browser loses a finished action | Save to IndexedDB with `strict`, and wait for it. If a browser still loses one, the promise there is `OPEN` and Joff decides |
| Desktop and browser versions drift apart in looks | Use the same drawing method and the same package in both, and compare them in T2 and T4 |
| Millimeters are wrong on an unlisted phone, later | Extend the list of measured phones, and leave spare room in each scene. The platform minimum cannot correct a wrong density |
| The data format grows into a programming language | Refuse conditions and scripts in level files. A need for one is a design question first |
| Screen reader support is added late | T1 comes first, and the slice must pass it |
| An engine update breaks something | Fix the version for each release, and update between releases |
| A few people know the format | Keep one worked example and a clear error message for every check |

## What we could not verify

1. None of this has been built. Save size, load order and the checker are designs.
2. The example passes our geometry checks at 1× with the desktop squares of 154 and 238 units, and for the iPhone SE and the Galaxy A07 with tap areas of 9 and 14 mm. Nobody has drawn it, and it is too short to pass the count and spread rules.
3. How each engine's screen reader handles a zoomed picture and recorded speech is unknown. So is whether a page layer works beside the game in a browser.
4. We did not compare private storage services, web hosts or their prices.
5. We read what browsers say about deleting data, but did not test it. Our only save test ran in one browser on Linux, with a blank page. Browser makers can change these rules.
6. Every limit taken from another document is still a proposal.

The pages below were opened on 27 Dec 2026. WebKit's page on the seven-day rule dates from March 2020, and Mozilla's guide from January 2026. The engine comparison lists the other sources.

[lfs]: https://docs.github.com/en/billing/concepts/product-billing/git-lfs
[gh-size]: https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github
[wk-7]: https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/
[w-quota]: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
[w-leave]: https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event
[w-local]: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
[g-os]: https://github.com/godotengine/godot/blob/4.8-stable/platform/web/os_web.cpp
[g-web]: https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html
[g-bridge]: https://docs.godotengine.org/en/stable/tutorials/platform/web/javascript_bridge.html
[u-callback]: https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/webgl/develop/interactingwithbrowserscripting/web-interacting-browser-example
[f-promise]: https://dart.dev/interop/js-interop/js-types
[w-strict]: https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/durability
[w-opfs]: https://developer.mozilla.org/en-US/docs/Web/API/FileSystemSyncAccessHandle
[s-idb]: https://w3c.github.io/IndexedDB/
[c-ls]: https://github.com/chromium/chromium/blob/main/components/services/storage/dom_storage/local_storage_impl.cc
