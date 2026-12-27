# Which engine should BAKAS use? (RB-08)

**Owner:** Technical Architect · Topic 18 · Pre-production, 27 Dec 2026 · **PROPOSED.** Passed independent review by a Software Engineer agent on 27 Dec 2026, with minor fixes applied. The container view text was added after that review and passed an independent design review, not an engineering one. Joff has not approved an engine or this structure.

**PROPOSED: plan around Godot 4.8, and confirm it with a small phone test before anyone builds the slice.** It is free, it lets us arrange light and effects in a visual editor, and its license puts no limit on how our agents work. Its lead over Flutter is narrow. **Its weak point is serious: in the current release, an open bug report says the iPhone screen reader cannot reach any button.** If screen reader support is not proven on real phones, we would recommend Flutter instead, provided Flutter passes the same test.

This page informs Q-008 (platforms) and Q-018 (engine) in [Open Questions](../management/open-questions.md). Joff decides both. [Architecture options](architecture-options.md) covers how the game would be built, and keeps the content usable in any of these engines. Nothing here approves a prototype, purchase, account or code.

## The choice

| | Godot 4.8 (recommended) | Flutter 3.50 (strongest alternative) | Unity 6.7 LTS |
|---|---|---|---|
| What it is | Free game engine with a visual editor | Free app toolkit from Google | Commercial game engine |
| Best at | Layered 2D art, light and effects | Text, settings and screen readers | Cutscene and content tools, long support |
| Main weakness | iPhone screen reader is reported broken | No visual editor for effects; sound and speech come from community packages | Unclear license terms for a team of AI agents |
| Choose it if | The phone tests pass | Godot fails the screen reader test and Flutter passes it. Simple cutscenes also favor it | Cutscenes become full animation, and Unity confirms the license in writing |

**All three can show the art equally sharply.** By our calculation, a scene held in memory without compression uses 2% to 6% of Google's memory limit, depending on the zoom we choose, so none of them forces us to lower picture quality. The engines differ in tools, accessibility and license.

**Why Godot, given that art comes first (D-035):** light, mist and particles can be arranged and previewed in an editor. In Flutter we would write them in code. The advantage is smaller for shot timing, because our architecture describes shots in data and needs its own player and preview in any engine. Test T4 shows how much the editor helps. Between Godot and Unity, the deciding point is our unconfirmed reading of Unity's license.

## What the engine has to do

These come from drafts that Joff has not approved. If a draft changes, check the row again.

| Need | Source |
|---|---|
| Show a 16:9 picture, sharp at 2× and perhaps 3× zoom | [Rules](../design/gameplay/hidden-object-rules.md#requirements-for-every-scene); [AX-03](../ui/accessibility.md#sharp-zoom-needs-larger-pictures) |
| Accept a tap on the visible shape, or within a 9 mm square that keeps its size at every zoom | [Rules 2](../design/gameplay/hidden-object-rules.md#2-a-tap-has-one-result) |
| Add a level, case or cutscene as data, with no new code | [Master prompt §20](../management/master-prompt.md) |
| Play stills, layered motion and dialogue, each with a still version for reduced motion | D-026; AX-27 |
| Lose nothing when the phone closes the game | [QT-22](../playtesting/qa-and-playtest-plan.md#progression-and-saves) |
| Filipino and English, with text that grows to 200% | Q-009; AX-08 |
| Read everything aloud, and work with the phone's screen reader | AX-12, AX-21 |
| Stay under 2.25 GB on a 4 GB Android phone | [QA plan](../playtesting/qa-and-playtest-plan.md#performance) |
| Let a program check every scene | QT-04, QT-05 |

## The engines on the same needs

| Need | Godot 4.8 | Flutter 3.50 | Unity 6.7 LTS |
|---|---|---|---|
| **Zoomable art** | Good. Pictures can stay lossless. Its new texture streaming [works only for 3D][g-stream], so it will not help us | Good. Pictures are held uncompressed; [GPU-compressed formats are an open request][f-astc]. Making smaller copies on the phone is [switched off for Adreno graphics chips][f-adreno], so those copies may have to ship with the art | Good. The widest choice of compression |
| **Tap accuracy** | Equal. We write the tap test ourselves. All three need help with [real millimeters](#taps-millimeters-are-the-hard-part) | Equal, and needs a small native add-on to read screen density | Equal. [Its own manual warns][u-dpi] that Android density values can be wrong |
| **Levels and cases as data** | Good. Project files are text, so reviews can show changes | Good. Everything is code and data | Good. Scene files are harder to review as text (our judgment) |
| **Cutscenes** | Good for effects, with a visual editor for animation, particles and light. Shot timing and preview tools must be built in any engine under our proposal | Weak for effects, with no visual editor. The same timing and preview tools must be built | Best if we use its own editor. [Timeline][u-timeline] is made for this |
| **Save and resume** | Good. Its `flush` [does not force data to the disk][g-flush], so we keep two copies | Good. Can [flush to the file system][f-flush] | Good. We write the save code |
| **Filipino and English** | Built in, with [plurals and language-specific files][g-i18n] | [Built in][f-l10n] | [Official package][u-loc], with a test mode for long text |
| **Screen reader, Android** | New in 4.8, described as [initial support][g-android] | [Supported][f-a11y]. Standard controls describe themselves | [Supported][u-a11y]. We describe every control by hand |
| **Screen reader, iPhone** | Added in 4.8, but [reported broken][g-voiceover] | [Supported][f-a11y], with [open bugs, such as this one][f-vo]; also untested by us | [Supported][u-a11y], by hand |
| **Read aloud without a screen reader** (AX-12) | [Built in][g-tts] for Android and iPhone | [Community package][f-tts] | Not confirmed; we found no built-in feature |
| **Phone's text size and reduced motion** | Reads [reduced motion on Android, not iPhone][g-display]. We found no text-size call. Needs a small add-on | [Reads both][f-media] | Reads [text size, bold and captions][u-settings]. We found no reduced-motion call |
| **Sound** | Built-in mixer with volume groups. One effect can [turn stereo into mono][g-mono] | Community packages | Built-in mixer |
| **Automatic checks on Linux** | Yes, [without a screen][g-cli] | Yes, with its own test tools | Yes, but see the license |
| **One-time purchase (Q-020)** | [First-party Android add-on][g-billing]. The [iPhone add-on][g-storekit] is small and young | [Official package][f-iap] | Official package |
| **PC version later** | Windows, Mac and Linux | [Windows, Mac and Linux][f-platforms] | Windows, Mac and Linux |

"Good" and "weak" are our judgment from documentation. We have run none of these engines for this comparison. We did not compare switch and voice control (AX-21).

### Taps: millimeters are the hard part

Our rules use millimeters, but phones report screen density unreliably. Unity's manual says Android's usual value is a rounded group, and that the more exact values are sometimes wrong. Example: the Galaxy A07 has about 262 pixels per inch. If it reported 320, a 9 mm square would come out at 11 mm. If it reported 240, it would be 8.2 mm.

**PROPOSED, for any engine:** keep a list of measured phones, and use the phone's own value for the rest. Android's 48-unit minimum does not solve this, because it depends on the same reported density. On an unlisted phone, a tap area can therefore be too small, or large enough to meet its neighbor. Scenes need some spare room, and test T3 measures how large the error is.

### Screen readers: Godot's documents disagree

- The [4.8 release notes][g-48] say screen reader support "comes to Android and iOS".
- The 4.8 [reference page][g-access] lists Android, Linux, macOS and Windows, without iPhone.
- The 4.8 source code contains the iPhone support, [merged on 27 Sep 2026][g-ios].
- A [detailed report from 12 Dec 2026][g-voiceover] says VoiceOver reaches only the window itself, not the buttons inside. It is open and marked "needs testing". The reporter saw the bug on a real iPhone. They also say a newer version of one bundled library fixes it, but showed that only in a simulator, where VoiceOver does not run.
- The original author [reported testing VoiceOver on a real iPhone][g-ios], with an earlier version of that library. The older version [already contained the rule][g-rule] blamed for the bug, so the version alone does not explain the difference. Treat the reports as conflicting until T1.

**So the support exists and is reported not to work yet.** The fix looks small, but no Godot release includes it, and we have not reproduced the bug or the repair. On Android, an [open report][g-crash] describes a crash in the same new code, seen in Godot's Android editor. This code is about three months old.

**Filipino speech is missing on iPhone whichever engine we choose.** Apple does not list Filipino for VoiceOver, as the [accessibility page](../ui/accessibility.md#filipino-speech-on-iphone-is-a-gap) explains. Recorded speech is the one route that does not depend on the engine. At 64 kbps it takes about 0.5 MB a minute, so an hour in each of two languages adds about 58 MB. RB-09 should price the recording. We did not research a Filipino voice that could ship inside the game.

Apple lets an app [keep VoiceOver silent on a touch area][a-touch] that makes its own sound. This takes two settings: one passes touches straight to the app, and the other keeps VoiceOver quiet. In their source code, Godot 4.8 has only the first ([its touch setting][g-touch], [what that sets on iPhone][g-trait]). Flutter 3.50 has neither ([its iPhone settings][f-trait], [open request for the first][f-touch]). Unity 6.7 [documents the first][u-touch]; we found no sign of the second. Using both would need native code, which we have not tested. Apple shows this for piano keys. Touches go straight to the app, so it may not suit ordinary buttons.

## License, price and support

Public sources only, read on 27 Dec 2026. Store and license terms change, so check them again before deciding.

| | Godot | Flutter | Unity |
|---|---|---|---|
| License | [MIT][g-license] | [BSD][f-license] | [Commercial terms][u-terms], updated 16 Nov 2026 |
| Price | Free, no royalty | Free, no royalty | Personal is free below a yearly limit on revenue and funding. Pro is a [paid yearly plan for each seat][u-price] |
| Current version | 4.8, 10 Dec 2026 | 3.50, [11 Nov 2026][f-new] | [6.7 LTS][u-67], 9 Dec 2026 |
| Support | [No long-term version][g-policy]. Each is supported at least until the next one gets its first patch. Two or three releases a year | Four releases in 2026. We found no long-term version | Two years of fixes for 6.7. Unity 7 is due in early 2027 |
| Oldest phones | [Android 7][g-gradle], [iOS 15 by default][g-iosmin] | [Android 7, iOS 15][f-platforms] | [Android 8, iOS 16][u-req] |

**Unity's terms are unclear for this team.** Agents do our building and testing.

- The [general terms][u-tos] allow agents that we operate ourselves to use Unity through its command line tool. Unity's [6.7 announcement][u-67] promotes this.
- The [software terms][u-terms] put automated work without the editor window, including tests and "tasks performed by AI agents", under a separate Build Server subscription.
- Build Server cannot be used with the free Personal tier.

The open question is automated work without the editor window, which is how our agents usually run. We read the terms to mean this needs Build Server and a paid tier, even with no income. We found no public Build Server price. This is our reading, not legal advice. **Get a written answer from Unity before choosing it.**

**Store rules apply to every engine:**

- **Google** requires new apps to [target Android 16][p-target]. Godot 4.8 and Flutter 3.50 do this by default, and Unity 6.7 installs the tools for it. Google allows [500 MB for the base module, 1.5 GB for one asset pack and 4 GB for everything delivered at install][p-size]. Players on mobile data see a warning above 200 MB. New [memory limits][p-memory] start on 15 Feb 2027. A developer account has a [one-time fee][p-fee].
- **Apple** requires [Xcode 26 or later][a-sdk], which runs only on a Mac. Membership has a [yearly fee][a-fee].

## Memory and download size

**Uncompressed art fits, so do not trade picture quality for memory.** Memory is width × height × 4 bytes. Smaller copies for the zoomed-out view add a third.

| Scene width | What it covers | Uncompressed | With smaller copies | Compressed for the GPU (ASTC 4×4) |
|---:|---|---:|---:|---:|
| 3,840 px | 2× on all three example phones | 33 MB | 44 MB | 11 MB |
| 4,320 px | 2× on the example tablet, in the preferred full-width layout (3,584 with a side column) | 42 MB | 56 MB | 14 MB |
| 5,760 px | 3× on the long phone | 75 MB | 100 MB | 25 MB |
| 6,480 px | 3× on the example tablet | 94 MB | 126 MB | 31 MB |

The heaviest moment is a scene handing over to a cutscene, while the trace's close view is still open. If a cutscene uses five full-screen layers of 2,640 × 1,485 pixels (our assumption), that is about 181 MB with a 4,320-pixel scene, or 251 MB with a 6,480-pixel one. That is 8% to 11% of Google's 2.25 GB limit for a 4 GB phone. A scene with a container view of the same size open needs about 112 or 252 MB, so the range stays the same. The engine, sound and system also use memory, and we have not measured them. Apple publishes no fixed limit that we found.

**Pictures wider than 4,096 pixels may need cutting into tiles.** Vulkan, one of Android's graphics systems, [guarantees only 4,096 pixels][vulkan] for one picture in its older versions, and 8,192 in version 1.4. A 3,840-pixel copy for phones fits either way. The tablet copy, and everything at 3× on a long phone, needs tiles unless every supported device accepts more.

**One case fits Google's install limit, but will probably trigger the 200 MB warning.** The main exception is explained below. The inputs are drafts or assumptions: 6 scenes at 4,320 × 2,430, which counts the two changed places, 28 newly drawn cutscene pieces and 6 close views of traces, all counted as full pictures of 2,640 × 1,485, 68 clear drawings of objects at 1,024 × 1,024, if Joff chooses them, and about 77 MB of sound. The sound is an hour of speech in each of two languages, plus about 20 MB for 10 minutes of music and 8 of ambience. Four small pictures of open containers in the scene are not counted. Container views are covered below. A cutscene piece can also be a pose or a changed part of a picture, which is usually smaller. As a high estimate, 30 full-size pieces, the number one early paper count suggests a case may need, all with transparency, would bring the last column to about 235, 445 and 707 MB. This assumes that transparency adds a third to the file size, except in GPU-compressed art. Both conclusions still hold at this high end. At the low end, the 21 pieces of the recommended cutscene option, stored with light loss, come to just under 200 MB before the engine is added, if they are counted with the clear drawings but without transparency or moving layers. Godot 4.8 adds about 26 MB, which takes this past 200 MB. We measured the compressed files for one 64-bit phone in the release app template, inside the [published export templates][g-files]: 23.9 MB of engine libraries and 1.9 MB of shared files. A finished game will differ, because add-ons and project files add to this, and leaving out unused engine parts reduces it. Splitting pictures into moving layers adds more: seven split pictures, the most that any [proposed cutscene option](../narrative/cutscenes/format-comparison.md#what-counts) allows (the recommended one allows two), would bring the high estimate to about 308, 591 and 999 MB, still under Google's 1.5 GB limit for one asset pack. This assumes four extra full-size layers for each split picture, all with transparency and smaller copies.

**The clear drawings are optional, and without them the warning is too close to call if art is stored with light loss.** Joff has not chosen ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)) between clear drawings and silhouettes for the [object descriptions](../design/game-design-document.md#names-and-language). The 68 drawings add about 36, 95 and 143 MB to the last column, so without them it would read about 175, 339 and 470 MB. We did not count silhouettes, which should be much smaller. The case still fits the install limit, and the two larger formats still pass 200 MB. With light loss and Godot added, the table's case comes to just over 200 MB, and the recommended cutscene option's 21 pieces, again without transparency or moving layers, to just under 190 MB.

**Container views would not change either conclusion, but they make the warning more likely.** A [container view](../design/gameplay/hidden-object-rules.md#the-container-view) is a separate picture of an open container, used only if its object would be hidden or too small in the scene. Players can zoom in it, so we count it at the scene's size, 4,320 × 2,430. If all four containers in a case needed one, they would add about 21, 56 and 84 MB to the last column. The highest estimate above would reach about 1,084 MB, still under the 1.5 GB limit. With light loss, Godot added and no clear drawings, the two totals above would rise to about 222 and 209 MB, so both would pass 200 MB. Views of 2,640 × 1,485 would add only about 8, 21 and 31 MB. They are sharp at 2× on the example phones but not on the example tablet.

| How the art is stored | Art alone | Art with all smaller copies | Copies and sound |
|---|---:|---:|---:|
| Light loss, assumed 3 bits a pixel | 100 MB | 134 MB | 211 MB |
| GPU-compressed, 8 bits a pixel | 268 MB | 357 MB | 434 MB |
| Lossless, assumed 12 bits a pixel | 401 MB | 535 MB | 612 MB |

The engine is not included. [Godot's importer][g-importer] saves the smaller copies in the file. Making them on the phone would avoid that, but may slow loading (T2). The table includes the 68 clear drawings. It leaves out transparency, extra motion layers and container views, which the text above it covers.

## Platforms (Q-008)

**PROPOSED:** Android phones first, iPhones at the same launch, a tablet layout, and a PC version kept possible. This follows the [player research](../research/players-and-platforms.md#what-this-means-for-bakas). All three engines support it, so the platform choice does not pick the engine.

- **Strongest alternative:** PC first. Scenes could be wider and denser, but it reaches far fewer Filipino players.
- **Android only at launch** would postpone the iPhone screen reader problem and the need for a Mac. It would also leave out iPhone users, who make 12.5% of phone web traffic in the Philippines.

**Test on** the Galaxy A07 (4 GB) and the iPhone SE (3rd generation), as the QA plan proposes. Set the oldest supported Android and iOS versions after that test.

## What only a prototype can answer

Each needs real phones and Joff's permission, as a separate request under [Q-018](../management/open-questions.md). A yes to the throwaway gameplay test in Q-004 does not cover these tests. One small throwaway app could cover all five. The limits are our proposals.

| Test | Question | Passes when | If it fails |
|---|---|---|---|
| **T1. Screen reader** (first) | With the screen covered, can someone start the game, change a setting, and hear the full list, one description, both hint steps, the trace request, a line of dialogue and the case file? Test Filipino and English, including recorded Filipino on iPhone. With VoiceOver on, record which voice reads each Filipino label and whether a recorded clip overlaps it. In Godot on iPhone, also check that no control VoiceOver can reach, including the scene picture, passes touches straight to the app. The [mouse filter "Pass"][g-pass] turns that on. If one does, change our setting, not the engine. Repeat every step offline, then again with the phone on silent | Every step works on both phones, first with VoiceOver or TalkBack on, then with only the game reading aloud. It also works offline. On silent, speech still plays once a screen reader or the game's reading aloud is on (PROPOSED) | Repeat T1 in Flutter. If that passes, recommend Flutter to Joff. If both fail, test Unity once its license is clear. If only iPhone fails, Joff could also choose to delay iPhone. A failure with only the game reading aloud counts against the engine only if the engine's speech feature caused it. If the only failure is a clip and VoiceOver talking over each other, do not change engine for that, because Godot and Flutter share this gap. Try native code, or let only one of them speak. If speech is missing only on silent, check the app's sound settings first |
| **T2. Scene** | Does a full-size scene open quickly and move smoothly? | It opens in under 2 seconds on the A07, zooms without visible stutter, and shows no blur or banding (QT-44) | Try GPU compression and tiles, then another renderer |
| **T3. Taps** | Is a 9 mm area really 9 mm? | Its measured sides are within 1 mm on each phone, at 1× and full zoom | Extend the list of measured phones |
| **T4. Cutscene** | Is one motion comic shot with one mist or light effect practical to describe in data? Make the same shot in Godot's editor and compare. Also time the effect written only in code, as Flutter would need | Its timing can be changed without code, the still version works, and it takes no more than twice as long as in the editor | Make cutscenes in the engine's editor. That weakens Flutter, so compare Godot and Unity again |
| **T5. Sudden close** | Does progress survive? | Nothing older than the last action is lost in 50 forced closes | Change the save method |

T2 needs a test picture. Joff has not approved making one ([Q-003](../management/open-questions.md)), so use a plain pattern or a photograph with clear rights.

## What would change this recommendation

| If this happens | Then |
|---|---|
| Godot fails T1, even with the newer library | Flutter, if it passes T1 |
| T4 shows that the editor helps little | Flutter gets stronger |
| A Godot release includes the library fix and passes T1 on both phones | Godot gets stronger |
| Joff drops iPhone from launch | Godot gets stronger |
| Cutscenes become full animation (Q-015) | Compare Unity again, once its license is clear |
| Cutscenes become stills and dialogue only | Flutter gets stronger, because its main weakness matters less |
| Unity confirms in writing that agents may work on terms we accept | Unity becomes a close rival. It would come first if cutscenes need an editor, or if both other engines fail T1 |
| PC comes first | Godot or Unity over Flutter |

**Cost of changing later:** the pictures, sound, text, level data and test cases would carry over, if we follow the [architecture proposal](architecture-options.md). Screens, drawing and cutscene playback would be rewritten. Switching after the slice is therefore much cheaper than switching after the first case.

## Left out of the comparison

These are judgments, without the same research.

| Option | Why |
|---|---|
| Unreal Engine | Built for large 3D games. The accessibility page found its screen reader support experimental, with no mention of Android |
| Separate Android and iPhone apps | The best access to each phone's features, but every rule and cutscene is built and tested twice |
| A web game inside an app | Good text and screen reader support, but another layer between the art and the phone's memory limits |

## What we could not verify

1. We ran no engine and tested no phone. All engine claims come from documentation, source code and issue reports, except Godot's download size, which we measured from its published files. We built no app, and did not measure Flutter or Unity.
2. We did not reproduce the VoiceOver bug or its reported fix, the Android crash, or any engine's screen reader support.
3. Loading time, battery use and the memory of each engine are unknown.
4. We could not check how Unity would apply its terms to our agents.
5. We did not test the purchase add-ons, or check whether a Flutter PC game works well with Steam.
6. The bits per pixel, cutscene picture size, number of layers, an hour of speech in each language and about 20 MB of other sound are assumptions. No BAKAS art or sound exists to measure.
7. We did not confirm the largest picture size on the A07 or the density it reports.
8. We did not check Apple's download size limits. Our search for speech in Unity was brief.

## Sources

All opened on 27 Dec 2026. The makers' own pages are strong evidence for what they claim to support, and weak evidence for how well it works. The Research Lead assigns `SRC-` numbers.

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
