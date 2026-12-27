# BAKAS Pre-production Plan

**Owner:** Game Planning Lead. **Version:** 0.12, 27 Dec 2026. **Review:** version 0.10 changed the first playable level to 10 objects. It passed independent review with minor fixes, which version 0.11 makes. Version 0.12 corrects what it says about containers in the kitchen and the shed, and adds that 10 objects can be tight too. Status labels are defined in the [project vision](vision.md#how-to-read-status).

Pre-production ends when Joff can decide, from evidence, whether to plan a first playable slice. This plan lists the choices he needs to make, the research behind them, and what is missing for the 25-topic proposal in section 25 of the master prompt.

The [roadmap](../management/roadmap.md) holds milestones, dependencies, review gates and risks. The [Decision Register](../management/decision-register.md) and [Open Questions](../management/open-questions.md) hold the official records. All options and recommendations here are **PROPOSED**.

**Reviewed research now informs most of the leans below, but Joff has approved none of them.** Nine of the ten [research briefs](#research-needed) have a reviewed page. The tenth, on image consistency, has a reviewed method, but its image test is not authorized. A review checks that a page is sound. It does not approve what the page recommends.

## Decisions for Joff

Stage 5 brings these to Joff together, with the evidence for each. They are grouped in the order that avoids redoing work.

### First: who, where and on what screen

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Target audience | Filipino players first; hidden-object players worldwide first; horror fans first | Filipino players first, with hidden-object players elsewhere second | A survey or store test showing that the first group rarely plays or pays for this genre. [RB-01](../research/players-and-platforms.md) supports the lean for story, language and testing, but not as an income plan |
| Age rating | All ages; teen; mature | Teen | Themes a case cannot tell honestly at that rating. [RB-06](../research/folklore/sensitive-themes.md#age-rating) warns that even a cigarette could raise it |
| Setting | Late 1990s to early 2000s; present day; an earlier period | Late 1990s to early 2000s, as the master prompt suggests. [RB-05](../research/period-references.md) proposes naming 1998 or 1999, because mobile phones spread fast after that. This plan proposes no region | A story that needs phones and internet, or a region whose folklore and period references do not fit together |
| Platforms | Phones and tablets first; PC first; both at launch | Phones and tablets first, with scenes designed for touch. RB-01 supports phones strongly and is unclear on tablets | Current device data for likely players, or scenes that are unreadable on a phone |
| Smallest supported phone | About the size of an iPhone SE; about the size of a Galaxy A07; no small phones, if PC comes first | The iPhone SE size, as a working assumption | What likely players own, and whether close views leave enough of each place to see |
| Screen direction | Sideways only; sideways and upright | Sideways only at launch, as [RB-10](../ui/accessibility.md#decisions-this-needs) proposes | A trial composition that works upright, or the needs of players whose phone is fixed upright |
| Launch languages | Filipino and English; English only; Filipino only | Filipino and English | Translation cost, or test results on object names |

**Settle the platform, smallest phone and screen direction before anyone frames a scene.** The smallest screen limits how small an object can be, how much of a place fits in the picture and [how many objects fit](../design/gameplay/hidden-object-rules.md#do-the-objects-fit-on-a-phone): with 9 mm tap areas, 10 to 12 on an iPhone SE or up to 14 on a Galaxy A07. Those numbers come from simple test shapes. Ordinary objects at real sizes can need more room, so 12 may not fit every scene, even on the Galaxy A07. Launch language is missing from the master prompt's open list, but it changes object names, text space, subtitles and voice.

### Second: the story foundation

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Supernatural rules | Creatures live secretly among people; they are rare and unproven; each region has its own rules | None yet; the Story Orchestrator should propose. [RB-04](../research/folklore/case-traditions.md) found several conflicting regional versions of each creature, so each case needs one named place | A reader from the chosen place who disputes the version we follow |
| Protagonist | A local investigator; a journalist or researcher; a returning family member; a small team | None yet; the choice must give a natural reason to search every place | A concept that cannot travel between regions |

### Third: how it plays

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Hidden-object rules | [List, then trace; evidence on the list; trace question from the start](../design/gameplay/hidden-object-rules.md#the-choice-for-joff) | List, then trace, with unlimited recharging hints | Test results showing that the trace feels like a delay |
| Collecting a hinted object with the hint button | [A setting that is off by default; always on; never](../design/gameplay/hidden-object-rules.md#collecting-a-hinted-object-with-the-button) | The setting | Players who need it and miss it, or others who use it and skip the search |
| Picture in an object description ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)) | A clear drawing; a silhouette | A clear drawing, as [RB-10](../ui/accessibility.md#decisions-this-needs) proposes | How much more work a clear drawing takes than a silhouette, or tests showing that players manage with silhouettes. The slice needs 10 pictures either way. A generic case needs 73 with clear drawings, or 68 with silhouettes |
| Number of levels in a case | Five levels; six levels; eight to ten levels | Six levels, with no length in minutes. The [margin over five is small](../design/gameplay/level-progression.md#case-length) | Timed play by both kinds of player, a first case with only five true discoveries, and player expectations at the chosen price and platform |

**No case length is set. The earlier 45 to 65 minutes was a planning target, and no player has tested it.** By our calculation, six levels would take an experienced player about 30 to 42 minutes and a newcomer about 61 to 88. Both are untested.

Do not promise a length or set scope, budget or price from these numbers. A paper test may show that they are wrong, but cannot show that they are right. Planning the length of a whole case needs both kinds of player timed in a finished level on a phone. Both tests need Joff's permission.

The [Game Design Document](../design/game-design-document.md#case-length) shows the calculation. The [level progression](../design/gameplay/level-progression.md#case-length) compares 4, 5, 6 and 10 levels.

### Fourth: how it looks and tells the story

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Art direction | Two or three distinct directions, shown with real images | None; an approved comparison must come first. Joff is OK with the forest image as a reference if the world and assets can stay consistent with it ([D-034](../management/decision-register.md#d-034-use-the-forest-image-as-the-visual-reference-if-consistency-holds)). Nobody has shown that yet | How each direction holds up in a searchable scene |
| Cutscene format | [Three options from seven formats](../narrative/cutscenes/format-comparison.md): illustrated dialogue alone; dialogue with one new view of each new place and extra full pictures for the opening and ending; the same with a new full picture at up to three discoveries | The second, with a provisional limit of 28 new pieces for a case. One unpublished draft case may need about 30. Dialogue alone is the strongest alternative | An image test. If new views of a person or place drift, choose dialogue alone. If they hold and a real script needs new pictures at discoveries, consider the third |

### Fifth: how it is built, heard and used

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Engine and architecture | Engine: [Godot 4.8, Flutter or Unity](../architecture/engine-comparison.md#the-choice). Content: [packages that no engine owns; content made inside the engine; a script for each level](../architecture/architecture-options.md#three-ways-to-hold-the-content) | Godot 4.8, only if it passes tests on real phones. Flutter is a close second and Unity is third. With any engine, keep each case as a content package that no engine owns | The [phone tests](#permissions-needed-earlier), above all whether the iPhone screen reader can reach the game's buttons. Platforms and scene needs could also change it |
| Audio direction | [During search](../audio/audio-research.md#two-directions-for-the-same-pictures): place sounds only (A); place sounds with short pieces of the cutscene music (B). [Character acting](../audio/audio-research.md#acting-and-access-are-separate-choices): none; partial; full. Sources: local recordings; licensed libraries; commissioned work; generated audio | A, with original music only in the cutscenes and no character acting. A recorded reader speaks all game text, including Filipino. B is the strongest alternative. Leave generated audio out for now | A listening test in which long searches feel stalled without music, the rights and cost of each source, and the chosen region and languages |
| Interface direction | Controls that look like objects in the case; plain controls that stay out of the way; a mix | A mix, as the reviewed [interface direction](../ui/interface-direction.md) proposes: plain controls during the search, and a mark from the trace that carries into the case file. No choice is needed until there is an art direction | Readability on the smallest screen, and accessibility findings |

**Choosing an audio direction approves no recording, spending or outside contact.** The team has not recorded, generated, bought or listened to anything. Rights for each asset, Filipino reading on iPhone and what makes the music recognizably BAKAS are still **OPEN**.

### Sixth: how much to make, and how to release it

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Slice scope, budget and schedule | One level; two linked levels; a short complete case | One level with two cutscenes and two people on screen, one more than the smallest version needs, described in [slice and MVP](#slice-and-mvp); no budget or schedule yet | Results of the early tests below, and the slice's cost |
| MVP scope | One complete case; several shorter cases | One complete case of 6 levels, with no length promised | Slice cost, timed play, and what players expect for the price |
| Monetization and distribution | One purchase; free first case with paid cases; free with ads | None, but do not design energy limits or paid hints | [RB-01](../research/players-and-platforms.md#what-this-means-for-bakas) compares the options on thin evidence. A price test or a measured share of paying players would say more |

## Permissions needed earlier

Each of these informs a larger decision. None is approved, and none starts from this document.

1. **Concept images during Stage 4.** Joff cannot compare art directions without seeing them, and section 17 calls its consistency test "approved". The team needs his permission for a limited set of test images. The Space will ask him about the first two images of the forest study together with the reviewed Stage 5 proposal, so do not ask him separately. The section 17 test and the comparison of art directions are separate requests ([Q-003](../management/open-questions.md#q-003-may-the-team-make-a-limited-set-of-test-images)).
2. **A paper test with invited people.** It would give a first answer on the trace, the hint pause and the time for each find. It needs [eight people who have not seen the scenes](../design/gameplay/hidden-object-rules.md#paper-test-plan) and a person to draw two scenes by hand. It also needs named people to run the sessions and hold the testers' details. Agents cannot stand in for any of them. The test times four experienced players and four newcomers separately. It can suggest that an estimate is wrong, but it cannot set a case length. Contact with local readers is a separate part of the same request ([Q-028](../management/open-questions.md#q-028-may-the-team-contact-people-outside-it)).
3. **A small gameplay test before the slice plan.** Tap accuracy, zoom and hint waits cannot be judged on paper. We recommend a throwaway test with simple art before paying for slice-quality art ([Q-004](../management/open-questions.md#for-joff-before-specific-work-starts)).
4. **Engine tests on real phones before the slice is built.** A small throwaway app would test [screen readers, scene loading, tap size, one cutscene shot and saving](../architecture/engine-comparison.md#what-only-a-prototype-can-answer). This is a separate request under [Q-018](../management/open-questions.md#for-joff-after-stage-4-research). A yes to the gameplay test in item 3 does not cover it.

## Research needed

Each brief should follow section 13 of the master prompt: several credible sources, conflicts shown, limits stated, and a clear use for BAKAS. "Reviewed" means that an independent reviewer passed the page. **Joff has approved none of the recommendations in these pages.**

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
| RB-09 | What are realistic sources, rights and costs for music, sound and voice? | Audio and Sound Designer | Audio, budget | Reviewed: [audio research](../audio/audio-research.md). Based on documents; nothing has been listened to |
| RB-10 | Which accessibility practices work for games that depend on searching a picture? | Accessibility Specialist, UI/UX Designer | Rules, interface | Reviewed: [accessibility requirements](../ui/accessibility.md). No player has tested them |

The historical, cultural and visual reviewers check this research. They do not lead it, so each finding gets an independent review.

**All five preliminary cases touch real harm.** RB-06 rates *Ang Iyak* and *Hatinggabi* as the highest risk. It rates the other three as medium, each with safeguards. [Sensitive themes](../research/folklore/sensitive-themes.md#short-answer) names who could be hurt and what lowers the risk.

**No community member has read these pages.** For any case, a reader from the chosen town or province should read it before it is final, and [each of the five also needs other readers](../research/folklore/sensitive-themes.md#people-who-should-read-a-case-before-it-is-final). Contacting anyone needs Joff's approval.

## Section 25 coverage

**Joff has approved no topic.** The "Now" column uses these states:

- **Reviewed:** a specialist's page passed independent review and is on `main`.
- **Outline:** a first version exists, but no specialist's page on `main` develops it.

| # | Topic | Now | Still needed | Lead |
|---|---|---|---|---|
| 1 | Game vision and identity | Outline in [vision](vision.md) | Joff's response | Game Planning Lead |
| 2 | Creative pillars | Outline in [pillars](creative-pillars.md) | Joff's response to the review questions | Game Planning Lead |
| 3 | Target audience | Reviewed: [RB-01](../research/players-and-platforms.md) | Joff's choice; we found no public survey of Filipino hidden-object players | Research Lead |
| 4 | Hidden-object specification | Reviewed: [hidden-object rules](../design/gameplay/hidden-object-rules.md) | Smallest phone; paper test | Gameplay Designer |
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
| 15 | Audio direction | Reviewed: [audio research](../audio/audio-research.md). This is a proposal, not a finished audio direction | Joff's choice of direction and acting ([Q-017](../management/open-questions.md#for-joff-after-stage-4-research)); rights for each asset; Filipino reading on iPhone; checks by local readers ([Q-028](../management/open-questions.md#q-028-may-the-team-contact-people-outside-it)) | Audio and Sound Designer |
| 16 | UI/UX direction | Reviewed: [interface direction](../ui/interface-direction.md) | Art direction, smallest phone, tests on devices | UI/UX Designer |
| 17 | Accessibility | Reviewed: [accessibility requirements](../ui/accessibility.md) | Joff's answers to its [six decisions](../ui/accessibility.md#decisions-this-needs); tests with disabled players | Accessibility Specialist |
| 18 | Engine and platform options | Reviewed: [engine comparison](../architecture/engine-comparison.md). No engine has been run | Joff's choice of platforms (Q-008); permission for the phone tests, then his choice of engine (Q-018) | Technical Architect |
| 19 | Architecture options | Reviewed: [architecture options](../architecture/architecture-options.md). Nothing is built | The phone test of one cutscene shot, then Joff's choice (Q-018) | Technical Architect |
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
| Finds | 10 listed objects and 1 trace | 68 listed objects and 6 traces |
| Extra pictures | 1 close view of the trace, 1 open container, 1 more full picture if it opens in a container view, and 10 description pictures. **Not decided:** clear drawings or silhouettes | 6 close views of traces, 4 open containers, 1 more full picture for each one that opens in a container view, and 68 description pictures, one for each listed object. **Not decided:** clear drawings or silhouettes |
| Cutscenes | 2: an opening and a follow-up | 7 |
| [New cutscene art](../narrative/cutscenes/format-comparison.md#the-first-playable-level) | With the recommended format, about 9 pieces, with a limit of 10 | With the recommended format, about 21 pieces, with a provisional limit of 28 |
| Systems | List, trace, one contained object, hint, zoom, simple case file, save, pause and skip, and the [first-launch settings](../ui/accessibility.md#before-the-first-scene) (the collect setting only if Joff agrees) | The same, plus list entries that show a silhouette instead of a name, case selection and replay |
| Audio | Ambience for the scene, the [feedback sounds](../design/game-design-document.md#audio-needs), music for the cutscenes, and all text read aloud in each launch language | The same for all 4 environments and all 7 cutscenes |
| Characters | Two people, each with an approved reference sheet. One appears in both cutscenes, from different angles and in different light. The other joins them in one cutscene for a conversation, in two poses drawn from different angles | All of the case's characters, each with an approved reference sheet |
| Left out | List entries that show a silhouette instead of a name, puzzles, scoring, other cases | Scoring, alternate lists, additional cases |

The object counts assume a phone as small as the iPhone SE and 9 mm tap areas.

The description pictures are for the descriptions that open from the object list. Each listed object needs one either way. If Joff chooses clear drawings, they replace silhouettes that would also have to be made. In the MVP, the 5 list entries that show a silhouette instead of a name need their silhouettes either way. With silhouettes, those 5 can serve both places, so a generic case needs 68 pictures in all. With clear drawings, it needs 73. Description pictures are separate from the objects painted into the scenes and from the new cutscene art, so do not count them toward the limits of 10 and 28. The 68 comes from the generic six-level case. A real case needs one picture for each object it lists.

**Every description in the slice still has a picture.** The slice leaves out only the list entries that hide an object's name behind a silhouette. Whether the picture in a description is a silhouette or a clear drawing is **OPEN** ([Q-029](../management/open-questions.md#for-joff-after-stage-4-research)).

**The slice has a first level's 10 objects and a later level's container.** Ordinary objects at real sizes need more room on a small phone. On paper, 12 of them make a tight scene on an iPhone SE, although a careful layout might still work. Even 10 can be tight where a lamp or another fixed thing takes room. No picture, phone or player has tested this. The container stays, because otherwise containers would go untested. One container can test only one of the two [ways of opening](../design/gameplay/hidden-object-rules.md#5-containers), so the other stays untested. The slice's players will not have played earlier levels, so it must teach searching, hints and containers itself.

**The slice does not test a level with 12 objects,** the size of four of the six levels in the generic case. It cannot show whether 12 fit, stay easy to see or hold attention. Before the MVP's counts are final, every place needs a measured layout with its full list. If all four levels dropped to 10, a case would have 60 listed objects and 66 finds.

**Use the slice's timing as a pace, not as the length of every level.** Time each find separately from the arrival, trace and close view. To estimate a 12-object level, add two finds at each group's own pace and leave the rest unchanged. With our untested paces, that adds about 0.4 to 0.7 minutes for experienced players and 1.3 to 2 minutes for newcomers. A fuller scene may also slow every find, so call the result calculated until a 12-object level has been timed.

The strongest alternative is 12 objects. Choose it only if a measured layout shows that they fit, which is more likely if the smallest phone is larger than an iPhone SE ([Q-008](../management/open-questions.md)). Using only small objects would also make 12 easier to fit, but the place would look less natural. A level with 10 objects and no container is easier to learn, but proves less.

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

**We propose a small, lit indoor place for the first playable level.** The benchmark scene is a wide, dark, rainy road with few natural objects and poor visibility for searching. The Gameplay Designer [compared a close view of the waiting shed with an indoor kitchen corner](../design/gameplay/level-progression.md#indoor-or-outdoor-for-the-first-level). The indoor place has more surfaces, more kinds of container and enough objects for two visits. On a small phone, most of those containers would need an extra picture. Its light needs care if one lamp lights it. This comparison used written layouts only, and players may find the outdoor scene more exciting.

This does not reject *Huling Biyahe*. The case can open on the road in a cutscene and begin play indoors, if the story gives a true reason for that place. The shed can still appear in a later level. The slice should be indoors too, because our [conditions for the shed](../design/gameplay/level-progression.md#indoor-or-outdoor-for-the-first-level) leave out containers. If the slice opens on the road, the road is a second place to design and check, although only one place is searchable. The recommended format must then fit it within its three opening pictures, and dialogue alone would need one more piece. Count the slice again once its script is chosen.

**The region is OPEN, and the evidence points in different directions.** Period photos favor Central Visayas (RB-05). [Folklore](../research/folklore/case-traditions.md#is-it-a-sound-first-case) favors Mindoro or Bohol, depending on the creature. Each region also has its own recent violence, which a local reader must weigh first.

## Ready to leave pre-production

We propose that Stage 5 is ready for Joff when:

- every one of the 25 topics has a reviewed proposal; where evidence is incomplete, the proposal states the gap and gives options;
- every recommendation names its evidence and its strongest alternative;
- the slice has a cost estimate, acceptance criteria and a plan to test with human players;
- no proposal is described as approved unless the Decision Register records Joff's approval.
