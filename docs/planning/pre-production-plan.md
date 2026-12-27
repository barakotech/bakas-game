# BAKAS Pre-production Plan

**Owner:** Game Planning Lead. **Version:** 0.2, 27 Dec 2026. Status labels are defined in the [project vision](vision.md#how-to-read-status).

Pre-production ends when Joff can decide, from evidence, whether to plan a first playable slice. This plan lists the choices he needs to make, the research behind them, and what is missing for the 25-topic proposal in section 25 of the master prompt.

The [roadmap](../management/roadmap.md) holds milestones, dependencies, review gates and risks. The [Decision Register](../management/decision-register.md) and [Open Questions](../management/open-questions.md) hold the official records. All options and recommendations here are **PROPOSED**.

**No outside research has been done for this version.** The leans below come from the master prompt and design reasoning. Stage 4 must test them before Joff is asked to decide.

## Decisions for Joff

None of these is needed to finish Stage 2. They are grouped in the order that avoids redoing work.

### First: who, where and on what screen

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Target audience | Filipino players first; hidden-object players worldwide first; horror fans first | Filipino players first, with hidden-object players elsewhere second | Evidence that the first group is too small or rarely plays this genre |
| Age rating | All ages; teen; mature | Teen | Themes a case cannot tell honestly at that rating |
| Setting | Late 1990s to early 2000s; present day; an earlier period | Late 1990s to early 2000s, as the master prompt suggests | Weak period references, or a story that needs phones and internet |
| Platforms | Phones and tablets first; PC first; both at launch | Phones and tablets first, with scenes designed for touch | Audience research, store costs, or scenes that are unreadable on a phone |
| Launch languages | Filipino and English; English only; Filipino only | Filipino and English | Translation cost, or test results on object names |

**Platforms belong in this first group.** The smallest screen limits how small an object can be, how many fit in a scene and how the art is framed. Launch language is missing from the master prompt's open list, but it changes object names, text space, subtitles and voice.

### Second: the story foundation

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Supernatural rules | Creatures live secretly among people; they are rare and unproven; each region has its own rules | None yet; the Story Orchestrator should propose after folklore research | Conflicts between regional traditions |
| Protagonist | A local investigator; a journalist or researcher; a returning family member; a small team | None yet; the choice must give a natural reason to search every place | A concept that cannot travel between regions |

### Third: how it plays

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Hidden-object rules | List and trace; list only; several equal modes | List and trace, with unlimited recharging hints | Test results showing the trace adds delay |
| Case length | Fewer than six levels; six levels; more than six levels | 6 levels. The original target of 45 to 65 minutes is untested and under review. | Player expectations at the chosen price and platform |

### Fourth: how it looks and tells the story

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Art direction | Two or three distinct directions, shown with real images | None; an approved comparison must come first | How each direction holds up in a searchable scene |
| Cutscene format | Dialogue scenes only; a mix of stills, motion comics and dialogue; full animation | The mix, with a limit on new images | Measured cost and character drift |

### Fifth: how it is built, heard and used

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Engine and architecture | To be shortlisted by the Technical Architect | None | Platforms, scene needs and content tools |
| Audio direction | Licensed, commissioned or generated sources; with or without voices | None | Rights, cost and language choice |
| Interface direction | Controls that look like objects in the case; plain controls that stay out of the way; a mix | None; it must follow the chosen art direction | Readability on the smallest screen, and accessibility findings |

### Sixth: how much to make, and how to release it

| Decision | Options | Current lean | What could change it |
|---|---|---|---|
| Slice scope, budget and schedule | One level; two linked levels; a short complete case | One level with two cutscenes, described in [slice and MVP](#slice-and-mvp); no budget or schedule yet | Results of the two early tests below |
| MVP scope | One complete case; several shorter cases | One complete case of 6 levels | Slice cost, and what players expect for the price |
| Monetization and distribution | One purchase; free first case with paid cases; free with ads | None, but do not design energy limits or paid hints | Audience and platform research |

## Two permissions needed earlier

Both are small tests that inform a larger decision. Neither is approved, and neither starts from this document.

1. **Concept images during Stage 4.** Joff cannot compare art directions without seeing them, and section 17 calls its consistency test "approved". We need his permission to make a limited set of test images, with a fixed cost, before the art decision.
2. **A small gameplay test before the slice plan.** Hint timing, object size and the trace cannot be judged on paper alone. We recommend a throwaway test with simple art before paying for slice-quality art. Paper tests can start without any software.

## Research needed

Each brief should follow section 13 of the master prompt: several credible sources, conflicts shown, limits stated, and a clear use for BAKAS.

| ID | Question | Lead | Informs |
|---|---|---|---|
| RB-01 | Who plays hidden-object and story games among Filipino players and worldwide, on which devices, and how do they pay? | Research Lead | Audience, platforms, monetization |
| RB-02 | What do good and bad hidden-object games teach us about lists, hints, difficulty, scene density and story pacing? | Research Lead, Gameplay Designer | Rules, case length |
| RB-03 | How large and distinct must an object be on a phone, tablet and PC? | Gameplay Designer, UI/UX Designer | Platforms, art, accessibility |
| RB-04 | For each of the five preliminary cases, which regions tell the story, how do versions differ, and which sources support them? | Folklore Researcher | Supernatural rules, cases |
| RB-05 | What did homes, roads, vehicles, clothing, work and technology look like in candidate regions and years? | Research Lead | Setting, art |
| RB-06 | Which case themes could cause harm or raise the age rating? | Folklore Researcher | Case selection, age rating |
| RB-07 | Can we keep one character and one place consistent across several images, at what cost and with what records? | Art Director | Art direction, cutscenes, budget |
| RB-08 | Which engines suit the chosen platforms, zoomable scenes, tap areas, cutscenes, languages and content tools? | Technical Architect | Engine, architecture |
| RB-09 | What are realistic sources, rights and costs for music, sound and voice? | Audio and Sound Designer | Audio, budget |
| RB-10 | Which accessibility practices work for games that depend on searching a picture? | Accessibility Specialist, UI/UX Designer | Rules, interface |

The historical, cultural and visual reviewers check this research. They do not lead it, so each finding gets an independent review.

Four points need care in RB-04 and RB-06. They are concerns to check, not findings:

- Creature stories can attach stigma to real provinces and communities.
- *Ang Iyak* involves a crying infant and may touch on child death.
- *Huling Biyahe* and *Hatinggabi* involve disappearances, which also have a real political history in the Philippines.
- *Ang Puno* and *Ang Nawawalang Barangay* may touch on land, displacement or Indigenous communities.

## Section 25 coverage

"Draft" means a first proposal exists. "Direction only" means the master prompt gives guidance and no option has been developed.

| # | Topic | Now | Still needed | Lead |
|---|---|---|---|---|
| 1 | Game vision and identity | Draft in [vision](vision.md) | Joff's response | Game Planning Lead |
| 2 | Creative pillars | Draft in [pillars](creative-pillars.md) | Joff's response to the review questions | Game Planning Lead |
| 3 | Target audience | Draft lean | RB-01 | Research Lead |
| 4 | Hidden-object specification | Draft in [GDD](../design/game-design-document.md) | RB-02, RB-03, paper test | Gameplay Designer |
| 5 | Difficulty and hints | Draft in GDD | RB-02, playtest | Gameplay Designer |
| 6 | Case and level progression | Draft in GDD | One case mapped to the 6-level shape | Gameplay Designer, Story Orchestrator |
| 7 | Cutscene options | Draft comparison in GDD | RB-07, cost for each format | Cutscene Director |
| 8 | Worldbuilding | Open | RB-04, then two or three rule sets | Story Orchestrator |
| 9 | Protagonist concepts | Open, four starting types | Two or three developed concepts | Story Orchestrator |
| 10 | Narrative structure | Requirements in GDD | Case outline and overall story options | Story Orchestrator |
| 11 | Folklore research | Not started | RB-04, RB-06 | Folklore Researcher |
| 12 | Art direction options | Not started | Concept image permission, then two or three directions | Art Director |
| 13 | Character and environment consistency | Direction only | RB-07 | Art Director |
| 14 | Asset production pipeline | Direction only | RB-07, storage and record format | Art Director, Technical Architect |
| 15 | Audio direction | Needs listed in GDD | RB-09 | Audio and Sound Designer |
| 16 | UI/UX direction | Needs listed in GDD | Screen flow after the platform choice | UI/UX Designer |
| 17 | Accessibility | Draft minimums in GDD | RB-10 | Accessibility Specialist |
| 18 | Engine and platform options | Platform lean only | RB-01, RB-03, RB-08 | Technical Architect |
| 19 | Architecture options | Direction only | RB-08 | Technical Architect |
| 20 | Vertical-slice scope | Draft below | Case choice, cost estimate | Game Planning Lead |
| 21 | MVP scope | Draft below | Case length and cost evidence | Game Planning Lead |
| 22 | Production roadmap | Draft in [roadmap](../management/roadmap.md) | Schedule and budget after the slice estimate | Project Manager |
| 23 | QA and playtesting | Playtest questions in GDD | Test plan and access to human players | QA and Playtesting |
| 24 | Risks and dependencies | Draft in roadmap | Updates from each discipline | Project Manager |
| 25 | Outstanding decisions | Draft above | Evidence for each choice | Project Manager, Canon and Documentation Steward |

**Stage 4's starting list does not cover every topic.** Section 24 names seven roles, and the master prompt allows more specialists when they are needed. We recommend adding these at the point where their work begins:

| Add | When | For |
|---|---|---|
| UI/UX Designer and Accessibility Specialist | At the start of RB-03 | RB-03, RB-10 and topics 16 and 17; their object-size findings inform the platform choice |
| Technical Architect | When RB-01 and RB-03 have platform evidence | RB-08 and topics 14, 18 and 19 |
| Cutscene Director | When RB-07 starts | Topic 7, so cutscene formats and image consistency are costed together |
| Audio and Sound Designer | When the setting proposal is ready for review | RB-09 and topic 15 |
| QA and Playtesting | When the gameplay rules enter review | Topic 23, including access to human players |
| Historical, cultural and visual reviewers | When the first work in their field is ready | Independent review of RB-04 to RB-07 |

## Slice and MVP

The slice proves quality. The MVP proves that a whole case works. Neither is authorized.

| | Vertical slice | MVP |
|---|---|---|
| Purpose | Test whether the art, play and story work together at final quality | Test whether players finish a case and want another |
| Levels | 1 | 6 |
| Environments | 1 | 4, with 2 revisited in a changed state |
| Finds | 12 listed objects and 1 trace | 70 listed objects and 6 traces |
| Cutscenes | 2: an opening and a follow-up | 7 |
| Systems | List, trace, one contained object, hint, zoom, simple case file, save, pause and skip, basic settings | The same, plus silhouettes, case selection and replay |
| Audio | Ambience for the scene, sounds for a find, a wrong tap and a trace, and music for the cutscenes | The same for all 4 environments, with music for the whole case |
| Characters | One character shown in both cutscenes, from different angles and in different light | All of the case's characters, each with an approved reference sheet |
| Left out | Silhouettes, puzzles, scoring, other cases | Scoring, alternate lists, additional cases |

The slice covers each element listed in section 26 of the master prompt. Two checks show whether the art stays consistent:

- **Character:** an independent reviewer compares every appearance of the character with one approved reference sheet.
- **Environment:** the searchable place also appears in a cutscene from another angle, and the reviewer compares its layout, props and light.

The slice ends by unlocking a next-location card, so progression can be tested without building a second level.

### Which case comes first

**The lean is Case 002, *Huling Biyahe*.** It has a small situation, a clear human question, and a benchmark scene already described in section 17. Its creature can also stay unseen.

Its weakness is the setting of that scene. A wide, dark, rainy road has few natural objects and poor visibility for searching. We recommend a close view of the waiting shed and tricycle, where belongings, posters and lamplight give players something fair to search. The Gameplay Designer should check this against an indoor scene from Case 001, *Hatinggabi*, before Joff chooses.

This choice depends on folklore research. If RB-04 or RB-06 finds a serious problem with the case, choose another.

## Ready to leave pre-production

We propose that Stage 5 is ready for Joff when:

- every one of the 25 topics has a reviewed proposal; where evidence is incomplete, the proposal states the gap and gives options;
- every recommendation names its evidence and its strongest alternative;
- the slice has a cost estimate, acceptance criteria and a plan to test with human players;
- no proposal is described as approved unless the Decision Register records Joff's approval.
