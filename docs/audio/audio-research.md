# What should players hear while they search?

Audio and Sound Designer · Stage 4, RB-09 · Topic 15 · [Q-017](../management/open-questions.md) · 29 Dec 2026 · `PROPOSED`. The earlier desktop and D-039 revisions passed review. The D-041 revision passed independent review with minor fixes, which are included. The [rules 0.31](../design/gameplay/hidden-object-rules.md#6-the-trace) audio changes passed the Game Design Expert's joint review without fixes. The Expert checked the added words, seconds and kilobytes, but not the earlier clip totals. The compact message clarification came after review. The finished game's audio direction remains `OPEN`.

**APPROVED ([D-039](../management/decision-register.md#d-039-make-it-feel-scary-like-mystery-case-files)): BAKAS must feel scary.** Mystery Case Files is the reference for that feeling. The sounds, music and timing must be original.

**APPROVED for the rough prototype only ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)):** eerie background music and a sound when a found item leaves the picture. Whether either requirement carries into the finished game is **OPEN**.

**PROPOSED for Stage 5: try B first.** Let quiet, uneasy music carry the search through long gaps between discoveries. Leave stretches where the place takes over. For example, after dark, rain ticks overhead. A timber creaks with each gust. The wind dies away. After a pause the timber creaks again. Let the player hear that last creak clearly even with music enabled.

**In play (PROPOSED):** keep the search unsettling between discoveries. A find makes a pencil tick; a wrong tap makes a dull touch. Give the trace, the discovery that changes what the player knows, its own quiet sound. The pictures and text must carry the dread and the whole mystery with sound off.

Acting means performed characters. A reader speaks the game's text for players who need it. We recommend a reader and no acting.

The [confirmed direction](../management/decision-register.md) (D-001–007) puts hidden objects first and carries Philippine folklore and story across levels, cutscenes and episodes. **PROPOSED:** Keep feedback recognizable across cases; change the surroundings with the art.

**APPROVED (D-037):** desktop first, web second, mobile third. **OPEN:** release order, operating systems, stores, dates, budget, web scope, supported phones, year and town (Q-005), languages (Q-009), audio and engine. Late-1990s rural Central Visayas, Filipino and English text and Godot 4.8 are comparison assumptions. The original research used no audio samples. A later browser check measured prototype output only. No rights are cleared and no listening test with players has established the effect.

**PROPOSED:** share the picture and sound between desktop and web. Keep separate recordings of each layer for closer mobile views or shorter lists later. This may mean new hints, counts and sound perspectives. Fitting phones first would save revisions but constrain desktop art. Delaying mobile risks reaching fewer Filipino players: [RB-01](../research/players-and-platforms.md) reports 95% for phones versus 28–49% for PC in two surveys, not a forecast for this game.

## Two directions for the same pictures

| PROPOSED direction | Search and silence | Cutscenes and tradeoff |
|---|---|---|
| A. Listen to the place | Establish a familiar pattern, break it once, then let the player listen for its return. Vary the gaps. No search music. Let one expected layer fade out at the trace explanation, never at an ordinary find or early trace tap. Keep a faint background and bring the layer back slowly. | Carry the surroundings across the cut. A short original acoustic phrase returns changed after search. A predictable loop can turn dread into waiting for the next effect. **OPEN:** what makes the music recognizably BAKAS. Propose instruments only after a cultural check. |
| B. Follow a musical thread (recommended for testing) | Keep A’s place sounds. Let short, widely spaced variations on the cutscene music enter and recede independently of player progress. Leave the music out of hints and the trace explanation. | A returning phrase can connect the search to the cutscenes. It needs more variations and can mask a voice or teach players to expect a scare every time it starts. |

**Why test B first:** it follows the prototype’s requested mood without needing more suspicious noises that players might mistake for clues. Keep music separately adjustable. The place must still work alone. On a return visit, keep the same room sound and the same material sounds for recurring objects. Change distance, weather or muffling only when the picture or story accounts for it. By [untested estimates](../design/gameplay/level-progression.md), one level takes experienced players about 3.5 to 5 minutes and newcomers 8 to 12, so either direction must stay comfortable for at least 12 minutes.

**PROPOSED test, only if later authorized:** compare A and B at matched speech levels over the same long search and a revisit. Ask when players felt afraid between events, what they thought a sound meant and whether it made them search a particular spot. Check for missed words, fatigue and predictable repeats. Repeat muted. Prefer A if it sustains dread equally well or if B repeatedly obscures speech, distracts from finds or tires listeners. If both fail, revise the scene. Neither direction treats a region, a belief or ordinary rural life as a warning sound.

**PROPOSED music review:** keep the source and authorship record. Listen to the full score alone and in play, including both sides of each repeat. Ask independent listeners separately whether they recognize a particular tune and where. Hold a flagged phrase for review before reuse. A familiar instrument or mood alone does not identify a melody. A negative recognition check cannot establish rights.

## Decisions reserved for Joff

1. **Q-017:** choose A or B and how much acting to include for the finished game. We recommend testing B with no character acting. B adds an estimated two or three short musical variations for search in the first playable level.
2. **Q-005/009:** choose the community, period and languages before casting. We recommend recorded coverage for all text wherever players cannot rely on their own reader. The accessibility page [proposes](../ui/accessibility.md#filipino-speech-is-a-gap-on-most-devices) that no version in Filipino is released, on any platform, until the game can read its Filipino text aloud. Only Joff can accept a gap in reading aloud.
3. **Sources and Q-027:** we recommend local recordings for places, effects with verified reuse rights and original music written for the cutscenes and, if B is chosen, the search. Decide separately what may appear in the public repository. Approving a direction does not authorize recording, generation, spending, outreach, asset publication or implementation.

## What could make those sounds?

**PROPOSED listening hypotheses, low confidence on timing.** The [period study](../research/period-references.md) and [forest study](../research/forest-test-references.md) document materials, not historical recordings. Their source IDs refer to the [registry](../research/source-registry.md). Day and night are alternatives, not a requirement for two versions of every place.

| Place and evidence | Day, near to far | Night, near to far |
|---|---|---|
| Rural home, Central Visayas. Firewood use in 1989, about nine years early and from a small regional sample (SRC-153); regional roof materials in 2000 (SRC-071). | A pot settles over a wood fire; wind brushes the roof edge. | A fire dies down if cooking continued; rain beyond the room only in wet weather. Soften drops on thatch; use sharper taps only on visible sheet metal. |
| Village road. National paving figures, 1999 (SRC-076). Maribojoc, Bohol, regulated tricycles in 1993 (SRC-147). The only Bohol tricycle photos in the study are from about 1970 (SRC-091) and 2006, eight years late (SRC-087). | Loose grit under tires, a motorcycle with sidecar passing farther off. | One distant engine fades; tires hiss if the road is wet. Use it only when a scene calls for it, not as the standing night sound. Verify local vehicle, surface and hour. |
| Sari-sari store. Panglao, Bohol, Jan 2002 (SRC-082), later than the assumption. | A hanging packet rustles behind the metal grille; a bench shifts outside if someone is sitting there. | If closed, drop the handling sounds. A little wind in nearby plants. Rain falls close overhead on the metal roof and awning, only if the picture shows it. Opening hours unknown. |
| Forest. Bilar, Bohol, 1993, and Bohol's limestone forests including Bilar, 2003–04, about five years late (SRC-106, SRC-105). [SRC-170, Maiabird, site 3](https://maiabird.blogspot.com/2011/11/bohol-birding-marathon.html), Rajah Sikatuna Park, Bilar, 20 Nov 2011, **13 years late**, reports birds most active in the morning, a quiet forest toward afternoon, a pitta calling loudly minutes before heavy rain, and two owl species heard toward dusk. One visit cannot establish a daily pattern. | Leaves overhead, distant birds with breaks. A wet canopy may drip after rain. | Let drops thin out. A distant owl is a dusk candidate only. Use intermittent leaf movement deeper into the night. Species, season and midnight calls in 1998 remain unverified. |

**Still missing from the table:** people, animals and insects. Without them an ordinary village would sound deserted. **OPEN, candidates for local readers to confirm or reject:** night insects, frogs and geckos; roosters and dogs; a radio playing an original commissioned program (73.8% of rural homes nationwide had a radio in 1998, SRC-067); indistinct neighbors' voices performed for the game; sweeping, washing and carrying water; and a motorcycle without a sidecar.

**PROPOSED:** the home needs at least two background layers and four details, including distant ones, before A can be judged there. For example, if the picture supports them and local readers confirm them: over the low sound of the fire and leaves moving outside, a pot simmers, someone sweeps the yard at an easy pace, a neighbor pours water and a distant dog answers another. Let each have space. Do not use animals or insects falling silent as a standing sign that a being is near.

**OPEN:** no matching period sound survey found. 1998 began in drought, and the period study found no confirmed storm rain in Bohol that year. Local readers should check town, season, species, surfaces, household routines and what travels through walls before selection. **No local reader, speaker or community has been contacted, and nobody may be until Joff answers [Q-028](../management/open-questions.md#q-028-may-the-team-contact-people-outside-it).** This covers every outside check proposed on this page. Never use an actual broadcast, overheard conversation or incidental song as texture. Modern field sound can betray the wrong year.

**Cultural exclusions (PROPOSED), checked 27 Dec 2026.** Refer questions about these accounts to the Folklore Researcher. A source number gives no permission to use a sound or ritual object.

Bohol historian [SRC-189, Putong (1965)](https://memory.nhcp.gov.ph/wp-content/uploads/2024/03/Putong-Bohol-and-its-People-1965.pdf) describes search parties for missing people using gongs (pp. 68–69) or drums (p. 71), and the *sinuug*, danced to gongs and drums to fulfil a vow to a saint (p. 63). Do not use gongs or drums as a signal for spirits or as local color.

The [forest check](../research/folklore/forest-test-check.md) reports that one healer in Anonang, Inabanga, northern Bohol, called every tree and green plant sacred (Aparece 2007, secondary). That is not a ruling about Bilar. The same healing tradition uses a strummed small guitar and a struck porcelain bowl ([SRC-191, The Aswang Project, “The Sukdan of Northern Bohol”](https://www.aswangproject.com/sukdan-northern-bohol), “Ritual Objects and Their Uses”, secondary), so do not imitate or combine those sounds. An ordinary guitar is not excluded. Avoid singing accompanied by guitar from the direction of a tree on a stormy night: Putong (p. 70) records that belief about a feared balete in Baclayon.

We found no Eskaya views on sound, so do not use Eskaya language, songs or rites. [Sensitive Themes](../research/folklore/sensitive-themes.md#sacred-and-restricted-material) flags Kinaray-a ritual specialists in Antique, Panay (Magos 1992, extract), a different community.

Do not present a bird call as a *wakwak* or *kikik*. [SRC-190, Wolff (1972)](https://www.gutenberg.org/cache/epub/40074/pg40074.txt) links these cries to the *unglù*, defined there as a person with a supernatural force who often preys on others. The entries *wakwak* and *kíkik* cover Cebuano speakers without naming Bohol. Putong (1965, p. 66) records the *wakwak* belief in Bohol. [People have been killed](../research/folklore/sensitive-themes.md#accusing-a-neighbour) after accusations of being an aswang or practising sorcery.

Do not use an infant's cry without the content note and the off or replace setting that [Sensitive Themes](../research/folklore/sensitive-themes.md#infant-death-pregnancy-and-abortion) proposes. Exclude rites, prayers, invocations, imitations, sacred-site recordings and borrowed ceremonial music from any community. Unknown restrictions mean hold, not permission. Everyday public sounds, such as a church bell across town, are not excluded but need the same local check. Protected forest access also remains unresolved.

## Feedback must work in silence

**PROPOSED for both directions**, following the [rules](../design/gameplay/hidden-object-rules.md) and [audio needs](../design/game-design-document.md#audio-needs). Use one family of small, dry paper and wood sounds, separate from the location. These are interface sounds, never evidence of something in the room.

Here a tap also means a mouse click or keyboard activation. Moving focus or hovering never counts as a search attempt. No cue requires hover, a right click or stereo hearing.

Keep place sounds clearly different from this family. No place sound may come from, point to or change near an unfound object, container or trace. Never vary a scare with pointer position, focus, zoom, hints or distance to a target. A creak, knock or footstep may have an unseen source. Keep its cause ambiguous unless the story establishes it. A clear sequence of approaching footsteps can amount to testimony that someone arrived.

**PROPOSED:** build fear with timing rather than a jump in volume. Leave quiet intervals and keep scares clear of spoken lines, hints and find feedback. Caption meaningful sounds and absences without explaining them, for example “The wind stops. Wood creaks again.” If the event changes what the player knows, show it in the picture or text even with captions off.

| Event | Sound | With sound off |
|---|---|---|
| Find | A short pencil stroke ending in a tap. If the object moves to the list, start when the find is confirmed and land the tap as it arrives. With reduced motion, confirm immediately. | Show the name for one second and check the list entry. If the object stays, outline it. If it leaves, mark the change in the list even without animation. |
| Wrong tap | A softer blunt touch without the stroke; do not overlap the sound on rapid taps; every wrong tap still shows its ring | Small ring at the tap, gone within half a second. No penalty. |
| Hint | One soft sweep for the area, a tighter double touch for the outline. Skip the sweep when Hint goes straight to the outline. | Named target, broad circle then exact outline. If the player noticed the trace early, the first Hint press during the question outlines it immediately. The player still chooses the trace. No directional listening. |
| Trace | Use the same page lift and settle for noticing the trace early and for answering the question. Both taps identify the same trace. Reserve the break in ambience for the explanation. | An early tap marks the trace and shows “You noticed something. It may matter later.” If both sentences do not fit, the message field shows a [shorter line](../ui/interface-direction.md), and List keeps the full message until the question. Further taps do nothing until the question. Always ask after the list is complete. Tap the trace to answer, even if noticed earlier. Show the mark without the early line, then explain the trace in the close view. Continue adds it to the case file. |
| Container opens | Reuse the soft opening slide once, whether the container opens in place or in a larger view. Replay it on re-entry. Neither a find nor a miss. | Open in place by default. If the object would be hidden or too small under [rule 5](../design/gameplay/hidden-object-rules.md#5-containers), show the larger picture with “Back to the scene”. The container stays drawn open in the scene. |
| Return from container view | One new, softer settling sound on return, without a closing click. Keep it below speech and the find or hint sound. | Restore the scene's position and zoom. After a find, mark the object for one second, then return automatically and check the container. If it was the last listed object, go straight to the trace question. |
| Level complete | One brief closing stamp | The screen says Tapos na ang antas / Level complete |

Reuse the [interface direction](../ui/interface-direction.md#feedback-still-works-with-sound-off) sounds for finds, wrong taps and hints in the view. A wrong tap leaves the view open. For a hint targeting the contents, the first step frames the visible picture and shows “It is in here.” The second outlines the object.

Rotate variants without immediate repeats. Stagger long background loops with different lengths and irregular rests. Never stack wrong taps over a find. Shorten overlapping tails on rapid finds without dropping any confirmation. Lower music before a planned foreground sound, keep it low until the last overlapping sound ends and restore it gradually. Test the first instant of the sound as well as the average level. Speech comes first. Lower music, ambience and effects under it, including under the system screen reader, and bring them back gradually. Where the game cannot tell when that reader speaks, offer a persistent quieter mix. When effects compete, play trace, find, hint, then miss.

Show find, trace and hint messages at once and queue their speech until the current line ends. Keep pending messages available **except for the early trace line**. Before the question appears, remove the early mark and line, stop any reading of that line and discard any pending playback or replay of it.

**Read the last object's name, then the question.** Only if the player noticed the trace early, show and read this reminder after the question: “You noticed something earlier. Hint shows where.” The transition cuts off only the early line, never the name, question or reminder. Keep the reminder with the question on resume. Until they answer, players can reopen the question and any reminder together and hear them again in order.

A new press, or a change of focus made by the player, stops the current line. A change of focus that the game makes when a container view opens or closes never does. Finish a description before announcing an offer of help. Avoid simultaneous reader and actor delivery.

Pause stops all game sound, including the place, but the reader still works in the pause menu. A confirmed skip ends the cutscene's sound. If cutscene replay is added later, speech, captions and music restart together. No shock peaks or mandatory timed listening.

### Accessibility checks for either direction (PROPOSED)

The [accessibility proposal](../ui/accessibility.md) includes reading aloud, subtitles and first-launch choices (AX-12, 13 and 30) in the first playable level and its cutscenes. The [design document](../design/game-design-document.md#accessibility) also keeps three things in the slice: separate volumes, a setting for sudden loud sounds, and no required information by sound alone. Plan now for sound captions (AX-14), mono (AX-16) and vibration (AX-28), which can follow.

Players should be able to turn on reading without seeing the first screen. Subtitles should name speakers, and optional captions should describe important sounds. Let players soften sudden sounds without making speech harder to hear.

## Acting and access are separate choices

| PROPOSED acting scope | Benefit | Risk |
|---|---|---|
| None (recommended) | Text sets the pace; revise dialogue without recasting. Optional reading remains complete. | Faces, pauses and writing must carry emotion. |
| Partial | Voice a consistent role such as the narrator in both cutscenes of the first playable level. Adds continuity. | Unvoiced replies can sound missing. Requires pickups and a clear distinction from the reader. |
| Full | Perform every dialogue line. Best opportunity for character rhythm and local speech. | Casting, direction, subtitle timing and revisions multiply by spoken language and episode. Still leaves menus and hints unread. |

For the assumed region, a Cebuano speaker from the selected community should check names, places, Cebuano words, forms of address and language switching ([period study](../research/period-references.md), 27 Dec 2026). Two native Filipino speakers should separately check the Filipino text as the [QA plan](../playtesting/qa-and-playtest-plan.md) proposes (QT-35). Extend that check to the reading, and have a fluent English reader check the English.

Skill in one language is no evidence of skill in another. Some Bohol pronunciation differs from Cebu City's. Southern Leyte shares these features ([SRC-190, Wolff 1972](https://www.gutenberg.org/cache/epub/40074/pg40074.txt), §§3.0, 5.213, 5.24). A Cebuano speaker from elsewhere may not be able to judge a Boholano voice. Local dialogue would need its own casting, review and translations. **OPEN:** which language characters speak, independent of the text selector.

### Filipino reading on desktop and web (PROPOSED)

**Record the reader for all text, and use it wherever the player's own screen reader is not in use.** Give players who use a working screen reader their familiar voice and controls first. [Accessibility’s check](../ui/accessibility.md) on 27 Dec 2026 found no Filipino voice listed for Narrator, NVDA’s bundled eSpeak NG or VoiceOver on Mac. That does not rule out installed alternatives. A listed voice on one system does not establish that a browser can use it, that it works offline or that the player can reach every button. Never silently substitute English.

**Alternative:** rely on system speech alone. It saves the download and handles changed text immediately. On today's evidence it would leave Filipino unread on many desktop computers, so it would need Joff's exception to AX-12. The strongest alternative is a voice shipped with the game, [compared below](#recorded-speech-and-offline-synthesis-proposed). Drop the recorded set for a target only after [Accessibility](../ui/accessibility.md) verifies both languages from launch through completion there, including names, numbers, focus, interruption, replay and no overlapping speech. Test desktop offline and web after a network loss. A recording cannot fix an unreachable control.

## Where the sound could come from (PROPOSED)

Record locally to capture distance and weather. Use libraries for ordinary effects only when the license clearly covers the game and the edits. Commission original music and a reader so the team can direct timing and pronunciation. Leave generated audio out for now because we cannot verify its fit or rights. Permission to play a sound in a game does not mean anyone can download it from the public repository.

## For the people building it

### Accessibility details (PROPOSED)

**AX-12/30, desktop.** If the game detects a screen reader, skip the question and play nothing. Otherwise, including when detection is uncertain, focus “Read aloud” on the top half of the screen. The bottom button says “Continue without reading aloud”. Where detection is uncertain, add “I use a screen reader” in a strip along the bottom edge. It skips the question and leaves game speech off. Ask quietly in each launch language: “To have this game read aloud, press the space bar, or click the top half of the screen.” Repeat 10 seconds after the last language finishes until answered. Test for overlapping voices when detection is uncertain.

Tab or Shift+Tab moves focus, stops the question and speaks the focused button’s name. Choose on release with Space, Enter, click or tap. Ignore keys already held when the screen opens. After a choice, ignore input for half a second and require release before another action. Read the language choices in their own voices when enabled. Let players skip setup and keep their other choices.

**Web first step.** Do not assume screen reader detection. Focus “Turn on sound” first. Enter or Space on that button, or a click outside the second button, requests sound. On success open the two choices above without selecting either. Offer “I use a screen reader” only if the web export works with one. It skips the question and leaves game speech off. Otherwise disclose the limitation. Both controls and the explanation are text only, exposed to assistive technology. A player who cannot read or see the page and has no screen reader gets no spoken help before activation. This gap remains **OPEN**.

**Six launch clips per language for desktop and web:** the question, both reading button names, “Reading aloud is off.”, “To turn it on at any time, press R.” and “Reading aloud is on.” If a desktop game cannot detect a screen reader, add a seventh for the button “I use a screen reader”. Show every line as text. Before settings, play only these clips unless the player enables reading. **PROPOSED:** R turns reading aloud on or off. Allow changing it or switching it off, and ignore it while the player types. If the player has changed it or switched it off, leave out the key instruction. Never speak a binding that no longer applies. Filipino needs native review.

If a screen reader is detected or declared, keep game speech off unless explicitly enabled. Leave labels accessible even then. The player may need to quiet one voice. Test both paths with the screen covered before music or effects start.

**AX-13–15:** speaker-labeled subtitles default on, two lines maximum, up to 40 characters each, in both languages. The reader says the speaker's name whenever the speaker changes. Mirror reader text visibly. In the early trace field, a shorter line may stand in for it, while List holds the full text. The reader always uses the same recording of both full sentences. Separately switch captions for meaningful sounds or absences, including mood. Describe the event without interpreting it. Show required changes in the picture or text even with captions off. Complete muted; if two or more of five players answer a caption's question wrongly, it fails: rewrite it and test it with new players.

**AX-16/28:** independent music, effects, ambience, acting and reading volumes; offer a mono setting and test it in either ear. Separate vibration off. At default levels log the highest momentary loudness and true peak of one normal unraised reader line, not the quiet first-launch invitation.

If no recording exists, we propose fixed ceilings of −23 LUFS momentary and −6 dBTP. **Both numbers are our own judgment, not from AX-28 or a standard.** [SRC-186, EBU R 128](https://tech.ebu.ch/publications/r128) (v5, Nov 2023) covers broadcasting. Its −23 LUFS target is for the average loudness of a whole programme. It also sets a separate true peak limit and points to R 128 s2 for streaming. None of these prescribes a momentary ceiling for games.

With softening on, any sound whose momentary loudness rises by more than 6 LU within one second must not be louder than the reference. If it lasts under 0.4 seconds, its true peak must not exceed the reference either. These are proposed mix checks, not measured results. When the layer that faded for the trace explanation returns, it should rise less than 6 LU in any second.

**Keep those limits for the first desktop and web listening checks.** They compare signals inside the game. They cannot predict volume at the ear or guarantee safe headphone listening. Check the decoded mix with softening on and off. Set a comfortable speech level once per device, then leave the volume alone through a search and both cuts.

| Listen on | What would make us revise the mix |
|---|---|
| Desktop speakers at the desk | Room noise masks a word, or the place competes with the find. Lower the competing layer before raising speech. |
| Small laptop speakers | The short cues become indistinguishable without bass. Change their rhythm and texture before raising peaks. |
| Headphones, then mono in either ear | The first prompt startles, repeated misses fatigue, a cue disappears or one side gives away an object. Soften attacks, reduce repetition or recenter the cue. |

### Web: get permission and keep the words available (PROPOSED)

**Evidence checked 27 Dec 2026.** [SRC-198, MDN’s autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) covers both media playback and Web Audio. A browser can block sound before interaction and can still refuse after it. Request playback or resume audio directly from the player’s activation. If refused, keep the sound control available, explain the block in text and expose the message to the screen reader. Offer a way to continue without sound. Never show sound as on just because someone clicked.

**Files.** Try MP3 for the reader first because of broad browser support. [SRC-199, MDN’s codec guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs) lists 64 kb/s for MP3. Using that rate for mono speech is our estimate, not its recommendation. Compare lower-rate Opus in WebM only where tested. The guide lists that pairing but its Safari note mentions only CAF for the audio element. We have not verified current Safari support.

[SRC-200, MDN’s canPlayType](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/canPlayType) rules out a format with an empty answer. Neither “maybe” nor “probably” guarantees playback. Verify actual decoding, the first syllable, joined numbers and loop boundaries in each target browser and game export. Keep lossless masters separate. Fetch one working format, never both by default. Clear web delivery and caching rights first.

**Download.** Keep both languages’ launch and failure lines with the opening page. Fetch the selected reader’s shared controls and next section ahead of use. Do not require both complete languages before play. Start with the [10-object speech estimates](#recorded-speech-and-offline-synthesis-proposed) and add the rules 0.31 adjustment below. Those are full speech sets before overhead, not the first download, decoded memory or the whole game. Measure first visit, repeat visit and language switch separately, including new launch and error lines.

**No silent text failure.** With reading enabled, show the text immediately. If a clip is late, show and announce “Loading speech” once. Keep the line available for replay. Do not advance past it automatically or hold a timed picture open. The early trace line is the exception: discard it before the question even if it is still loading. If the player moves on, never interrupt the new line with a stale download.

On timeout, missing file or decode failure, use a verified voice in the same language if available. Otherwise show “Speech unavailable” with Retry and a choice to continue without speech. Expose the notice and controls to the screen reader. If no reader is speaking and playback works, play the local failure line, independent of the failed download. Keep the text and place through retry. If neither voice can deliver the notice, leave it visible and accessible and mark the nonvisual test failed. Test blocked sound, a slow connection, a missing clip, a broken file and a lost connection during a hint and a cutscene.

### Mobile evidence for later: reading aloud on iPhone (PROPOSED)

If iPhone and Android are supported, reuse the recordings for offline Filipino. A voice generated on the phone could handle new text immediately, but the bundled example below is much larger and unheard. Check whether the fallback ceiling is too quiet on phone speakers. These tests gate the relevant mobile version only.

**Mobile launch.** Keep the [sideways phone question](../ui/accessibility.md) and the separate reminder to close and reopen the game. Tap the top half to enable reading. After a bottom tap, say once per language: “Reading aloud is off. To hear this question again, close the game now and open it.” Only the player’s next choice interrupts that message. While both readers are off, ask again at launch or on return from another app or a locked phone until the first search starts. On iPhone the opening lines obey the silent switch. Once enabled, speech plays even on silent. Test music and effects too, and try both paths offline with the screen covered.

The [AX-12 gap](../ui/accessibility.md#filipino-speech-on-iphone-is-a-gap) records no Filipino listing for VoiceOver in Apple's iOS 27 list as checked 27 Dec 2026. That does not rule out every installed speech voice. A Godot speech interface cannot guarantee one. **Recorded clips give the game's own reading mode a Filipino voice. They do not make VoiceOver speak Filipino or let it reach a control.** Three cases need separate answers:

- **VoiceOver off:** clips can read everything, but a player who cannot see also needs a way to hear a control's name before pressing it. The interface page has not designed this.
- **VoiceOver on, controls reachable:** VoiceOver may read a Filipino label in another language's voice while a clip plays. Decide which one speaks. [SRC-185, Apple WWDC23 session 10036](https://developer.apple.com/videos/play/wwdc2023/10036) (8:00–11:08) shows how SwiftUI and UIKit can keep VoiceOver silent on a direct-touch area. The Technical Architect's source review (27 Dec 2026) found that neither Godot 4.8 nor Flutter 3.50 exposes both controls needed for this approach without custom native iOS work. Overlap with recorded Filipino speech remains untested. Check that players can still explore controls safely before activating them.
- **VoiceOver on, controls unreachable:** no recording helps, and the player is stuck. [SRC-188, Godot issue 126385](https://github.com/godotengine/godot/issues/126385) is one user's report about Godot 4.8, filed 12 Dec 2026 and still open on 27 Dec. It also says that accesskit-c 0.24.0, a newer version of a library that Godot includes, fixes the fault. We have not tested that. The [engine comparison](../architecture/engine-comparison.md) documents conflicting evidence. If controls remain unreachable, this blocks release on iPhone.

Test all three on a real iPhone, offline, in both languages, when revisiting phone test P1 in the [engine comparison](../architecture/engine-comparison.md).

### Recorded speech and offline synthesis (PROPOSED)

The size table uses the original 10-object example with two launch lines, the shorter early trace line and no reminder. The [clip count](#how-much-sound-would-one-slice-need) below includes the desktop and web choices and the reminder. Recalculate bytes from the final translated inventory.

**Rules 0.31 adjustment (PROPOSED):** replace the three-word English early line with seven words and add one seven-word reminder. Each complete line takes about 3.1–3.8 seconds at 110–135 words per minute. Add 11 words and one 0.35-second gap to either English estimate below: about 5.2–6.4 seconds or 42–51 kB at 64 kb/s. The question already has a clip. Reopening or resuming reuses the same recordings. Filipino also gains one clip; its timing and size change remain `OPEN` until translated.

| PROPOSED route | Size and revisions | Rights and confidence |
|---|---|---|
| Human reader, bundled clips (recommended) | For one level and both cutscenes, assume 110–135 words per minute, 0.35 seconds between clips and no retakes. Sizes assume the gaps are stored at 64 kb/s mono (8 kB/s), before file overhead. **Join numbers to phrases:** Filipino 1,034–1,945 words, about 528–1,128 seconds (4.2–9.0 MB). English adds 942–1,497 words, about 486–888 seconds (3.9–7.1 MB). **Record each numbered phrase whole:** Filipino 1,244–2,275 words, about 636–1,320 seconds (5.1–10.6 MB). English adds 1,092–1,737 words, about 564–1,026 seconds (4.5–8.2 MB). New text needs pickups. | Contract for recorded performance, editing, interactive reuse and distribution. No cloning or public stems. Do not commit clips to the public repository unless cleared. Native Filipino speakers can check every line before release, and a reader from the chosen community can check local names. Script length and encoding quality untested. |
| Bundled offline synthesis | Handles revised text. [SRC-178, Asis/QnSub, QnVoice Filipino model card](https://huggingface.co/CholoAsis/qnvoice-filipino-voxcpm2-gguf/raw/main/README.md), file table: two weights plus synthetic reference total 2,080,258,482 bytes, about 2.08 GB before runtime. This is one example, not a minimum. | Maker lists Apache 2.0 weights and commercial reference/output use with mandatory Asis (2026) paper citation for in-app synthesis with that reference. Preserve license and applicable notices. Verify runtime, reference redistribution and provenance separately. Short phrases only in maker tests; listener ratings and Taglish evaluation pending. [SRC-179, Meta MMS Tagalog](https://huggingface.co/facebook/mms-tts-tgl/raw/main/README.md) is CC BY-NC 4.0, so exclude commercial bundling absent other permission. |

**PROPOSED:** inventory menus, settings, instructions, labels, descriptions, both hints, trace, captions, dialogue and case file by language. Also list the restart notice, the Na-update / Updated label, the offer of help and "Not now", save and loading messages, skip confirmation and summaries, the return summary, spoken names for symbol buttons, speaker names, and any health or content notice. For the proposed keyboard grid and small-window notice, add the positions of the grid parts, “Undo step”, “Select here”, the notice and its choices. The clip counts below exclude these items and the three spoken save messages, “Saving…”, “Not saved” and “Saved”. Decide whether numbers such as "3 sa 10" and "12 s" are joined from clips or recorded whole, and have local listeners check them. Include every reachable count, status and combined phrase. Test stop, replay, long Filipino lines, mixed names and changes of focus.

**Recording is our recommendation for now, not the ideal.** [SRC-187, Microsoft XAG 106](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-106-screen-narration) prefers the platform screen reader, then a speech synthesizer. It treats recordings as a fallback and asks for adjustable pace and pitch. Test whether clips stay clear when sped up. Check every text entry against its recording before release, including the failure notices.

Reconsider synthesis if text becomes too variable for complete recorded coverage and a cleared smaller model passes device memory, response time, battery and native listening checks. English-only reading leaves AX-12 unmet and requires Joff's explicit exception.

### Rights follow the sound, not the repository

**Evidence checked 27 Dec 2026.** Prices are deliberately left off this public page. The sources below are primary terms or publisher statements unless noted. High confidence in the cited wording, no legal clearance for any asset. Recheck terms at acquisition and release. [Q-027](../management/open-questions.md) leaves creative licensing unresolved. A commercial game license alone never establishes permission to post editable files in this public Apache-2.0 repository.

| Source route (PROPOSED) | Quality and use | Commercial use, public copies, credits and AI |
|---|---|---|
| Local field recording | Best control of distance, weather and continuity. Modern engines, voices, music and wind can spoil a take. Prefer for distinctive local surroundings. | Require access and recording permission, recorder/producer rights and releases. Reject identifiable bystanders and uncleared works. Agree credit and commercial edits; keep masters private. No training or synthesis rights assumed. |
| Licensed libraries | Quick for neutral touches; poor location metadata or obvious repetition disqualifies a background. | [SRC-173, Freesound FAQ, Licenses](https://freesound.org/help/faq/) is platform guidance. Prefer verified [SRC-175, CC0](https://creativecommons.org/publicdomain/zero/1.0/) for generic effects. [SRC-174, CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) allows commercial adaptation and redistribution with credit, license link, changes marked and no added restrictions. Check store protections. Keep separate notices even for public copies; reject NC and Sampling+. These deeds are summaries; check the legal code. They cannot clear privacy or false uploads. Respect AI preferences; no training. |
| Restricted library | Consistent sets may help, but long quiet searches create a licensing question. | [SRC-180, A Sound Effect default EULA](https://www.asoundeffect.com/license-agreement/), §§1–4, 8, web page metadata modified 17 Oct 2026: synchronized video games allowed, workstation limits, no raw redistribution or AI training including derivatives. §3 also bars adapting or modifying sounds except as §2.b permits. No general credit requirement seen; never claim authorship. §3 bars any product that is "primarily a sound product", defined as pure library effects without voice or music for at least 50% of total elapsed time. Direction A has no search music or acting, so it could reach that share if library sounds carry the ambience. Unclear: whether a game then counts, how variable play is timed, and whether optional reading counts as voice. Hold pending written clarification, including on edits and loops; check pack exceptions. |
| Commission | Best control of cutscene phrasing, feedback variants and pronunciation. Requires continuity agreements for later revisions. | Philippine [SRC-171, RA 8293 (1997), §178.4](https://lawphil.net/statutes/repacts/ra1997/ra_8293_1997.html) leaves commission copyright with the creator absent contrary writing. [SRC-172, RA 10372 (2013), §§18–20](https://lawphil.net/statutes/repacts/ra2013/ra_10372_2013.html) amends RA 8293 §§203, 204.1 and 208 on performer reproduction, identification, objection to prejudicial changes and producer rights. Clear composition, synchronization, master, performers, edits, platforms, territories, duration, promotion, credits and pickups in writing. Exclude public source sharing, training and replicas unless separately authorized. |
| Generated audio | Easy to request variations, difficult to verify locality, consistency, likeness or unique authorship. Exclude for now. | [SRC-176, ElevenLabs FAQ](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) excludes free and beta commercial output; free output requires attribution; otherwise it depends on the agreement. [SRC-177, Music Terms](https://elevenlabs.io/music-terms), 9 Oct 2026, Exhibit A lists commercial rights for the free tier but bars downloads. The pages conflict. Do not rely on free use or infer public sharing rights. §4.2 restricts music libraries. Verify model, inputs, consent, output terms and disclosure separately. |

**Game eligibility under SRC-177:** only Enterprise Music covers Studio Games, not Enterprise Music Lite. Under §4.8, an Indie Game must stay below two net revenue limits: one for the game since its first commercial release, across versions, editions and downloadable content, and one for all games of the developer or publisher in its last completed financial year. Check the current figures in the terms. Count affiliates and all monetization, less the specified fees, refunds and chargebacks. Under §4.7, once eligibility ends, obtain a qualifying plan within 60 days or stop use, subject to the exception for copies already distributed before that deadline. BAKAS eligibility is unverified.

**PROPOSED record per asset:** creator and agreed credit, source and date, place/time if relevant, take or tool/model/version, inputs, changes, consent, license version, allowed game and promotional uses, separate raw redistribution and AI permissions, review and expiry. Keep contracts and identifiable details private. No built-in audio generator was found in [Stage 1](../management/onboarding.md); none is assumed here.

### How much sound would one slice need?

**PROPOSED planning estimate for both directions.** The desktop plan uses 10 listed objects in every level. The [one-level comparison](../planning/pre-production-plan.md) assumes one environment, one container that opens in a separate view, one separate trace and two cutscenes. That gives 11 distinct targets. Noticing the trace early plays its sound twice in all, once then and once at the answer. Count distinct deliverables, not plays. Reuse the location across cuts where the pictures match.

| Type | Level | Both cutscenes together, additional |
|---|---:|---:|
| Continuous backgrounds | 2 near/far layers | 0–2 if perspective changes |
| Intermittent place details | 4–6 | 0–2 |
| Interaction variants | 3 finds, 2 misses, 2 hint steps, 1 trace, 1 container opening, 1 return, 1 completion | 0 |
| Handling and movement matched to pictures | 0 | 2–4 |
| Original music | A: 0. B: 2–3 short variations | 2 related short pieces, about one minute total. Each piece ends cleanly, and the place continues while the player reads. |
| Acted dialogue | 0 | 0 recommended. For comparison, allow 2–4 lines for partial acting or 8–16 for full acting. These are totals per spoken language across both cutscenes, not per person. |
| Desktop and web reader clips per language | About 194 if numbers are joined to phrases, or 224 if recorded whole, including shared settings, six launch clips, one container view and the trace reminder | Allow 11 more clips per language, one per spoken card in the two draft cutscenes. Include the speaker’s name when the speaker changes. That brings the total to about 205 or 235 clips per language. |

The original 10-object download estimate used 20 names and descriptions, 23 hints (two per object and trace plus one for the contents), 111 other prompts including two launch lines, and five container view clips. That gave 159 before numbers, 189 or 219 with 30 or 60 number clips, then 200 or 230 with the cutscenes. Replacing two launch clips with six adds four, assuming no label reuse. The reminder adds one more. The possible seventh launch clip is extra. Reserve the shortcut line, but omit it if unconfirmed. Check loading, failure and retry lines against the shared prompts before adding any new ones.

**Adjust per ordinary listed object, per language (PROPOSED).** Add or subtract a name, description and two hints. Allow 2–3, 8–15 and twice 5–10 English words respectively, or 20–38 total. Estimate Filipino at 1.1–1.3 times that, rounded to 22–50 words. Use 110–135 words per minute and 0.35 seconds per added gap. Hold the trace, container, cutscenes and shared controls fixed.

| Progress speech | Change in clips | English minutes | Filipino minutes |
|---|---:|---:|---:|
| Join existing number clips to phrases | 4 | 0.17–0.37 | 0.19–0.48 |
| Record one more whole progress phrase (3–5 English or 4–7 Filipino words) | 5 | 0.20–0.42 | 0.22–0.55 |

For a shorter list, subtract the same allowances. Joined counts assume the number bank covers the new total. Whole counts assume one set from zero through the total. Changing “of ten” to “of eleven” also requires replacing every old total in that set, even though the net increase is one. Count any new numeral, extra count pattern, launch instruction, error notice or change to the container separately. The 10-object example predates desktop and web wording.

**PROPOSED five extra clips:** “[Container name] is open” (one line), “Choose Back to the scene to return” (instruction), “Back to the scene” (control label), “It is in here” (first hint inside the view, distinct from the existing contents outline hint) and “You are back in the scene.” Opening never names or locates the hidden object. Reuse the same clips on repeat visits.

If a hint closes the view, announce the return before the hint. After a find, read the existing object name first. The view never waits for speech, and closing it never cuts off the name. For the last listed object, replace the return line with the trace question, followed by the reminder if the player noticed the trace early.

These estimates use the draft interface and rules, with some wording still guessed. One text unit may span several subtitle cards. Replace estimates with a string inventory and cutscene lengths after scope review. No scene cues or production work follow from this estimate.
