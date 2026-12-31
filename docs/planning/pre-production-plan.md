# BAKAS Pre-production Plan

**Owner:** Game Planning Lead. **Version:** 0.21, 31 Dec 2026. **Review:** version 0.13 put desktop first, as Joff decided. It passed independent review with minor fixes, which version 0.14 applied. Version 0.15 adds a limit on the object count, and clarifies the save promise and what "Reviewed" means. Those changes passed independent review with minor fixes, which are included. Version 0.16 adds how the rough prototype affects three requests for permission. That change passed independent review with minor fixes, which are included. Version 0.17 updates the hold on the forest images and marks the audio and interface leans for a check against [D-039](../management/decision-register.md#d-039-make-it-feel-scary-like-mystery-case-files). Those edits passed independent review with minor fixes, which are included. Version 0.18 records the result of those two checks and Joff's acceptance of the prototype's darker pictures. The Project Manager reviewed those edits. Version 0.19 says that a rearranged first-level room now meets the rule for spreading objects, in the model only. The Project Manager reviewed that change. Version 0.20 responds to Joff's requests for the rough prototype ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). It changes the audio lean and adds the choice about found objects. It passed independent review with minor fixes, which are included. Version 0.21 matches the engine comparison's change of 31 December 2026, which proposes a one-room test before anyone builds the slice. An independent reviewer passed that change with no fixes. Status labels are defined in the [project vision](vision.md#how-to-read-status).

Pre-production ends when Joff can decide, from evidence, whether to plan a first playable slice. This plan lists the choices he needs to make, the research behind them, and what is missing for the 25-topic proposal in section 25 of the master prompt.

The [roadmap](../management/roadmap.md) holds milestones, dependencies, review gates and risks. The [Decision Register](../management/decision-register.md) and [Open Questions](../management/open-questions.md) hold the official records. All options and recommendations here are **PROPOSED**.

**Reviewed research now informs most of the leans below, but Joff has approved none of them.** He has decided [the platform order](#decided-the-platform-order). Much of the published research assumed phones first. Treat phone numbers on this page as evidence for the mobile version only. Nine of the ten [research briefs](#research-needed) have a reviewed page. The tenth, on image consistency, has a reviewed method, but its image test is not authorized. A review checks that a page is sound. It does not approve what the page recommends.

## Decisions for Joff

Stage 5 brings these to Joff together, with the evidence for each. They are grouped in the order that avoids redoing work.

### Decided: the platform order

**APPROVED ([D-037](../management/decision-register.md#d-037-put-desktop-first-then-web-then-mobile)):** "Ok primary platform is desktop, web, then mobile" (Joff, 27 December 2026). We treat this as the standing priority: desktop first, web second and mobile third. We take "web" to mean a version that runs in a browser. That is our working interpretation, not his words.

**Joff has not decided** any operating system, store or release date. He also has not said whether this is the release order, whether the web version is the full game, or which phones we support later. These points are **OPEN**.

**The cost is reach at home.** Two surveys put phones at 95% of Filipino gamers, and PCs between 28% and 49% ([RB-01](../research/players-and-platforms.md)). Plan for this when choosing the audience, the price and the timing of mobile.

### First: who, where and on what screen

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Target audience | Filipino players first; players worldwide first; horror fans first | Write and test for Filipino players first, and plan sales for mystery and story players worldwide | A survey or store test showing that Filipino players rarely play this genre. [RB-01](../research/players-and-platforms.md) supports the lean for story, language and testing, but not as an income plan |
| Age rating | All ages; teen; mature | Teen | Themes a case cannot tell honestly at that rating. [RB-06](../research/folklore/sensitive-themes.md#age-rating) warns that even a cigarette could raise it |
| Setting | Late 1990s to early 2000s; present day; an earlier period | Late 1990s to early 2000s, as the master prompt suggests. [RB-05](../research/period-references.md) proposes naming 1998 or 1999, because mobile phones spread fast after that. This plan proposes no region | A story that needs phones and internet, or a region whose folklore and period references do not fit together |
| Computers and store | Windows on one large store, with a browser version beside it; Windows and Mac together; our own page and small stores | The first. It is one desktop version to build and test. No system or store is chosen | What likely players own, and the terms of each store |
| Release order | Desktop with a web version beside it, then mobile; all three together | The first. Joff has not said whether his platform order is also the release order, so this is our proposal | Results from the browser tests |
| What the web version is | A free opening level that leads to the desktop game; the whole game | The free level. The whole game would need its own page, payment, accounts, refunds and support, and evidence that it earns is weak | Joff's wish for the whole game. We would then suggest releasing desktop with the browser level first, and ask whether one purchase covers both |
| Screens to design for | A common desktop screen; a small laptop screen; both | Both: a 24-inch screen at 1920 × 1080, and a laptop of about 14 inches at 1366 × 768. On both, the smallest object is 142 pixels in an original 3,840 pixels wide, with a target of 177 | Tests showing that objects or text are too small on the laptop |
| How scenes are framed | For desktop now, with closer views for phones later; every scene fits a phone from the start | For desktop now, with the original art kept in layers. It costs a second layout, another check that the search is fair, and perhaps new art later. In the second option, the smallest object must fill about 1.6 times as much of the picture's width, so scenes show less or hold fewer objects | The cost of extra mobile pictures, or an early need for a mobile version |
| Smallest phone, and how it is held | About the size of an iPhone SE or a Galaxy A07; sideways only, or sideways and upright | Decide when the mobile version is planned. The earlier leans were the iPhone SE size and sideways only, as [RB-10](../ui/accessibility.md#decisions-this-needs) proposes | What likely players own, and the needs of players whose phone is fixed upright |
| Launch languages | Filipino and English; English only; Filipino only | Filipino and English | Translation cost, or test results on object names |

**Settle the framing before anyone draws a scene.** It limits how small an object can be, how much of a place fits in the picture and how many objects fit. For desktop we plan on 10 listed objects in every level. That comes from the team's own calculations, which passed an independent check with limits. For the first level, a rearranged room now meets our rule for spreading objects across the picture, but only in a model. An independent check repeated the results and passed that version with limits, but it does not show that a drawn picture will pass. No person has tested it. Launch language is missing from the master prompt's open list, but it changes object names, text space, subtitles and voice.

**For the mobile version, we have a first estimate.** With 9 mm tap areas, [10 to 12 objects fit](../design/gameplay/hidden-object-rules.md#do-the-objects-fit-on-a-phone) on an iPhone SE, or up to 14 on a Galaxy A07. Those numbers come from simple test shapes. Ordinary objects at real sizes can need more room, so 12 may not fit every scene, even on the Galaxy A07.

### Second: the story foundation

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Supernatural rules | Creatures live secretly among people; they are rare and unproven; each region has its own rules | None yet; the Story Orchestrator should propose. [RB-04](../research/folklore/case-traditions.md) found several conflicting regional versions of each creature, so each case needs one named place | A reader from the chosen place who disputes the version we follow |
| Protagonist | A local investigator; a journalist or researcher; a returning family member; a small team | None yet; the choice must give a natural reason to search every place. For the rough prototype, Joff asked for a player with no face, whose name the game asks for at the beginning ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). Whether the finished game does the same is **OPEN** ([Q-011](../management/open-questions.md#for-joff-after-stage-4-research)). If it does, the player cannot be one of the two people shown in the [slice](#slice-and-mvp) | A concept that cannot travel between regions |

### Third: how it plays

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Hidden-object rules | [List, then trace; evidence on the list; trace question from the start](../design/gameplay/hidden-object-rules.md#the-choice-for-joff) | List, then trace, with unlimited recharging hints | Test results showing that the trace feels like a delay |
| Found objects | [Leave the picture; stay, with a check mark; leave, and all return for the trace question](../design/gameplay/hidden-object-rules.md#does-a-found-object-leave-or-stay) | Leave, if every scene still works once it is emptied. Joff asked for this in the rough prototype only ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)), so it is **OPEN** for the finished game. It needs a finished background behind each listed object that leaves: up to 10 for the slice and up to 60 for a generic case | Players who find the emptied place stripped or abandoned, or who pick the trace only because little else is left |
| Collecting a hinted object with the hint button | [A setting that is off by default; always on; never](../design/gameplay/hidden-object-rules.md#collecting-a-hinted-object-with-the-button) | The setting | Players who need it and miss it, or others who use it and skip the search |
| Picture in an object description ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)) | A clear drawing; a silhouette | A clear drawing, as [RB-10](../ui/accessibility.md#decisions-this-needs) proposes | How much more work a clear drawing takes than a silhouette, or tests showing that players manage with silhouettes. The slice needs 10 pictures either way. A generic case needs 65 with clear drawings, or 60 with silhouettes |
| Number of levels in a case | Five levels; six levels; eight to ten levels | Six levels, with no length in minutes. The [margin over five is small](../design/gameplay/level-progression.md#case-length) | Timed play by both kinds of player, a first case with only five true discoveries, and player expectations at the chosen price and platform |

**No case length is set. The earlier 45 to 65 minutes was a planning target, and no player has tested it.** By our calculation, six levels would take an experienced player about 28 to 40 minutes and a newcomer about 56 to 80. Both are untested.

Do not promise a length or set scope, budget or price from these numbers. A paper test may show that they are wrong, but cannot show that they are right. Planning the length of a whole case needs both kinds of player timed in a finished level on a computer. Both tests need Joff's permission.

The [Game Design Document](../design/game-design-document.md#case-length) shows the calculation. The [level progression](../design/gameplay/level-progression.md#case-length) compares 4, 5, 6 and 10 levels.

### Fourth: how it looks and tells the story

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Art direction | Two or three distinct directions, shown with real images | None; an approved comparison must come first. Joff is OK with the forest image as a reference if the world and assets can stay consistent with it ([D-034](../management/decision-register.md#d-034-use-the-forest-image-as-the-visual-reference-if-consistency-holds)). Nobody has shown that yet. He has also accepted the rough prototype's darker pictures and asked for consistency ([D-040](../management/decision-register.md#d-040-accept-the-prototypes-darker-pictures-and-keep-them-consistent)). The final style stays **OPEN** | How each direction holds up in a searchable scene |
| Cutscene format | [Three options from seven formats](../narrative/cutscenes/format-comparison.md): illustrated dialogue alone; dialogue with one new view of each new place and extra full pictures for the opening and ending; the same with a new full picture at up to three discoveries | The second, with a provisional limit of 28 new pieces for a case. One unpublished draft case may need about 30. Dialogue alone is the strongest alternative | An image test. If new views of a person or place drift, choose dialogue alone. If they hold and a real script needs new pictures at discoveries, consider the third |

### Fifth: how it is built, heard and used

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Engine and architecture | Engine: [Godot 4.8, Unity or Flutter](../architecture/engine-comparison.md#the-choice), or a [browser-made game](../architecture/engine-comparison.md#a-browser-made-game-is-godots-main-rival), which is a web page with no engine. Content: [packages that no engine owns; content made inside the engine; a script for each level](../architecture/architecture-options.md#three-ways-to-hold-the-content) | No engine yet; the choice is **OPEN**. We propose a [one-room test](../architecture/engine-comparison.md#start-with-one-room-beside-the-browser-version) before anyone builds the slice: the same room made in Godot 4.8 and as a web page, under the same conditions. It only helps decide which option we propose for the later engine tests. A browser-made game is Godot's main rival, and the option we have researched least. Unity and Flutter are fallbacks: Unity mainly for desktop, once its license is clear, and Flutter if the web version must work fully with a screen reader. With any choice, keep each case as a content package that no engine owns | The one-room test, then the [engine tests](#permissions-needed-earlier). Neither Godot nor Unity lists screen reader support in a browser, so either would need a layer added to the web page. A browser-made game should not need one, but nobody has tried ours with a screen reader. If the option we test fails with a screen reader only in a browser, we compare the options that have not failed before Joff chooses |
| Audio direction | [During search](../audio/audio-research.md#two-directions-for-the-same-pictures): place sounds only (A); place sounds with short pieces of the cutscene music (B). [Character acting](../audio/audio-research.md#acting-and-access-are-separate-choices): none; partial; full. Sources: local recordings; licensed libraries; commissioned work; generated audio | Test B first, with no character acting. A recorded reader speaks all game text, including Filipino. No Filipino version is released on any platform until the game can read its text aloud. A is the strongest alternative. In both, the place itself must be frightening, by setting up ordinary sounds and then breaking their pattern. The lean moved from A to B after Joff asked for eerie music in the rough prototype ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). He has not said whether the finished game should have it. Leave generated audio out for now. The lean is still **PROPOSED**, and nobody has tested it | A listening test in which A is just as frightening, or B hides words, distracts or tires players. Also the rights and cost of each source, and the chosen region and languages |
| Interface direction | Controls that look like objects in the case; plain controls that stay out of the way; a mix | A mix, as the [interface direction](../ui/interface-direction.md) proposes: the search strip carries the case's mood through its frame and lighting, with plain, readable labels on solid fields. A mark from the trace carries into the case file, but only after the reveal. Plain controls during the search are now the fallback. The UI/UX Designer has checked this lean against [D-039](../management/decision-register.md#d-039-make-it-feel-scary-like-mystery-case-files). It is still **PROPOSED**, and the final style and Q-016 stay **OPEN**. For the rough prototype only, Joff asked for the list and dialogue to lie over a larger picture, with the characters shown ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). He later said that the dialogue scene is OK, that the player should have no face, and that the team should check how other games handle the list. Whether the finished game uses any of this is **OPEN** too. No choice is needed until there is an art direction | Readability on the smallest screen, and accessibility findings |

**Choosing an audio direction approves no recording, spending or outside contact.** The rough prototype has its own music and sounds. The team has measured them, but no listening test has taken place. Nothing has been recorded, bought or cleared for the finished game. Rights for each asset, Filipino reading on each platform and what makes the music recognizably BAKAS are still **OPEN**.

### Sixth: how much to make, and how to release it

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Slice scope, budget and schedule | One level; two linked levels; a short complete case | One level with 10 objects, two cutscenes and two people on screen, one more than the smallest version needs, described in [slice and MVP](#slice-and-mvp); no budget or schedule yet | Results of the early tests below, and the slice's cost |
| MVP scope | One complete case; several shorter cases | One complete case of 6 levels, with no length promised | Slice cost, timed play, and what players expect for the price |
| Monetization | One price with a free demo of the opening level; a free start, then one purchase; free with ads | On desktop, one price with a free demo, with no energy limits and no paid hints. **Confidence is low.** This replaces the free start, which [RB-01](../research/players-and-platforms.md#what-this-means-for-bakas) suggested when phones came first | A price test or a measured share of paying players. Also length: Steam [refunds](https://store.steampowered.com/steam_refunds/) games played for under two hours within two weeks of purchase, and one case may be shorter than that |

## Permissions needed earlier

Each of these informs a larger decision. None is approved, and none starts from this document.

1. **Concept images during Stage 4.** Joff cannot compare art directions without seeing them, and section 17 calls its consistency test "approved". The team needs his permission for a limited set of test images. Joff was asked about the first two images of the forest study on 27 December 2026, together with the Stage 5 proposal, and has not answered. The Space has put them on hold. After it lifts the hold, they still need his explicit yes. Do not remind him. The section 17 test and the comparison of art directions are separate requests ([Q-003](../management/open-questions.md#q-003-may-the-team-make-a-limited-set-of-test-images)).
2. **A paper test with invited people.** It would give a first answer on the trace, the hint pause and the time for each find. It needs [eight people who have not seen the scenes](../design/gameplay/hidden-object-rules.md#paper-test-plan) and a person to draw two scenes by hand. It also needs named people to run the sessions and hold the testers' details. Agents cannot stand in for any of them. The test times four experienced players and four newcomers separately. It can suggest that an estimate is wrong, but it cannot set a case length. Contact with local readers is a separate part of the same request ([Q-028](../management/open-questions.md#q-028-may-the-team-contact-people-outside-it)).
3. **A small gameplay test before the slice plan.** Click accuracy, zoom and hint waits cannot be judged on paper. The test would run on a computer with 12 people: eight players, at least four of them aged 45 or over, and four people with access needs. The strongest alternative is 10 players, two of them aged 60 or over, plus the four. Neither covers people who use a single switch. We recommend a throwaway test with simple art before paying for slice-quality art ([Q-004](../management/open-questions.md#for-joff-before-specific-work-starts)). **A rough prototype comes first ([D-038](../management/decision-register.md#d-038-make-a-rough-playable-version-first)).** Joff asked the team to "Make it exist first", and the Space authorized one rough local prototype with placeholder art. That covers no paid assets, public release or production. The prototype does not replace the test with 12 people, which still needs his permission. Whether its code may be reused is **OPEN** in Q-004.
4. **Engine tests on a computer and in browsers before the slice is built.** We propose two steps. **First, a [one-room test](../architecture/engine-comparison.md#start-with-one-room-beside-the-browser-version):** one search room and one story scene, made in Godot and as a web page, compared under the same conditions. Its result only helps decide which option we propose for the second step. Permission must also cover turning the private preview into a desktop app and using its pictures. If Joff declines, nothing is chosen. **Second, five later tests (T1 to T5) of the option we then propose.** A small throwaway app would run these [engine tests](../architecture/engine-comparison.md#what-only-a-prototype-can-answer): screen readers, scene loading, clicks, one cutscene shot and saving. Closing the game or the tab must never lose anything the player has seen confirmed. The only exception is storage that is blocked, full or unavailable, and only if the game has said so. After the slice passes on a computer, we propose running the same level in browsers before the rest of the case is planned. Phone tests come later, before the mobile version. The rough prototype in item 3 runs in a browser without an engine. It would supply the web page side of the one-room test, but it does not cover either step or choose an engine. On 31 December 2026 Joff wrote "Ok keep the current" ([D-041](../management/decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). By the Space's reading, that covers the private preview only. Every test in both steps needs his permission under [Q-018](../management/open-questions.md#for-joff-after-stage-4-research), separately from the gameplay test in item 3. He has permitted none of them.

## Research needed

Each brief should follow section 13 of the master prompt: several credible sources, conflicts shown, limits stated, and a clear use for BAKAS. "Reviewed" means that a page had an independent review and its required fixes were made. On several pages, nobody independent has checked those fixes or some later edits. **Joff has approved none of the recommendations in these pages.**

| ID | Question | Lead | Informs | Status |
|---|---|---|---|---|
| RB-01 | Who plays hidden-object and story games among Filipino players and worldwide, on which devices, and how do they pay? | Research Lead | Audience, platforms, monetization | Reviewed: [players and platforms](../research/players-and-platforms.md) |
| RB-02 | What do good and bad hidden-object games teach us about lists, hints, difficulty, scene density and story pacing? | Research Lead | Rules, case length | Reviewed: [other hidden-object games](../research/hidden-object-games.md) |
| RB-03 | How large and distinct must an object be on a phone, tablet and PC? | UI/UX Designer | Platforms, art, accessibility | Reviewed: [object size](../ui/object-size.md). Calculated, with no device test |
| RB-04 | For each of the five preliminary cases, which regions tell the story, how do versions differ, and which sources support them? | Folklore Researcher | Supernatural rules, cases | Reviewed: [case traditions](../research/folklore/case-traditions.md) |
| RB-05 | What did homes, roads, vehicles, clothing, work and technology look like in candidate regions and years? | Research Lead | Setting, art | Reviewed: [period references](../research/period-references.md) |
| RB-06 | Which case themes could cause harm or raise the age rating? | Folklore Researcher | Case selection, age rating | Reviewed: [sensitive themes](../research/folklore/sensitive-themes.md) |
| RB-07 | Can we keep one character and one place consistent across several images, at what cost and with what records? | Art Director | Art direction, cutscenes, budget | Method reviewed: [consistency strategy](../art/consistency-strategy.md). Image test not authorized |
| RB-08 | Which engines suit the chosen platforms, zoomable scenes, tap areas, cutscenes, languages and content tools? | Technical Architect | Engine, architecture | Reviewed: [engine comparison](../architecture/engine-comparison.md) and [architecture options](../architecture/architecture-options.md). Based on documents; no engine has been run |
| RB-09 | What are realistic sources, rights and costs for music, sound and voice? | Audio and Sound Designer | Audio, budget | Reviewed: [audio research](../audio/audio-research.md). Based on documents. A later check measured only the rough prototype's sound. No listening test has taken place |
| RB-10 | Which accessibility practices work for games that depend on searching a picture? | Accessibility Specialist, UI/UX Designer | Rules, interface | Reviewed: [accessibility requirements](../ui/accessibility.md). No player has tested them |

The historical, cultural and visual reviewers check this research. They do not lead it, so each finding gets an independent review.

**All five preliminary cases touch real harm.** RB-06 rates *Ang Iyak* and *Hatinggabi* as the highest risk. It rates the other three as medium, each with safeguards. [Sensitive themes](../research/folklore/sensitive-themes.md#short-answer) names who could be hurt and what lowers the risk.

**No community member has read these pages.** For any case, a reader from the chosen town or province should read it before it is final, and [each of the five also needs other readers](../research/folklore/sensitive-themes.md#people-who-should-read-a-case-before-it-is-final). Contacting anyone needs Joff's approval.

## Section 25 coverage

**Joff has approved no topic.** The "Now" column uses these states:

- **Reviewed:** a specialist's page had an independent review, its required fixes were made, and it is on `main`. On several pages, nobody independent has checked those fixes or some later edits.
- **Outline:** a first version exists, but no specialist's page on `main` develops it.

| # | Topic | Now | Still needed | Lead |
|---|---|---|---|---|
| 1 | Game vision and identity | Outline in [vision](vision.md) | Joff's response | Game Planning Lead |
| 2 | Creative pillars | Outline in [pillars](creative-pillars.md) | Joff's response to the review questions | Game Planning Lead |
| 3 | Target audience | Reviewed: [RB-01](../research/players-and-platforms.md) | Joff's choice; we found no public survey of Filipino hidden-object players | Research Lead |
| 4 | Hidden-object specification | Reviewed: [hidden-object rules](../design/gameplay/hidden-object-rules.md) | A drawn desktop layout; paper test | Gameplay Designer |
| 5 | Difficulty and hints | Reviewed: [hidden-object rules](../design/gameplay/hidden-object-rules.md#8-hints) and [level map](../design/gameplay/level-progression.md#level-map) | Paper test, then a software test of the 30-second recharge | Gameplay Designer |
| 6 | Case and level progression | Reviewed: [level progression](../design/gameplay/level-progression.md) | One case mapped to the 6-level shape | Gameplay Designer, Story Orchestrator |
| 7 | Cutscene options | Reviewed: [format comparison](../narrative/cutscenes/format-comparison.md). No image has been made | Joff's choice of art direction, then of format (Q-015). Image cost, repair rate and drift are unknown until he permits an image test. The RB-07 test, as written, [leaves out](../narrative/cutscenes/format-comparison.md#what-would-change-this) new poses, people placed in a scene and places the story has changed | Cutscene Director |
| 8 | Worldbuilding | Open. The folklore evidence (RB-04) is reviewed | Two or three rule sets | Story Orchestrator |
| 9 | Protagonist concepts | Open, four starting types | Two or three developed concepts | Story Orchestrator |
| 10 | Narrative structure | Outline: requirements in [GDD](../design/game-design-document.md#story-requirements-from-gameplay). The first case proposals are in review and not published | A reviewed case outline and overall story options | Story Orchestrator |
| 11 | Folklore research | Reviewed: [RB-04](../research/folklore/case-traditions.md) and [RB-06](../research/folklore/sensitive-themes.md) | A named place for each case, and local readers | Folklore Researcher |
| 12 | Art direction options | Written options are held until Q-027 is answered; none on `main` | Joff's answer on the license (Q-027), then permission for comparison images | Art Director |
| 13 | Character and environment consistency | Reviewed: [written method](../art/consistency-strategy.md). Untested | Permission for the image test | Art Director |
| 14 | Asset production pipeline | The technical part is reviewed: [the path of a picture into the game](../architecture/architecture-options.md#the-path-of-a-picture-into-the-game-topic-14). A written draft of the rest is held until Q-027 is answered | RB-07, and Joff's choice of storage | Art Director, Technical Architect |
| 15 | Audio direction | Reviewed: [audio research](../audio/audio-research.md). This is a proposal, not a finished audio direction | Joff's choice of direction and acting ([Q-017](../management/open-questions.md#for-joff-after-stage-4-research)); rights for each asset; Filipino reading on each platform; checks by local readers ([Q-028](../management/open-questions.md#q-028-may-the-team-contact-people-outside-it)) | Audio and Sound Designer |
| 16 | UI/UX direction | Reviewed: [interface direction](../ui/interface-direction.md) | Art direction; tests on both screens | UI/UX Designer |
| 17 | Accessibility | Reviewed: [accessibility requirements](../ui/accessibility.md) | Joff's answers to its [decisions](../ui/accessibility.md#decisions-this-needs), except how a phone is held, which waits for mobile; tests with disabled players | Accessibility Specialist |
| 18 | Engine and platform options | Reviewed: [engine comparison](../architecture/engine-comparison.md). No engine has run any part of BAKAS | The open platform points (Q-008); permission for the one-room test and the later engine tests, then Joff's choice of engine (Q-018) | Technical Architect |
| 19 | Architecture options | Reviewed: [architecture options](../architecture/architecture-options.md). Nothing is built | A test of one cutscene shot and of saving, on a computer and in browsers, then Joff's choice (Q-018) | Technical Architect |
| 20 | Vertical-slice scope | Outline below. QA's [acceptance criteria](../playtesting/qa-and-playtest-plan.md#proposed-criteria-for-accepting-the-slice) are reviewed | Case choice, cost estimate | Game Planning Lead |
| 21 | MVP scope | Outline below | Case length and cost evidence | Game Planning Lead |
| 22 | Production roadmap | Outline in [roadmap](../management/roadmap.md) | Schedule and budget after the slice estimate | Project Manager |
| 23 | QA and playtesting | Reviewed: [QA and playtesting plan](../playtesting/qa-and-playtest-plan.md) | Permission to invite people, and someone to run sessions | QA and Playtesting |
| 24 | Risks and dependencies | Outline in roadmap | Updates from each discipline | Project Manager |
| 25 | Outstanding decisions | Listed above | Evidence for each choice | Project Manager, Canon and Documentation Steward |

## Slice and MVP

The slice proves quality. The MVP proves that a whole case works. Neither is authorized.

| | Vertical slice | MVP |
|---|---|---|
| Purpose | Test whether the art, play and story work together at final quality | Test whether players finish a case and want another |
| Levels | 1 | 6 |
| Environments | 1 | 4, with 2 revisited in a changed state |
| Finds | 10 listed objects and 1 trace | 60 listed objects and 6 traces |
| Extra pictures | 1 close view of the trace, 1 open container, 1 more full picture if it opens in a container view, and 10 description pictures. **Not decided:** clear drawings or silhouettes. If found objects leave the picture, also a finished background behind each one, up to 10 | 6 close views of traces, 4 open containers, 1 more full picture for each one that opens in a container view, and 60 description pictures, one for each listed object. **Not decided:** clear drawings or silhouettes. If found objects leave the picture, also a finished background behind each one, up to 60 |
| Cutscenes | 2: an opening and a follow-up | 7 |
| [New cutscene art](../narrative/cutscenes/format-comparison.md#the-first-playable-level) | With the recommended format, about 9 pieces, with a limit of 10 | With the recommended format, about 21 pieces, with a provisional limit of 28 |
| Systems | List, trace, one contained object, hint, zoom, simple case file, save, pause and skip, and the [first-launch settings](../ui/accessibility.md#before-the-first-scene) (the collect setting only if Joff agrees) | The same, plus list entries that show a silhouette instead of a name, case selection and replay |
| Audio | Ambience for the scene, the [feedback sounds](../design/game-design-document.md#audio-needs), music for the cutscenes, and all text read aloud in each launch language. If music plays during the search, also 2 or 3 short variations | The same for all 4 environments and all 7 cutscenes. Nobody has estimated the search music for a case |
| Characters | Two people, each with an approved reference sheet. One appears in both cutscenes, from different angles and in different light. The other joins them in one cutscene for a conversation, in two poses drawn from different angles | All of the case's characters, each with an approved reference sheet |
| Left out | List entries that show a silhouette instead of a name, puzzles, scoring, other cases | Scoring, alternate lists, additional cases |

**The object counts are provisional.** An independent check of the team's box model, which uses guessed sizes, found that 10 can fit, even with every object 10% larger. For the first level, the model now also finds layouts that spread them across the picture as our rules require, after we rearranged the room. An independent check repeated the results and passed that version with limits, but it does not show that a drawn picture will pass. No person has tested it. The model uses guessed light and leaves out the shadows that people would cast. No scene has been drawn.

The description pictures are for the descriptions that open from the object list. Each listed object needs one either way. If Joff chooses clear drawings, they replace silhouettes that would also have to be made. In the MVP, the 5 list entries that show a silhouette instead of a name need their silhouettes either way. With silhouettes, those 5 can serve both places, so a generic case needs 60 pictures in all. With clear drawings, it needs 65. Description pictures are separate from the objects painted into the scenes and from the new cutscene art, so do not count them toward the limits of 10 and 28. The 60 comes from the generic six-level case. A real case needs one picture for each object it lists.

**Every description in the slice still has a picture.** The slice leaves out only the list entries that hide an object's name behind a silhouette. Whether the picture in a description is a silhouette or a clear drawing is **OPEN** ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)).

**The slice has a first level's 10 objects and a later level's container.** In our calculations, 10 ordinary objects can fit one desktop scene with some margin, and in a rearranged room the model finds layouts that spread them as our rules require. An independent check repeated the results and passed that version with limits, but it does not show that a drawn picture will pass. In the first room we modeled, twelve can fit too, but more tightly. No picture, device or player has tested this. The container stays, because otherwise containers would go untested. One container can test only one of the two [ways of opening](../design/gameplay/hidden-object-rules.md#5-containers), so the other stays untested. The slice's players will not have played earlier levels, so it must teach searching, hints and containers itself.

**Every level in the generic case has the same 10 objects as the slice.** The slice can therefore show whether 10 stay easy to see and hold attention. It cannot show that 10 fit the other places, so every place still needs a measured layout before the MVP's counts are final.

**Use the slice's timing as a pace, not as the length of every level.** Time each find separately from the arrival, trace and close view. Later levels hide objects in harder ways, so their finds may take longer.

The strongest alternative is 8 objects, if newcomers tire or the drawn scene looks crowded. A level with 10 objects and no container is easier to learn, but proves less.

**We propose two people in the slice, because one person cannot test a conversation.** Every cutscene option relies on people talking. The slice should show whether two people look right together, and whether players can follow who is speaking, before the team draws a whole case that way.

**This adds work for Joff to weigh:** two poses, a second character design and reference sheet, their cultural, historical and consistency checks, and more dialogue to write and to record for the reader in each launch language. With the recommended format, new cutscene art rises from about 7 pieces to 9, and the proposed limit from 8 to 10. With dialogue alone, two people need about 7 pieces. With the combination they need 10, which leaves no reserve. None of this has a cost estimate yet.

The strongest alternative is one person. It needs less art and has fewer chances to drift, but the first conversation would then appear in the MVP. A middle choice keeps two people and drops one opening picture. It needs about 8 pieces but tests the opening less. Show only one person if the chosen case gives no true reason for a second. The case outline decides who that person is and which cutscene they join.

The slice covers each element listed in section 26 of the master prompt. Two checks show whether the art stays consistent:

- **Character:** an independent reviewer compares every appearance of each person with that person's approved reference sheet. Where the two appear together, the reviewer also checks that their scale, light and style match.
- **Environment:** the searchable place also appears in a cutscene from another angle, and the reviewer compares its layout, props and light.

**The conversation needs its own check, which is not written yet.** We propose asking players who was speaking and what they learned from the talk. QA would write the test and its pass mark.

The slice ends by unlocking a next-location card, so progression can be tested without building a second level.

### Which case comes first

**The lean is Case 002, *Huling Biyahe*, with conditions.** It has a small situation, a clear human question, and a benchmark scene already described in section 17. Its creature can also stay unseen. RB-04 supports it as a first case under [eight conditions](../research/folklore/case-traditions.md#is-it-a-sound-first-case), because its subject comes close to real violence. *Ang Puno* is the strongest alternative.

**We propose a small, lit indoor place for the first playable level.** The benchmark scene is a wide, dark, rainy road with few natural objects and poor visibility for searching. The Gameplay Designer [compared a close view of the waiting shed with an indoor kitchen corner](../design/gameplay/level-progression.md#indoor-or-outdoor-for-the-first-level). The indoor place has more surfaces, more kinds of container and enough objects for two visits. On a small phone, most of those containers would need an extra picture. A desktop picture may need fewer. Its light needs care if one lamp lights it. This comparison used written layouts only, and players may find the outdoor scene more exciting.

This does not reject *Huling Biyahe*. The case can open on the road in a cutscene and begin play indoors, if the story gives a true reason for that place. The shed can still appear in a later level. The slice should be indoors too, because our [conditions for the shed](../design/gameplay/level-progression.md#indoor-or-outdoor-for-the-first-level) leave out containers. If the slice opens on the road, the road is a second place to design and check, although only one place is searchable. The recommended format must then fit it within its three opening pictures, and dialogue alone would need one more piece. Count the slice again once its script is chosen.

**The region is OPEN, and the evidence points in different directions.** Period photos favor Central Visayas (RB-05). [Folklore](../research/folklore/case-traditions.md#is-it-a-sound-first-case) favors Mindoro or Bohol, depending on the creature. Each region also has its own recent violence, which a local reader must weigh first.

## Ready to leave pre-production

We propose that Stage 5 is ready for Joff when:

- every one of the 25 topics has a reviewed proposal; where evidence is incomplete, the proposal states the gap and gives options;
- every recommendation names its evidence and its strongest alternative;
- the slice has a cost estimate, acceptance criteria and a plan to test with human players;
- no proposal is described as approved unless the Decision Register records Joff's approval.
