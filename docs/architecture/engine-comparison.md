# Which engine should BAKAS use? (RB-08)

**Owner:** Technical Architect · Topic 18 · Pre-production, 27 Dec 2026 · **PROPOSED.** An earlier version for phones first passed independent engineering review. **This version is rewritten for desktop first. It passed independent engineering review with minor fixes, now applied.** The reviewer also wrote the new text on saving. A second reviewer then checked it in a last joint check of the six desktop pages, and made small edits. The Technical Architect accepted them, and nobody else has checked them. **The text on found objects leaving the picture was added on 28 Dec 2026. It passed independent review with minor fixes, which are included.** **The recommendation changed on 31 Dec 2026: it no longer plans around Godot first, and proposes a one-room test against a game made as a web page. An independent review asked for changes to that text. The reviewer rechecked the revised text and passed it with minor fixes, which are included.** Joff has not approved an engine or this structure.

**PROPOSED: test Godot 4.8 on one room, beside the same room made as a web page, before anyone builds the slice.** The [test](#start-with-one-room-beside-the-browser-version) only helps decide which option we propose for the later tests, T1 to T5. If both versions work and Godot shows a clear advantage, that is Godot. If both work and it does not, it is a [browser-made game](#a-browser-made-game-is-godots-main-rival), which we have researched least. The test's table covers the other results. **No result chooses the engine, which stays `OPEN` until Joff decides** (Q-018).

Until the test, we advise keeping the private preview in the browser, because its story and searches are still changing.

**Joff has agreed only to keep the private preview as it is.** On 31 Dec 2026 he wrote, "Ok keep the current" ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). By the Space's reading, that covers only the private preview. He has not chosen an engine for the finished game or approved a Godot test.

**Why Godot is still worth a test:** it is free, it lets us arrange light and effects in a visual editor, and its license puts no limit on how our agents work. Our agents could also build the Windows, Mac, Linux and browser versions from one Linux computer. **Its weak point is the browser: Godot has no screen reader support there.** Unity has the same gap. Flutter does not, but it is weaker for layered art.

Joff put desktop first, then web, then mobile ([D-037](../management/decision-register.md#d-037-put-desktop-first-then-web-then-mobile)). This page compares the engines on that order. It informs Q-008 (platforms) and Q-018 (engine) in [Open Questions](../management/open-questions.md), and Joff decides both. [Architecture options](architecture-options.md) covers how the game would be built. Nothing here approves a test, purchase, account or code.

## The choice

This table compares the three toolkits we researched in full. The [next section](#a-browser-made-game-is-godots-main-rival) compares Godot with a browser-made game.

| | Godot 4.8 | Unity 6.7 LTS | Flutter 3.50 |
|---|---|---|---|
| What it is | Free game engine with a visual editor | Commercial game engine | Free app toolkit from Google |
| Best at | Layered 2D art, light and effects | Cutscene and content tools, long support | Text, settings and browser screen readers |
| Main weakness | No screen reader support in a browser, and slow screen reader speech is reported on desktop | Unclear license terms for a team of AI agents. No screen reader support in a browser | No visual editor for effects. Sound, speech and full screen come from community packages |
| Choose it if | The one-room test, or a later failure of the browser-made game, points to it, and it passes T1 to T5 | Cutscenes need its editor, or Godot and the browser-made game both fail on desktop, and Unity confirms the license in writing | The browser version must work fully with a screen reader, and both Godot with our own fix and the browser-made game fail |

**Unity and Flutter are now fallbacks.** Unity comes first on desktop and Flutter on the web. On desktop, Flutter's screen reader advantage is smaller, because two open reports describe faults there too, and Unity has the best cutscene tools. In a browser, Unity shares Godot's biggest gap, so moving to Unity would not fix it.

**All three can show the art equally sharply.** By our calculation, a scene handing over to a cutscene needs about 170 MB for pictures, so no engine forces us to lower picture quality on desktop. **Godot would not make the same pictures look better by itself.**

**Why Godot, given that art comes first (D-035):** light, mist and particles can be arranged and previewed in an editor. In Flutter or a web page we would write them in code. The advantage is smaller for shot timing, because our architecture describes shots in data and needs its own player and preview in any engine. Test T4 shows how much the editor helps. Between Godot and Unity, the deciding point is our unconfirmed reading of Unity's license.

## A browser-made game is Godot's main rival

A browser-made game is written as a web page, with no engine. For desktop, a wrapper such as [Electron][w-electron] puts the page and its own copy of a browser into an app. **Earlier versions of this page left this option out of the full comparison. The rough private preview now makes it a stronger rival,** because searches, dialogue, moving rain and sound already run that way.

| | Godot 4.8 | Browser-made game |
|---|---|---|
| **Desktop, first** | Builds for Windows, Mac and Linux, and has a visual editor for light, mist and movement. Adds about 37 MB on Windows, measured | Electron makes apps for [Windows, Mac and Linux][w-electron]. Effects are written in code. The wrapper adds about 159 MB on Windows, measured. We have not wrapped anything yet |
| **Web, second** | Runs in a browser, but adds about 9.6 MB, measured. No screen reader support there | Already runs in Chromium, with no engine to download. Ordinary page text and buttons can work with screen readers, but nobody has tried one on the preview |
| **Mobile, third** | Builds for phones. A [screen reader fault on iPhone](#the-iphone-screen-reader-fault-becomes-a-condition-for-the-mobile-release) is reported | On 31 Dec 2026 Joff wrote that "the mobile layout is broken" in the preview. The team has changed it and checked it on emulated phones and in an iPhone simulator, but not on a real phone. We have not studied how to ship it as a phone app |

**What the preview shows, and what it does not:**

- **It shows** that this approach can carry a rough version of the game. The whole preview is one page of about 4.2 MB, which includes its pictures. We made them small to fit the private page's size limit, so this says little about a finished game's size.
- **It does not show** that a finished game would run well. We found no measurement of its smoothness, and it keeps no progress between visits. No player has tested it.
- **It says nothing about Godot,** which we have never run.

**What would carry over to Godot:** the story, dialogue, pictures, item lists, level plans and object positions. They sit inside the page's code today, so they would first need to move into separate files. The [architecture proposal](architecture-options.md) asks for that with any engine.

**What would need rebuilding:** screens, clicks, hints, the clock, scene changes and sound, which the page's code creates as it plays. Saved progress must be built either way.

**The biggest reason to wait** is that a move now would pause story and level work to rebuild what already runs. This saves work on the finished game only if the preview's code may be reused, which is `OPEN` ([Q-004](../management/open-questions.md#for-joff-before-specific-work-starts)). **The biggest reason to move** is that desktop comes first, and Godot's editor may give better light and movement there. If we do move, moving gets more expensive with every finished chapter. So the test belongs before the slice, not after it.

## No engine does all three platforms equally well

One project can produce all three versions in each engine. The documents do not support calling any of them strong everywhere.

| | Godot 4.8 | Unity 6.7 LTS | Flutter 3.50 |
|---|---|---|---|
| **Desktop** | Good | Good, once the license is clear | Fair. Good for text and settings, weak for effects |
| **Web** | Fair. Art, cutscenes and sound work, with limits. No screen reader support | Fair, for the same reasons | Good for access, weak for effects |
| **Mobile, later** | Good, if the reported iPhone screen reader fault is fixed | Good | Good for access, weak for effects |

"Good", "fair" and "weak" are our judgment from documentation. We have run none of these engines.

**In Godot, the browser sets the drawing method for every version.** Godot has three, and [only the simplest, called Compatibility, runs in a browser][g-render]. It supports 2D drawing, glow and particles. **PROPOSED:** use it on desktop too, so that approved art looks the same in both. We would give up some smoothing of 2D edges and some special effects.

## What the engine has to do

These come from drafts that Joff has not approved. If a draft changes, check the row again.

| Need | Source |
|---|---|
| Show a 16:9 picture, sharp at 2× and perhaps 3× zoom | [Rules](../design/gameplay/hidden-object-rules.md#requirements-for-every-scene); [AX-03](../ui/accessibility.md#sharp-zoom-needs-larger-pictures) |
| Accept a click on the visible shape, or within a square around it that keeps its size at every zoom | [Rules 2](../design/gameplay/hidden-object-rules.md#2-a-tap-has-one-result) |
| Work with a mouse, with the keyboard alone, and by touch. Nothing depends on hover or right-click alone | Project Manager's working assumption, `PROPOSED`; AX-21 |
| Work in a window, full screen and at any system display scale | The same assumption |
| Add a level, case or cutscene as data, with no new code | [Master prompt §20](../management/master-prompt.md) |
| Play stills, layered motion and dialogue, each with a still version for reduced motion | D-026; AX-27 |
| Lose no finished action when the game, its tab or the browser closes | [QT-22](../playtesting/qa-and-playtest-plan.md#progression-and-saves) |
| Filipino and English, with text that grows to 200% | Q-009; AX-08 |
| Read everything aloud, and work with the system's screen reader | AX-12, AX-21 |
| Reach the first scene in a browser within 60 seconds at 10 megabits a second | QA proposal, 27 Dec 2026 |
| Let a program check every scene | QT-04, QT-05 |

## The engines on desktop

| Need | Godot 4.8 | Unity 6.7 LTS | Flutter 3.50 |
|---|---|---|---|
| **Zoomable art** | Good. Pictures can stay lossless. Its new texture streaming [works only for 3D][g-stream], so it will not help us | Good. The widest choice of compression | Good. Pictures are held uncompressed; [GPU-compressed formats are an open request][f-astc] |
| **Cutscenes** | Good, with a visual editor for animation, particles and light | Best if we use its own editor. [Timeline][u-timeline] is made for this | Weak for effects, with no visual editor |
| **Levels and cases as data** | Good. Project files are text, so reviews can show changes | Good. Scene files are harder to review as text (our judgment) | Good. Everything is code and data |
| **Screen readers** | Built in for [Windows, Mac and Linux][g-access], and [new since version 4.5][g-desktopa11y]. [NVDA on Windows][g-nvda] and [VoiceOver on Mac][g-macvo] are both reported to lag far behind the keyboard | [Windows and Mac, not Linux][u-a11y]. We describe every control by hand | Flutter's guide [names screen readers for Windows, Mac and Linux][f-a11y]. Standard controls describe themselves, but [hints are never read][f-hint] and [NVDA wrongly says "not selected"][f-nvda] |
| **Knows a screen reader is on** | [Yes][g-display], but can answer "unknown" | [Yes or no][u-reader] | No reliable signal that we found |
| **Read aloud without a screen reader** (AX-12) | [Built in][g-tts], using the system's voices | Not confirmed; we found no built-in feature | [Community package][f-tts], for Windows, Mac and the web, not Linux |
| **Reduced motion** | Reads the setting on [Windows and Mac, not Linux][g-display] | We found no such call | [Can read it][f-media]; we did not check each system |
| **Window, full screen and scaling** | [Built in][g-display] | Built in | Full screen needs a [community package][f-window] |
| **Save and resume** | Good. Its `flush` [does not force data to the disk][g-flush], so we keep two copies | Good. We write the save code | Good. Can [flush to the file system][f-flush] |
| **Filipino and English** | Built in, with [plurals and language-specific files][g-i18n] | [Official package][u-loc], with a test mode for long text | [Built in][f-l10n] |
| **Sound** | Built-in mixer with volume groups. One effect can [turn stereo into mono][g-mono] | Built-in mixer | Community packages |
| **Building for each system** | One Linux computer can build and sign for [Windows][g-win] and [Mac][g-mac] | Its faster build type needs [Visual Studio for Windows and Xcode for Mac][u-req] | Uses [Visual Studio on Windows][f-winset] and [Xcode on a Mac][f-macset], so each system needs its own computer |
| **Automatic checks on Linux** | Yes, [without a screen][g-cli] | Yes, but see the license | Yes, with its own test tools |
| **Oldest systems** | [Windows 10, macOS 11 to 13 by type of Mac][g-sys], Linux from after 2018 | [Windows 10, macOS 12, Ubuntu 22.04][u-req] | [Windows 10, macOS 12, Debian 10, Ubuntu 20.04][f-platforms] |

This table names systems only to compare the engines. Joff has not chosen any operating system or store.

**The slow speech in Godot has a likely cause and a workaround.** There is one open report for each system. A Godot developer thinks that waiting for the screen at every redraw is the cause. On Windows, the lag went away when the game redrew only on change. On Mac, it went away when that waiting was switched off. BAKAS is mostly a still picture, so redrawing only on change suits it, except where mist or rain moves. The reports are from versions 4.6 and 4.7, and the lag was also seen in a 4.8 test release. T1 checks it.

**No desktop system we know of has a built-in Filipino voice.** The Accessibility Specialist looked at Windows, NVDA and macOS and found none. The game therefore needs its own reader for Filipino, with recordings or a voice shipped inside it. All three engines can play such clips, so this does not decide the engine.

## The engines in a browser

| Need | Godot 4.8 | Unity 6.7 LTS | Flutter 3.50 |
|---|---|---|---|
| **Screen readers** | None. The [official list][g-access] leaves out the web, and we found no such code in its [web source][g-websrc] | None. The [official list][u-a11y] leaves out the web | [Supported][f-weba11y] with NVDA, JAWS and VoiceOver. It is off until the player presses a hidden button or our code turns it on |
| **Browsers** | Needs WebGL 2, a browser drawing standard. [Recommends Chrome-type browsers or Firefox][g-web], because Safari has faults with it. Projects written in C# [cannot be exported to the web][g-web] | [Chrome, Firefox, Safari and Edge][u-browser], 64-bit | [Chrome, Firefox, Safari and Edge][f-webfaq] |
| **Engine download** | About 9.6 MB, measured | Not measured. It needs a finished build | About 1.5 to 2.9 MB for the drawing part, measured. Our app code adds to this |
| **Memory** | [4 GB computer at least, 8 GB recommended][g-sys], for a simple project | Its own memory starts at 32 MB and can grow to [a limit of 2 GB by default][u-webmem]. No figure found for the computer | No figure found |
| **Saving** | [Browser storage][g-web]. It is written shortly after the game saves, not at once | [Browser storage][u-persist]. We did not check when it is written | No normal files. An [official package][f-prefs] uses browser storage |
| **Sound** | Waits for a click or key press. By default, [sound effects do not work][g-web], including the stereo-to-mono one above, so the mono setting (AX-16) needs another method | [Waits for a click or key press][u-webaudio]. Only volume can be mixed | Community packages. The browser's own rule applies |
| **Read aloud** | [Uses the browser's voices][g-tts] | Not found | [Uses the browser's voices][f-tts] |
| **Our own web page around the game** | [Yes][g-shell] | [Yes][u-template] | [Yes][f-init] |

**The gap is real.** An experimental community add-on, [godot-aria][g-aria], shows one way around it: it puts hidden page elements over the game that a screen reader can use. Its author says NVDA works well and VoiceOver is not supported yet. It was last changed in July 2025.

**PROPOSED: build a small layer of our own.** Ordinary page elements would repeat the game's buttons, list, hints and dialogue. Our [architecture](architecture-options.md#the-parts) keeps the interface apart from the picture, which makes this possible in Godot or Unity. It is extra work that Flutter would not need, and a browser-made game should not. Nobody has tried it here. If it fails, the browser version could still read everything aloud itself, but it would offer nothing to braille users, and we would have to say so.

**Sound can start from a "Turn on sound" button.** Browsers [block sound until the player acts][w-autoplay]. All three engines let us put an ordinary button on the page and start the game from it. Safari may be stricter, so T1 checks the first clip in each browser.

**The host has little to do.** It must serve plain files over a secure connection, send them compressed, and label the engine file correctly. Godot needs [special security headers][g-web] only if it uses several processor threads, so we would leave threads off. Putting the game inside another site's page is riskier: Godot then needs [third-party cookies][g-web] to save, and Unity says that [Safari blocks its storage there][u-browser]. Hosting may cost money, so it is Joff's choice.

**Browsers can delete saved progress.** The [saving section](architecture-options.md#saving-in-a-browser) gives the evidence and three options for Joff.

## Clicks: use a share of the picture, not millimeters

Our rules use millimeters, but a game cannot measure a desktop screen reliably. Godot's documents say the [density on a Mac is wrong at some scaling settings][g-display]. A browser window can also be any size.

**PROPOSED to UI/UX and Gameplay: on desktop and web, make the click square 154 of the scene's 3,840 units wide, with gaps of 35.** It keeps the size it has at 1×, at every zoom.

| Example | Picture width | 154 units | UI/UX's 9 mm square |
|---|---:|---:|---:|
| 14-inch laptop, full screen | 1,088 px | 44 px, about 9.9 mm | 40 px |
| 14-inch laptop, 1280 × 720 window | 1,002 px | 40 px, about 9.1 mm | 40 px |
| 24-inch display, full screen | 1,536 px | 62 px, about 17.0 mm | 33 px |

Squares and gaps grow together, so the larger square on the big screen brings no new overlaps. In a small window, the picture stops shrinking at the scene's [stored minimum width](../ui/interface-direction.md#web-and-windowed-desktop), and the player moves the view instead. On a denser screen, the square is physically smaller.

## Memory and download size

**A scene fits easily, so do not trade picture quality for memory.** Memory is width × height × 4 bytes. Smaller copies for the zoomed-out view add a third.

| Scene width | What it covers | Uncompressed | With smaller copies |
|---:|---|---:|---:|
| 3,072 px | 2× on the 24-inch example | 21 MB | 28 MB |
| **3,840 px (proposed)** | 2.5× on the 24-inch example, 3.5× on the laptop, 1.25× on a full 3840 × 2160 screen | 33 MB | 44 MB |
| 4,608 px | 3× on the 24-inch example | 48 MB | 64 MB |
| 6,144 px | 2× on a full 3840 × 2160 screen | 85 MB | 113 MB |

**A 3,840-pixel picture also fits nearly every browser without cutting it into tiles.** Mozilla's guide says that effectively all systems accept [4,096 pixels in a browser][w-webgl], and that weaker ones may not accept more.

**The heaviest moment needs about 170 MB.** That is a scene handing over to a cutscene of five full-screen layers, while the trace's close view is still open. With a 4,608-pixel scene it is about 189 MB. We assume cutscene pictures of 2,640 × 1,485 pixels, which leaves room for camera movement on a 1,920-pixel screen. The engine, sound and system also use memory, and we have not measured them.

**In Godot's browser version, watch sound more than pictures.** By default it [unpacks each clip fully in memory][g-sample], which takes about 23 MB for each minute at 48 kHz. Ten minutes of music would take about 230 MB, more than all the pictures above. The fix is to load only the speech clips in use, and to play music in its other mode, which [adds some delay][g-web]. An open report also says that [memory creeps up in long browser sessions][g-leak], so T2 runs for an hour.

### The least memory we support is still open

**The evidence does not support a number.** For a simple project, Godot's documents give [a minimum of 2 GB on desktop and 4 GB in a browser, and recommend 4 GB and 8 GB][g-sys]. We found no figure for a finished game in Flutter or Unity.

**PROPOSED: aim for a computer with 4 GB, and let T2 decide.** Play one level and one cutscene on such a laptop, with its system running and a few other browser tabs open. If the desktop version passes and the browser version does not, promise 4 GB for desktop and test again at 8 GB for the browser.

### The first scene can load in 60 seconds

At 10 megabits a second, 60 seconds is 75 MB. **With art stored with light loss, the first scene needs about 27 MB in Godot, or roughly 22 seconds.** This is a calculation. It leaves out start-up time, and no finished BAKAS file exists to measure.

| Loaded before the first scene | Light loss | Lossless |
|---|---:|---:|
| Engine (Godot, measured) | 9.6 MB | 9.6 MB |
| Text, fonts and screens (assumed) | 2 MB | 2 MB |
| Five opening cutscene pictures | 7.4 MB | 29.4 MB |
| First scene | 3.1 MB | 12.4 MB |
| 5 minutes of speech in one language | 2.4 MB | 2.4 MB |
| 2 minutes of music | 2.4 MB | 2.4 MB |
| **Total and time** | **27 MB, 22 s** | **58 MB, 47 s** |

- **Godot:** realistic. One cutscene picture split into four extra moving layers adds about 8 MB with light loss.
- **Flutter:** realistic. Its drawing part is about 7 to 8 MB smaller, before our app code.
- **Unity:** probably, but we could not measure its size without a build.
- **Lossless art fits only just.** Adding ten clear object drawings brings it to 74 MB, so we recommend light loss in the browser, after the Art Director compares them. If found objects leave the picture, their layers add about 9 MB more. That makes 83 MB, which is over the limit.

**Load the rest while the player searches:** clear object drawings, later speech, the trace's close view, the next cutscene, then the next level. Fetch the second language only if the player picks it. A whole case takes about 180 MB with light loss, or two and a half minutes, so it cannot load at once.

**MP3 is a sensible first choice for speech.** Godot can [read an MP3 that was fetched later][g-mp3], and its own code decodes it, so the browser does not matter. T4 should confirm it in the engine we choose.

### Desktop can ship better files than the browser

One set of masters can feed two exports. **PROPOSED:** lossless art on desktop, light loss on the web.

| One case, six scenes at 3,840 px | Art alone | Art with all smaller copies | Copies and sound |
|---|---:|---:|---:|
| Light loss, assumed 3 bits a pixel | 95 MB | 127 MB | 204 MB |
| GPU-compressed, 8 bits a pixel | 254 MB | 339 MB | 416 MB |
| Lossless, assumed 12 bits a pixel | 382 MB | 509 MB | 586 MB |

This counts 6 scenes, 28 cutscene pieces, 6 close views of traces, 68 clear drawings of objects and about 77 MB of sound. The 68 drawings come from the phone-first plan. The desktop plan is 60 (`PROPOSED`), so these totals are slightly high. Godot adds about 37 MB for Windows or 30 MB for Linux, measured from its published files. A high estimate, with 30 transparent cutscene pieces, four container views and seven pictures split into layers, comes to about 320, 620 and 1,040 MB. That is an ordinary size for a desktop game, in our judgment. **These totals leave out object layers for the level scenes,** which are needed only if found objects leave the picture.

### Object layers add little if they are cut to size

**This applies only if Joff chooses that found objects leave the picture in the finished game, which is `OPEN` ([Q-012](../management/open-questions.md)).** Each listed object then needs [its own layer over a finished background](architecture-options.md#if-found-objects-leave-the-picture). The sizes below come from the ten finds in one room of the rough prototype, scaled to a scene 3,840 pixels wide.

**What was measured:** the prototype removes a find by covering it with a patch of empty background, which also covers its shadow. In a render about 2,550 pixels wide, the ten patches average about 430 × 440 pixels. As WebP files with light loss they take 223 KB in all, and by calculation 7.7 MB in memory. At 3,840 pixels, that becomes about 650 × 660 each. We use this size for our layers, because they must also hold the shadow. The prototype also has ten smaller cutouts without shadows, for the flight to the list. They take 54 KB and 2.1 MB, and are not counted here.

| Added by object layers | 10 in one level | 60 in one case |
|---|---:|---:|
| Memory, uncompressed, with smaller copies | 23 MB | Not all loaded at once |
| File size with smaller copies: light loss | 3 MB | 17 MB |
| File size with smaller copies: GPU-compressed | 6 MB | 35 MB |
| File size with smaller copies: lossless | 12 MB | 70 MB |

- **Cut each layer to its object.** Ten layers at the full size of the scene would need about 440 MB of memory instead of 23.
- **The heaviest moment stays at about 170 MB** if the game releases the layers before the cutscene. Every listed object has been found by then.
- **The first scene still loads in time.** With light loss, ten layers add about 2 MB, or 2 seconds at 10 megabits a second. The prototype's files were about a quarter of the size that our light-loss assumption gives, so this is probably high.
- **This does not change the engine recommendation.** All three engines and a web page can draw pictures with transparency over a background.

**This is one dark, rough scene, so other scenes will differ.** It was rendered in 3D, where a clean background costs only another render. A painted picture has to be finished by hand behind every listed object. That work is the larger cost, and this page does not estimate it.

## License, price and support

Public sources only, read on 27 Dec 2026. Store and license terms change, so check them again before deciding.

| | Godot | Flutter | Unity |
|---|---|---|---|
| License | [MIT][g-license] | [BSD][f-license] | [Commercial terms][u-terms], updated 16 Nov 2026 |
| Price | Free, no royalty | Free, no royalty | Personal is free below a yearly limit on revenue and funding. Pro is a [paid yearly plan for each seat][u-price] |
| Current version | 4.8, 10 Dec 2026 | 3.50, [11 Nov 2026][f-new] | [6.7 LTS][u-67], 9 Dec 2026 |
| Support | [No long-term version][g-policy]. Each is supported at least until the next one gets its first patch. Two or three releases a year | Four releases in 2026. We found no long-term version | Two years of fixes for 6.7. Unity 7 is due in early 2027 |

**Unity's terms matter as much as before, or more.** The question is about how our agents work, not about phones, so the new order does not touch it. It weighs more now, because Unity is otherwise closer to Godot on desktop.

- The [general terms][u-tos] allow agents that we operate ourselves to use Unity through its command line tool. Unity's [6.7 announcement][u-67] promotes this.
- The [software terms][u-terms] put automated work without the editor window, including tests and "tasks performed by AI agents", under a separate Build Server subscription.
- Build Server cannot be used with the free Personal tier.

The open question is automated work without the editor window, which is how our agents usually run. We read the terms to mean this needs Build Server and a paid tier, even with no income. We found no public Build Server price. This is our reading, not legal advice. **Get a written answer from Unity before choosing it.**

## Platforms (Q-008)

**Joff decided the order: desktop, then web, then mobile (D-037).** All three engines support it, so the order does not pick the engine. We have not studied how a browser-made game would ship on phones. Still `OPEN`: the operating systems, the stores, whether this is also the release order, whether the browser version is the full game, and which phones come later.

**The order has a known cost.** Two surveys in the [player research](../research/players-and-platforms.md) put phones at 95% of Filipino gamers and PC at 28% to 49%.

**For mobile, our evidence supports framing each scene for desktop first.** A 3,840-pixel master with layers is already sharp at 2× on all three example phones, and a crop of half its width still has 1,920 pixels, more than the full picture on the two smallest phones. Mobile can therefore get its own closer views from the same art. Making every scene fit a phone from the start would save that later work, but it would keep phone limits on the desktop art.

**Test on** a 14-inch laptop at 1366 × 768, ideally with 4 GB of memory, and on a 24-inch 1920 × 1080 display. Browsers: Chrome or Edge, Firefox, and Safari if a Mac is supported.

## What only a prototype can answer

### Start with one room beside the browser version

**PROPOSED: this is the smallest test that could change the decision.** Rebuild one search room and one story scene with moving mist or light in Godot. Run them on desktop and in a browser, beside the preview's own version, which we would wrap as a desktop app and also run in a browser.

**It needs Joff's permission, which he has not given.** That permission must also cover wrapping the preview and using its pictures. The request would also ask whether he is willing to judge the effects himself (`PROPOSED`). If he is not, we would agree another judge with him first. Install and build nothing for the test before then, and keep the test private.

**Keep it fair.** Use the same pictures, picture size, test laptop and browsers. Make one new light or mist effect in both versions from the same written brief, and record the hours spent on each version.

**Basic conditions, the same for both versions (`PROPOSED`):**

- Every click lands on the item the player points at.
- Movement shows no visible stutter on the test laptop, on desktop and in a browser.
- A screen reader can read the item list on desktop and in a browser. In a browser, Godot may use our added page layer.
- In a browser, the room is ready within 60 seconds at 10 megabits a second.

**Godot has a clear advantage (`PROPOSED`) if either of these is true:**

- Joff prefers its version of the new effect without knowing which is which. Show him the pair twice on the test laptop's desktop versions, in the opposite order the second time. It counts only if he picks Godot both times. Pure guessing would still give that result one time in four.
- He has no clear preference, meaning that he picks each version once or sees no difference, and the effect took at most half as long to make in Godot.

| Result | Then |
|---|---|
| Both versions meet every condition, and Godot has a clear advantage | Propose Godot, and run T1 to T5 on it |
| Both meet every condition, and Godot has no clear advantage | Propose the browser-made game, and run T1 to T5 on it. It has the smaller browser download and should need no added page layer |
| Only one version meets the conditions on desktop, and it also meets them in a browser | Propose that one, and run T1 to T5 on it |
| A version meets them on desktop but fails in a browser, or the result fits no other row | Report it. Joff chooses between a repair, a stated limit for the browser version and the other option |
| Neither version meets them on desktop | Repair and repeat, or look at Unity and Flutter again |

**The test would show whether Godot's advantages are real for BAKAS.** It would not prove a full game, phones, or whether the search is fun.

### Then test the leading option in full

Each test needs Joff's permission, as a separate request under [Q-018](../management/open-questions.md). A yes to the throwaway gameplay test in Q-004 does not cover them. One small throwaway project, built for desktop and for browsers, could cover all five. A browser-made game should need no added page layer for T1, but nobody has tried it with a screen reader. T4 compares its shot with the one-room test's Godot version. The limits are our proposals. Operating systems follow Joff's choice.

| Test | Question | Passes when | If it fails |
|---|---|---|---|
| **T1. Screen reader, keyboard and speech** (first of the five) | With the screen covered and only the keyboard, can someone turn on sound, start the game, change a setting, and hear the full list, one description, both hint steps, the trace request, a line of dialogue and the case file? Do it in Filipino and English, first with a screen reader, then with only the game reading aloud. With a screen reader, Filipino passes if the right text reaches it, because we know of no Filipino voice there. On desktop, use the system's screen readers. In a browser, use our added page layer, with NVDA and with VoiceOver if a Mac is supported, in a window and in full screen | Every step works in the desktop version and in each supported browser. Speech starts within half a second of a key press. The game's own reader and the screen reader do not talk over each other. The first clip plays right after "Turn on sound" | **On desktop:** redraw only on change, then test again. If it still fails, try the other of Godot and the browser-made game, unless it has already failed. After that, look at Unity, once its license is clear, or Flutter. **Only in a browser:** compare Godot with our page layer, the browser-made game and Flutter, leaving out any that has already failed, then Joff chooses between a move and a stated limit for the browser version |
| **T2. Scene and loading** | Does a full-size scene open quickly, move smoothly and look the same in both versions? | On the test laptop, a downloaded scene opens in under 2 seconds and zooms without visible stutter. There is no blur or banding (QT-44). At 10 megabits a second, the first scene is ready within 60 seconds. After an hour in a browser, memory is at most 70 MB above its level after ten minutes (our proposal, borrowed from the QA plan's growth limit). All of this holds on a 4 GB computer | Light loss, then GPU compression, then a smaller first download. If only memory fails, raise the least memory for the browser |
| **T3. Clicks** | Does a click always land where the picture shows it? Test in a window and full screen, at display scales of 100% to 200%, at browser zoom of 50% to 200%, after moving the window between two screens, and by touch on a touch laptop. In a browser, also press Escape in full screen, once when the game's button started it and once when the browser did | The drawn shape and its click area never differ by more than one screen pixel, and the square keeps its proposed size at every zoom. When the game's button started full screen, the Escape press that leaves it does nothing else in the game. For full screen started by the browser, record what happens. Neither loses progress | Correct the shared position function, or raise the scene's stored minimum width |
| **T4. Cutscene** | Is one motion comic shot with one mist or light effect practical to describe in data? Make the same shot in Godot's editor and compare. Also time the effect written only in code, as Flutter or a browser-made game would need | It looks the same on desktop and in a browser. Its timing can be changed without code. The still version works. Speech and subtitles stay together, also after the player leaves the browser tab and returns. It takes no more than twice as long as in the editor | Repair faults in the look, the still version, or speech and subtitles, then test again. If a fault remains, report it, and Joff chooses between a simpler shot and another option. If the shot cannot be timed without code, or takes more than twice as long as in the editor, make cutscenes in an engine's editor. That weakens Flutter and the browser-made game, so compare Godot and Unity again |
| **T5. Sudden close** | Does every finished action survive? An action that saves is finished once the player has seen or heard its result. On desktop, force the game to close. In each browser, close the tab while the browser keeps running, and also close the last window. Close right after a result shows, during the second after a find, and while a save is being written. Repeat in a private window, with storage blocked, and with the game open in two tabs. Record how often a working save takes longer than 0.1 seconds, one second and five seconds. Separately, end every process of each browser right after a result shows, as in QT-67 | In 50 closes of each kind, no finished action is lost (QT-22) and no save is damaged. Only storage that is blocked, full or unavailable excuses a loss, and only if the player was warned. Data that the browser deletes when a private window closes also needs only a warning. Slow saves are counted here, not passed or failed. The QA plan's 0.1-second limit for a click is a separate check. For ended browsers, report counts, not a pass | Change the save method. If a browser still loses a finished action when all of it is forced to close, what we promise there is `OPEN` and needs Joff's decision |

T2 needs a full-size test picture, and the preview's pictures are smaller. Joff has not approved making one ([Q-003](../management/open-questions.md)), so use a plain pattern or a photograph with clear rights.

**Fifty closes without a loss would not prove that loss is impossible.** The true rate could still be about 6%. Around 300 automated closes would bring that down to about 1%.

**T5 is a first look, not the full test.** In the [QA plan](../playtesting/qa-and-playtest-plan.md), QT-67 covers a crash or forced close of the whole browser, and QT-29 covers a loss of power. The [saving section](architecture-options.md#saving-in-a-browser) gives the evidence so far.

## What would change this recommendation

**Each row changes only what we propose next.** The engine stays `OPEN` until Joff decides, and every test needs his permission.

| If this happens | Then |
|---|---|
| The [one-room test](#start-with-one-room-beside-the-browser-version) gives a result | Its table says what we propose next, or what Joff would choose between |
| Joff does not want the one-room test | The engine stays `OPEN`. We would propose running T1 to T5 on the browser-made game first, if Joff permits them. T4 could not compare the shot with Godot's editor, and we would not know what Godot could add |
| The option we are testing fails T1 only in a browser, and Joff wants that version to work fully with a screen reader | Compare Godot with our page layer, the [browser-made game](#a-browser-made-game-is-godots-main-rival) and Flutter, leaving out any that has already failed. The one we propose must pass T1 and T4. With the browser-made game or Flutter, weaker effects tools are the price |
| The option we are testing still fails T2, T3 or T5 only in a browser, after the repairs in the test table | Report it. Joff chooses between more repair, a stated limit for the browser version and another option |
| Godot still fails T1, T2, T3 or T5 on desktop after the repairs in the test table | Propose testing the browser-made game next. If it has already failed, look at Unity, once its license is clear, or Flutter |
| T4 shows that shots cannot be timed without code, or take more than twice as long as in the editor | Make cutscenes in an engine's editor, and compare Godot and Unity again. That weakens the browser-made game and Flutter |
| The browser-made game still fails T1, T2, T3 or T5 on desktop after those repairs, or Joff finds its wrapper's size unacceptable | Propose testing Godot next. If it has already failed, look at Unity, once its license is clear, or Flutter |
| Unity confirms in writing that agents may work on terms we accept | Unity becomes a close rival. It would come first if cutscenes need an editor |
| Cutscenes become full animation (Q-015) | Compare Unity again, once its license is clear |
| Cutscenes become stills and dialogue only | The browser-made game and Flutter get stronger, because their main weakness matters less |
| T4 shows that the editor helps little | The browser-made game and Flutter get stronger |
| The web moves ahead of desktop, or becomes the only version | The browser-made game and Flutter get stronger. Compare them properly first |
| Godot adds browser screen reader support | Godot gets stronger |
| Mobile starts and the iPhone fault is still there | Repair Godot's library ourselves, delay iPhone, or accept the cost of moving |

**Cost of changing later:** the pictures, sound, text, level data and test cases would carry over, if we follow the [architecture proposal](architecture-options.md). Screens, drawing and cutscene playback would be rewritten. Switching after the slice is therefore much cheaper than switching after the first case.

## Mobile comes third: what we already know

This section keeps the earlier phone work as evidence for the mobile version. **It no longer decides the first engine choice.**

### The iPhone screen reader fault becomes a condition for the mobile release

- The [4.8 release notes][g-48] say screen reader support "comes to Android and iOS".
- The 4.8 [reference page][g-access] lists Android, Linux, macOS and Windows, without iPhone.
- The 4.8 source code contains the iPhone support, [merged on 27 Sep 2026][g-ios].
- A [detailed report from 12 Dec 2026][g-voiceover] says VoiceOver reaches only the window itself, not the buttons inside. It is open and marked "needs testing". The reporter saw the bug on a real iPhone. They also say a newer version of one bundled library fixes it, but showed that only in a simulator, where VoiceOver does not run.
- The original author [reported testing VoiceOver on a real iPhone][g-ios], with an earlier version of that library. The older version [already contained the rule][g-rule] blamed for the bug, so the version alone does not explain the difference. Treat the reports as conflicting until the phone tests.

**So the support exists and is reported not to work yet.** The fix looks small, but no Godot release includes it, and we have not reproduced the bug or the repair. On Android, an [open report][g-crash] describes a crash in the same new code, seen in Godot's Android editor. This code is about three months old.

**What this means now:** Godot has until the mobile version to fix this, and a repair is already reported in a newer library. Check it again before any iPhone work starts. If it is still broken then, the mobile version cannot ship on iPhone with Godot as it is.

**Filipino speech is missing on iPhone whichever engine we choose.** Apple does not list Filipino for VoiceOver, as the [accessibility page](../ui/accessibility.md#filipino-speech-on-iphone-is-a-gap) explains. Recorded speech is the one route that does not depend on the engine. At 64 kbps it takes about 0.5 MB a minute, so an hour in each of two languages adds about 58 MB. RB-09 should price the recording. We did not research a Filipino voice that could ship inside the game.

Apple lets an app [keep VoiceOver silent on a touch area][a-touch] that makes its own sound. This takes two settings: one passes touches straight to the app, and the other keeps VoiceOver quiet. In their source code, Godot 4.8 has only the first ([its touch setting][g-touch], [what that sets on iPhone][g-trait]). Flutter 3.50 has neither ([its iPhone settings][f-trait], [open request for the first][f-touch]). Unity 6.7 [documents the first][u-touch]; we found no sign of the second. Using both would need native code, which we have not tested. Apple shows this for piano keys. Touches go straight to the app, so it may not suit ordinary buttons.

### The engines on phones

| Need | Godot 4.8 | Flutter 3.50 | Unity 6.7 LTS |
|---|---|---|---|
| **Screen reader, Android** | New in 4.8, described as [initial support][g-android] | [Supported][f-a11y] | [Supported][u-a11y], by hand |
| **Screen reader, iPhone** | Added in 4.8, but [reported broken][g-voiceover] | [Supported][f-a11y], with [open bugs, such as this one][f-vo]; also untested by us | [Supported][u-a11y], by hand |
| **Phone's text size and reduced motion** | Reads [reduced motion on Android, not iPhone][g-display]. We found no text-size call | [Reads both][f-media] | Reads [text size, bold and captions][u-settings]. We found no reduced-motion call |
| **Read aloud without a screen reader** (AX-12) | [Built in][g-tts] for Android and iPhone | [Community package][f-tts] | Not confirmed; we found no built-in feature |
| **Smaller copies of pictures** | Can be stored in the file | Making them on the phone is [switched off for Adreno graphics chips][f-adreno], so they may have to ship with the art | Can be stored in the file |
| **One-time purchase (Q-020)** | [First-party Android add-on][g-billing]. The [iPhone add-on][g-storekit] is small and young | [Official package][f-iap] | Official package |
| **Oldest phones** | [Android 7][g-gradle], [iOS 15 by default][g-iosmin] | [Android 7, iOS 15][f-platforms] | [Android 8, iOS 16][u-req] |

We did not compare switch and voice control (AX-21).

### Phones report real millimeters unreliably

Our rules use millimeters, but phones report screen density unreliably. [Unity's manual][u-dpi] says Android's usual value is a rounded group, and that the more exact values are sometimes wrong. Example: the Galaxy A07 has about 262 pixels per inch. If it reported 320, a 9 mm square would come out at 11 mm. If it reported 240, it would be 8.2 mm.

**PROPOSED for mobile, in any engine:** keep a list of measured phones, and use the phone's own value for the rest. Android's 48-unit minimum does not solve this, because it depends on the same reported density. On an unlisted phone, a tap area can therefore be too small, or large enough to meet its neighbor. Scenes need some spare room, and phone test P3 measures how large the error is.

### Phone memory and store size

| Scene width | What it covers | Uncompressed | With smaller copies | Compressed for the GPU (ASTC 4×4) |
|---:|---|---:|---:|---:|
| 3,840 px | 2× on all three example phones | 33 MB | 44 MB | 11 MB |
| 4,320 px | 2× on the example tablet, in the preferred full-width layout (3,584 with a side column) | 42 MB | 56 MB | 14 MB |
| 5,760 px | 3× on the long phone | 75 MB | 100 MB | 25 MB |
| 6,480 px | 3× on the example tablet | 94 MB | 126 MB | 31 MB |

The heaviest moment is a scene handing over to a cutscene, while the trace's close view is still open. If a cutscene uses five full-screen layers of 2,640 × 1,485 pixels (our assumption), that is about 181 MB with a 4,320-pixel scene, or 251 MB with a 6,480-pixel one. That is 8% to 11% of Google's 2.25 GB limit for a 4 GB phone. A scene with a container view of the same size open needs about 112 or 252 MB, so the range stays the same. The engine, sound and system also use memory, and we have not measured them. Apple publishes no fixed limit that we found.

**Pictures wider than 4,096 pixels may need cutting into tiles.** Vulkan, one of Android's graphics systems, [guarantees only 4,096 pixels][vulkan] for one picture in its older versions, and 8,192 in version 1.4. A 3,840-pixel copy for phones fits either way. The tablet copy, and everything at 3× on a long phone, needs tiles unless every supported device accepts more.

**On phones, one case fits Google's install limit, but will probably trigger the 200 MB warning.** The main exception is explained below. The inputs are drafts or assumptions: 6 scenes at 4,320 × 2,430, which counts the two changed places, 28 newly drawn cutscene pieces and 6 close views of traces, all counted as full pictures of 2,640 × 1,485, 68 clear drawings of objects at 1,024 × 1,024, if Joff chooses them, and about 77 MB of sound. The sound is an hour of speech in each of two languages, plus about 20 MB for 10 minutes of music and 8 of ambience. Four small pictures of open containers in the scene are not counted. Container views are covered below. A cutscene piece can also be a pose or a changed part of a picture, which is usually smaller. As a high estimate, 30 full-size pieces, the number one early paper count suggests a case may need, all with transparency, would bring the last column to about 235, 445 and 707 MB. This assumes that transparency adds a third to the file size, except in GPU-compressed art. Both conclusions still hold at this high end. At the low end, the 21 pieces of the recommended cutscene option, stored with light loss, come to just under 200 MB before the engine is added, if they are counted with the clear drawings but without transparency or moving layers. Godot 4.8 adds about 26 MB, which takes this past 200 MB. We measured the compressed files for one 64-bit phone in the release app template, inside the [published export templates][g-files]: 23.9 MB of engine libraries and 1.9 MB of shared files. A finished game will differ, because add-ons and project files add to this, and leaving out unused engine parts reduces it. Splitting pictures into moving layers adds more: seven split pictures, the most that any [proposed cutscene option](../narrative/cutscenes/format-comparison.md#what-counts) allows (the recommended one allows two), would bring the high estimate to about 308, 591 and 999 MB, still under Google's 1.5 GB limit for one asset pack. This assumes four extra full-size layers for each split picture, all with transparency and smaller copies.

**The clear drawings are optional, and without them the warning is too close to call if art is stored with light loss.** Joff has not chosen ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)) between clear drawings and silhouettes for the [object descriptions](../design/game-design-document.md#names-and-language). The 68 drawings add about 36, 95 and 143 MB to the last column, so without them it would read about 175, 339 and 470 MB. We did not count silhouettes, which should be much smaller. The case still fits the install limit, and the two larger formats still pass 200 MB. With light loss and Godot added, the table's case comes to just over 200 MB, and the recommended cutscene option's 21 pieces, again without transparency or moving layers, to just under 190 MB.

**Container views would not change either conclusion, but they make the warning more likely.** A [container view](../design/gameplay/hidden-object-rules.md#the-container-view) is a separate picture of an open container, used only if its object would be hidden or too small in the scene. Players can zoom in it, so we count it at the scene's size, 4,320 × 2,430. If all four containers in a case needed one, they would add about 21, 56 and 84 MB to the last column. The highest estimate above would reach about 1,084 MB, still under the 1.5 GB limit. With light loss, Godot added and no clear drawings, the two totals above would rise to about 222 and 209 MB, so both would pass 200 MB. Views of 2,640 × 1,485 would add only about 8, 21 and 31 MB. They are sharp at 2× on the example phones but not on the example tablet.

| How the art is stored | Art alone | Art with all smaller copies | Copies and sound |
|---|---:|---:|---:|
| Light loss, assumed 3 bits a pixel | 100 MB | 134 MB | 211 MB |
| GPU-compressed, 8 bits a pixel | 268 MB | 357 MB | 434 MB |
| Lossless, assumed 12 bits a pixel | 401 MB | 535 MB | 612 MB |

The engine is not included. [Godot's importer][g-importer] saves the smaller copies in the file. Making them on the phone would avoid that, but may slow loading (P2). The table includes the 68 clear drawings. It leaves out transparency, extra motion layers and container views, which the text above it covers. It also leaves out object layers. If found objects leave the picture, 68 of them would add about 25, 50 and 100 MB at this scene size, by the [estimate above](#object-layers-add-little-if-they-are-cut-to-size). The case would still fit the install limit. With light loss, Godot added, and no clear drawings or container views, the two totals above would rise to about 226 and 213 MB, so both would pass 200 MB.

**Phone store rules apply to every engine:**

- **Google** requires new apps to [target Android 16][p-target]. Godot 4.8 and Flutter 3.50 do this by default, and Unity 6.7 installs the tools for it. Google allows [500 MB for the base module, 1.5 GB for one asset pack and 4 GB for everything delivered at install][p-size]. Players on mobile data see a warning above 200 MB. New [memory limits][p-memory] start on 15 Feb 2027. A developer account has a [one-time fee][p-fee].
- **Apple** requires [Xcode 26 or later][a-sdk], which runs only on a Mac. Membership has a [yearly fee][a-fee].

### Phone tests, when mobile gets its turn

Run these on the Galaxy A07 (4 GB) and the iPhone SE (3rd generation), as the QA plan proposed. They need their own permission.

| Test | Question | Passes when | If it fails |
|---|---|---|---|
| **P1. Screen reader** | The same path as T1, with VoiceOver and TalkBack, then with only the game reading aloud. Repeat offline and with the phone on silent. Record which voice reads each Filipino label and whether a recorded clip overlaps it. In Godot on iPhone, also check that no control VoiceOver can reach, including the scene picture, passes touches straight to the app. The [mouse filter "Pass"][g-pass] turns that on. If one does, change our setting, not the engine | Every step works on both phones, also offline. On silent, speech still plays once a screen reader or the game's reading aloud is on (PROPOSED) | Use the newer library in Godot, delay iPhone, or let only one of the two voices speak. If speech is missing only on silent, check the app's sound settings first |
| **P2. Scene** | Does a full-size scene open quickly and move smoothly? | Under 2 seconds on the A07, no visible stutter, blur or banding (QT-44), and under 2.25 GB of memory, the limit in the [QA plan](../playtesting/qa-and-playtest-plan.md#performance) | GPU compression and tiles, then another renderer |
| **P3. Taps** | Is a 9 mm area really 9 mm? | Its measured sides are within 1 mm on each phone, at 1× and full zoom | Extend the list of measured phones |
| **P4. Cutscene** | Does the T4 shot play smoothly? | No visible stutter on the A07 | Simplify the effect on phones |
| **P5. Sudden close** | Does progress survive when the phone closes the game? | In 50 forced closes, no finished action is lost (QT-22) | Change the save method |

## Left out of the comparison

These are judgments, without the same research. The [browser-made game](#a-browser-made-game-is-godots-main-rival) was in this list until 31 Dec 2026.

| Option | Why |
|---|---|
| Unreal Engine | Built for large 3D games. The accessibility page found its screen reader support experimental |
| Separate versions for each platform | The best access to each system's features, but every rule and cutscene is built and tested several times |

## What we could not verify

1. We ran no engine, and tested no game made with one. The rough private preview is one web page with no engine, so it says nothing about how an engine would perform. Agents have tested its current version by script: in Chromium at desktop and phone sizes, in a Linux build of WebKit at phone sizes only, and in Safari in an iPhone simulator, where touch was not proven. They did not run it in Firefox or in Safari on a Mac. The team has not tested it on a real phone or with a screen reader, and no player has tested it. Separately, the team made three limited checks, for architecture, accessibility and interface. Only one tested saving: it used a blank page to compare [ways of saving](architecture-options.md#saving-in-a-browser). None ran an engine or any part of BAKAS. All engine claims come from documentation, source code and issue reports. We measured only download sizes, from files that Godot, Flutter and Electron publish, and the size of the prototype's [object patches](#object-layers-add-little-if-they-are-cut-to-size). A finished game will differ.
2. We did not reproduce any reported fault or fix: the desktop screen reader lag, Flutter's desktop faults, the browser memory growth, the VoiceOver bug on iPhone or the Android crash.
3. Nobody has tried a page layer for screen readers with BAKAS. The only evidence that it can work is one small add-on and its author's own report.
4. Loading time, battery use and the memory of each engine are unknown. So is the size of a Unity browser build.
5. We could not check how Unity would apply its terms to our agents.
6. We did not test the purchase add-ons, or check how any engine works with a desktop store.
7. The bits per pixel, cutscene picture size, number of layers, minutes of speech and music, and size of fonts and screens are assumptions. Only rough prototype art and sound exist. We have [sizes for its object patches](#object-layers-add-little-if-they-are-cut-to-size) from one scene, and have not measured the rest.
8. We did not check picture size limits on real laptops, and we did not confirm the largest picture size on the A07 or the density it reports.
9. We did not check Apple's download size limits. Our search for speech in Unity was brief.
10. We did not research the browser-made game as fully as the three toolkits. We have not wrapped it as a desktop app, or checked its memory, smoothness, full screen, saving or stores there. The wrapper's size is Electron 45.8.3's own [download][w-electronfiles] for 64-bit Windows (159 MB), before the game is added. That is the compressed size, like Godot's 37 MB. For Linux it is 124 MB, and for newer Macs 121 MB. Electron 45 needs [macOS 13 or later][w-electronreadme]. Godot asks for the same on newer Macs, but [runs from macOS 11 on Intel Macs][g-sys]. Electron supports only its [latest three major versions][w-electronsupport] and releases one every eight weeks, so the wrapper would need regular updates.

## Sources

All opened on 27 Dec 2026, except Electron's pages, opened on 31 Dec 2026. The makers' own pages are strong evidence for what they claim to support, and weak evidence for how well it works. The Research Lead assigns `SRC-` numbers.

[g-48]: https://godotengine.org/releases/4.8/
[g-policy]: https://docs.godotengine.org/en/stable/about/release_policy.html
[g-license]: https://godotengine.org/license/
[g-stream]: https://docs.godotengine.org/en/stable/tutorials/rendering/texture_streaming.html
[g-access]: https://docs.godotengine.org/en/stable/classes/class_accessibilityserver.html
[g-display]: https://docs.godotengine.org/en/stable/classes/class_displayserver.html
[g-android]: https://github.com/godotengine/godot/pull/117785
[g-ios]: https://github.com/godotengine/godot/pull/119750
[g-voiceover]: https://github.com/godotengine/godot/issues/126385
[g-rule]: https://github.com/AccessKit/accesskit/blob/accesskit_ios-v0.1.0/platforms/ios/src/filters.rs
[g-touch]: https://github.com/godotengine/godot/blob/4.8-stable/drivers/accesskit/accessibility_server_accesskit.cpp#L1632-L1638
[g-pass]: https://github.com/godotengine/godot/blob/4.8-stable/scene/gui/control.cpp#L4728
[g-trait]: https://github.com/AccessKit/accesskit/blob/accesskit_ios-v0.2.1/adapters/ios/src/node.rs#L160-L162
[g-crash]: https://github.com/godotengine/godot/issues/126617
[g-tts]: https://docs.godotengine.org/en/stable/classes/class_displayserver.html#class-displayserver-method-tts-speak
[g-files]: https://github.com/godotengine/godot/releases/tag/4.8-stable
[g-importer]: https://github.com/godotengine/godot/blob/4.8-stable/editor/import/resource_importer_texture.cpp#L309-L352
[g-flush]: https://github.com/godotengine/godot/blob/4.8-stable/drivers/unix/file_access_unix.cpp#L329-L332
[g-gradle]: https://github.com/godotengine/godot/blob/4.8-stable/platform/android/java/app/config.gradle
[g-iosmin]: https://github.com/godotengine/godot/blob/4.8-stable/platform/ios/export/export_plugin.h#L44
[g-mono]: https://docs.godotengine.org/en/stable/classes/class_audioeffectstereoenhance.html
[g-i18n]: https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html
[g-cli]: https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html
[g-billing]: https://docs.godotengine.org/en/stable/tutorials/platform/android/android_in_app_purchases.html
[g-storekit]: https://github.com/godot-sdk-integrations/godot-storekit2
[f-new]: https://flutter.dev/blog/whats-new-in-flutter-3-50
[f-adreno]: https://github.com/flutter/flutter/issues/161283
[f-trait]: https://github.com/flutter/flutter/blob/3.50.0/engine/src/flutter/shell/platform/darwin/ios/framework/Source/SemanticsObject.mm#L890-L928
[f-touch]: https://github.com/flutter/flutter/issues/76149
[f-vo]: https://github.com/flutter/flutter/issues/198855
[f-tts]: https://pub.dev/packages/flutter_tts
[f-license]: https://github.com/flutter/flutter/blob/3.50.4/LICENSE
[f-platforms]: https://docs.flutter.dev/reference/supported-platforms
[f-a11y]: https://docs.flutter.dev/ui/accessibility/assistive-technologies
[f-media]: https://api.flutter.dev/flutter/widgets/MediaQueryData-class.html
[f-astc]: https://github.com/flutter/flutter/issues/148443
[f-flush]: https://api.flutter.dev/flutter/dart-io/File/writeAsBytes.html
[f-l10n]: https://docs.flutter.dev/ui/internationalization
[f-iap]: https://pub.dev/packages/in_app_purchase
[u-67]: https://unity.com/blog/unity-6.7-lts-is-now-available
[u-price]: https://unity.com/products
[u-terms]: https://unity.com/legal/editor-terms-of-service/software
[u-tos]: https://unity.com/legal/terms-of-service
[u-req]: https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements
[u-a11y]: https://docs.unity.com/en-us/engine/6000.7/manual/accessibility/module-intro
[u-touch]: https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/accessibilitynode/allowsdirectinteraction
[u-settings]: https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/accessibilitysettings
[u-dpi]: https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/screen/dpi
[u-timeline]: https://docs.unity3d.com/Packages/com.unity.timeline@1.8/manual/index.html
[u-loc]: https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html
[p-target]: https://developer.android.com/google/play/requirements/target-sdk
[p-size]: https://support.google.com/googleplay/android-developer/answer/9859372?hl=en
[p-memory]: https://support.google.com/googleplay/android-developer/answer/18852573?hl=en
[p-fee]: https://support.google.com/googleplay/android-developer/answer/6112435?hl=en
[a-sdk]: https://developer.apple.com/support/upcoming-requirements/
[a-touch]: https://developer.apple.com/videos/play/wwdc2023/10036
[a-fee]: https://developer.apple.com/programs/whats-included/
[vulkan]: https://github.com/KhronosGroup/Vulkan-Docs/blob/main/chapters/limits.adoc
[g-render]: https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html
[g-desktopa11y]: https://github.com/godotengine/godot/pull/76829
[g-nvda]: https://github.com/godotengine/godot/issues/126153
[g-macvo]: https://github.com/godotengine/godot/issues/120211
[g-win]: https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_windows.html
[g-mac]: https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_macos.html
[g-sys]: https://docs.godotengine.org/en/stable/about/system_requirements.html
[g-web]: https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html
[g-websrc]: https://github.com/godotengine/godot/tree/4.8-stable/platform/web
[g-shell]: https://docs.godotengine.org/en/stable/tutorials/platform/web/customizing_html5_shell.html
[g-aria]: https://github.com/btzr-io/godot-aria
[g-sample]: https://github.com/godotengine/godot/blob/4.8-stable/platform/web/audio_driver_web.cpp
[g-leak]: https://github.com/godotengine/godot/issues/123134
[g-mp3]: https://docs.godotengine.org/en/stable/classes/class_audiostreammp3.html
[f-hint]: https://github.com/flutter/flutter/issues/192782
[f-nvda]: https://github.com/flutter/flutter/issues/192781
[f-window]: https://pub.dev/packages/window_manager
[f-winset]: https://docs.flutter.dev/platform-integration/windows/setup
[f-macset]: https://docs.flutter.dev/platform-integration/macos/setup
[f-weba11y]: https://docs.flutter.dev/ui/accessibility/web-accessibility
[f-webfaq]: https://docs.flutter.dev/platform-integration/web/faq
[f-init]: https://docs.flutter.dev/platform-integration/web/initialization
[f-prefs]: https://pub.dev/packages/shared_preferences
[u-reader]: https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/accessibility/assistivesupport/isscreenreaderenabled
[u-browser]: https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/webgl/intro/browsercompatibility
[u-webmem]: https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/webgl/develop/class-player-settings-web-gl
[u-webaudio]: https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/webgl/develop/audio
[u-template]: https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/webgl/building-distribution/templates
[u-persist]: https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/application/persistentdatapath
[w-autoplay]: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
[w-webgl]: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
[w-electron]: https://www.electronjs.org/docs/latest/
[w-electronfiles]: https://github.com/electron/electron/releases/tag/v45.8.3
[w-electronreadme]: https://github.com/electron/electron/blob/v45.8.3/README.md#platform-support
[w-electronsupport]: https://github.com/electron/electron/blob/v45.8.3/docs/tutorial/electron-timelines.md
