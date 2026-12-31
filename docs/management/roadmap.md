# BAKAS Roadmap

**Owner:** Project Manager. **Current phase:** pre-production. Stages 2 and 3 have met their exit conditions, and Stage 4 is in progress. **Production is not approved.**

This roadmap orders the work from project setup to a decision on full production. It says what each stage needs, who reviews it, and what only Joff, the project owner, can approve.

Stages 1 to 5 follow section 24 of the [BAKAS Master Prompt v2.0](master-prompt.md), which Joff told the team to follow. The approval gates after Stage 5 come from sections 23, 26 and 28 of that prompt. The content, scope and budget of those later steps are **PROPOSED**. There are no calendar dates because Joff has not approved a production schedule.

**Art and asset design are the team's top priority** ([D-035](decision-register.md#d-035-put-art-and-asset-design-first)). The Space reads this as putting visual quality and consistency first while other pre-production work continues in parallel. It does not approve a style, images, spending or production. **For now, a rough playable version comes before art work** ([D-038](decision-register.md#d-038-make-a-rough-playable-version-first)). By the Space's reading, art tests and planning that is not essential wait until the Space lifts the hold. Joff also requires it to feel scary, with *Mystery Case Files* as the reference ([D-039](decision-register.md#d-039-make-it-feel-scary-like-mystery-case-files)). On 27 Dec 2026 he accepted the darker pictures in the prototype's second version and asked the team to keep them consistent ([D-040](decision-register.md#d-040-accept-the-prototypes-darker-pictures-and-keep-them-consistent)). By the Space's reading, that look is the direction for the prototype. It does not choose the art style. On 28 Dec 2026 he said that the prototype's play, mood and dialogue scene are OK, and asked for more changes to it ([D-041](decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). He has not said whether those changes bind the finished game. The Space has also asked for the first-level, interface and sound reviews to continue.

This file tracks sequence, status and risks. The [Decision Register](decision-register.md) is the authority on what is approved, and [Open Questions](open-questions.md) holds what is not yet settled.

## Milestones

| Milestone | Status | Exit condition |
|---|---|---|
| Stage 1: Environment and capability check | Passed 27 Dec 2026 | Joff chose the Orb; repository, models and orchestration checked |
| Stage 2: Management and documentation | Exit condition met 27 Dec 2026 | `AGENTS.md`, initial planning documents, Decision Register, Open Questions, Agent Registry, Skill Registry and this roadmap are independently reviewed and verified on `main` |
| Stage 3: Agents and skills | Exit condition met 27 Dec 2026; the Space judged that the discovery check and the first two agent runs meet the discovery and use requirement. A [new thread](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c) found all 29 skills, and [another](https://ampcode.com/threads/T-891c4f06-ff4c-4b7c-a070-1a97b5b9238d) found all 30 agents without being given an ID. Three agents had run when the stage closed: `bakas-design-review` on [Opus](https://ampcode.com/threads/T-01a2b5c5-729c-7256-a4ab-2cc514e95189), `bakas-visual-review` on [Astra](https://ampcode.com/threads/T-01a2b5d5-c300-768d-8fa6-67fa2b6e9ca5) and `bakas-code-reviewer` on [Opus](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79). Each of the others is validated separately when it first completes a task. The last run did not have the agent launcher among the tools it reported, and the launcher's permission check refused it. Amp's model list omits all 30 | Initial agent definitions and the 29 listed skills are on `main`; a newly started agent has discovered and used them; delegation and reporting procedures and actual model assignments are documented |
| Stage 4: Research and creative planning | In progress since 27 Dec 2026. **On `main` after independent review:** audience, folklore and period research, game rules and level progression, interface, accessibility, the written consistency method, the QA plan, the engine and architecture options, the audio research, and the [cutscene format comparison](../narrative/cutscenes/format-comparison.md). The pages on players, game rules, interface, accessibility, testing, engine, architecture, audio and cutscenes now put desktop first ([D-037](decision-register.md#d-037-put-desktop-first-then-web-then-mobile)). Each page says what its review covered. The pre-production plan [lists each topic's state](../planning/pre-production-plan.md#section-25-coverage). **In review:** the first story proposals. **Passed review but held** until Joff answers the license question ([Q-027](open-questions.md#q-027-which-license-should-cover-the-story-art-and-design-work)): art options, the asset pipeline and the plan to test the forest image he conditionally supports ([D-034](decision-register.md#d-034-use-the-forest-image-as-the-visual-reference-if-consistency-holds)). No image is authorized. A topic counts as done only when its reviewed document is on `main` | Every topic in section 25 has sourced findings or a proposal from a named contributor, and each has passed independent review; this includes technical, interface, accessibility, audio and QA specialists |
| Stage 5: Consolidated pre-production proposal | Not closed. The reviewed proposal has been with Joff since 27 Dec 2026, and he has not answered | One proposal covers the 25 topics in section 25, passes independent review and reaches Joff. The pre-production plan [also proposes](../planning/pre-production-plan.md#ready-to-leave-pre-production) that the slice has a cost estimate first. **That test is not met.** Joff decides whether to discuss the proposal without it. A yes would not approve a budget, and the detailed slice plan would still need the estimate |
| Owner decision on foundations | Not started | Joff has approved the foundations, which are decisions 1 to 5 [below](#decisions-needed-from-joff-in-order), and the Decision Register records it; rejected items are revised and returned |
| Detailed vertical-slice plan | Not started | Joff approves scope, budget, schedule and acceptance criteria for one polished playable slice |
| Vertical-slice build | Not authorized | Joff authorizes the start; the finished slice then passes its acceptance gate |
| Full production | Not authorized | Requires a validated slice and separate approval from Joff |

The Space, a coordinating agent, decides when role threads start and advances stages. Moving to a new stage is not Joff's approval of any proposal. The Project Manager coordinates work between the threads, reports when an exit condition is met, and reactivates the Canon and Documentation Steward when a decision needs recording.

Stage 5 proposes an outline slice and MVP scope. The detailed slice plan follows Joff's approval of the foundations.

## Dependencies

Work in the first column cannot be **approved** until the items in the second column are settled. Stages 4 and 5 can draft options earlier, using assumptions labelled PROPOSED. The first two rows are stricter: that work cannot **start** until its dependency is met.

| Work | Depends on | Why |
|---|---|---|
| Agent definitions and skills | Stage 2 documents on `main` | Other Orbs see only pushed work, and skills must point to authoritative documents |
| Stage 4 threads | Stage 3 exit condition met; this does not require all 30 agents to have run or all 29 skills to have been used | Specialists need the same rules and approval limits |
| Setting and period | Folklore, cultural and historical research | The choice needs reliable references for the place and years |
| Supernatural rules | Folklore research; setting and period | Traditions differ by region, and a rule set for one case binds later cases |
| Protagonist and recurring characters | Setting and period | Time and place shape clothing, work, technology and language |
| Case stories | Supernatural rules; protagonist; the larger story; folklore research | Each case must follow the same rules, suit the person investigating and move the larger story forward ([D-042](decision-register.md#d-042-relate-the-stories-to-one-big-narrative)) |
| Hidden-object rules and number of levels | Game research; target audience; desktop screen size; launch languages | Player age, screen size and input method affect difficulty and object size, and language affects object names |
| Framing of any game scene | Joff's choice between framing for desktop now and fitting a phone from the start ([Q-008](open-questions.md#for-joff-after-stage-4-research)); desktop screen size | The choice changes how large objects must be and how much of a place fits in every picture |
| Art direction | Setting and period; hidden-object visibility needs | Each option must show believable places and readable objects |
| Cutscene format | Art direction; production-cost comparison | The format sets how many illustrations each case needs |
| Art Bible | Art direction | The master prompt bars an official style without Joff's approval |
| Character and creature reference sheets | Art Bible; approved characters and supernatural rules | A sheet fixes details that stories and later images must follow |
| Interface direction | Platform order (desktop, web, then mobile), audience and art direction | Input method, screen size and visual style come from these |
| Audio direction | Setting and cutscene format | Place and period shape the ambience; the format sets voice and music needs |
| Engine and architecture | Platform order, operating systems, scene needs and cutscene format | The engine must serve these needs on desktop and web first, and later on mobile, so it is not chosen first |
| Detailed vertical-slice plan | Decisions 1 to 5 | A slice built on open questions would have to be rebuilt |

A key chain runs from folklore and period research to setting, art direction, the Art Bible and then slice assets. Setting research therefore goes ahead of other research, because the art depends on it (PROPOSED).

## Review gates

A deliverable's creator cannot be its only reviewer. A failed review produces written findings, a revision and a second review. Agreement between agents does not count as Joff's approval.

The master prompt does not name reviewers for the Stage 2 documents, agents and skills, technical options or the consolidated proposal, or give the Accessibility Specialist a place in the interface and audio gate. Those assignments are the Project Manager's proposal.

| Gate | Reviewer | What passes | Joff's approval |
|---|---|---|---|
| Stage 2 documents | Project Manager for the other leads' work; a separate agent for the roadmap | Matches the master prompt, separates proposals from decisions, has no contradictions or broken links | Not needed to save to `main`; proposals stay unapproved |
| Agents and skills | An agent that did not write them | Fields required by sections 10.3 and 11 are present, and discovery works in a new thread | Not needed for the listed set; additions follow section 10.4 |
| Folklore, culture and history | Cultural Authenticity Reviewer and Historical Accuracy Reviewer | Claims have checkable sources, regional conflicts are shown, fiction is labelled | Needed before a fictional version becomes canon |
| Story, cases and cutscenes | Mystery and Puzzle Expert; Creative Quality Director; blind reader where practical | The story is original, clues support the ending, and a continuity review finds no contradictions | Needed for canon |
| Gameplay | Game Design Expert; Creative Quality Director | Supports the hidden-object core, with player risks and playtests named | Needed for major rules |
| Art direction | Visual Consistency Reviewer, Cultural Authenticity Reviewer and Creative Quality Director, using the actual images | Options are original, consistent, culturally believable and playable | Needed to select a style |
| Interface and audio direction | Creative Quality Director; Accessibility Specialist | Readable, usable and consistent with the art direction and setting | Needed for the overall direction |
| Technical options | Software Engineer, reviewing the Technical Architect's proposal | Tradeoffs, evidence and feasibility are stated | Needed for engine, platform and architecture |
| Consolidated proposal | Game Design Expert and Creative Quality Director | All 25 topics covered, with evidence, risks and clear choices | Needed for every foundational decision |
| Start of implementation | Project Manager checks that foundations and slice plan are approved and recorded | Scope and acceptance criteria are complete; the Art Bible and the reference sheets the slice needs are approved | Explicit approval always needed |
| Vertical-slice acceptance | Code Reviewer, QA and Playtesting, and Creative Quality Director | Section 26 goals met, with human playtest evidence (PROPOSED) | Needed before full production |

### Saving to `main`

Joff said on 27 December 2026: "Save it staright to main, I will tell you later if pull requests is needed at a certain stage of the develoment. I need to kick start the autodev in the beginning until we get to a certain good progress".

Documents therefore go straight to `main`, and the team reviews them first as a working rule. Joff has not defined "autodev" or "good progress", so neither counts as approval to start implementation. He later asked for the threads to "work on their own for now" ([D-032](decision-register.md#d-032-let-the-threads-work-on-their-own-for-now)), so they run without routine check-ins until the reviewed Stage 5 proposal is ready for him. That end point is the Space's reading. It does not authorize images, prototypes or production. A push to `main` publishes a document; **it does not turn a proposal inside it into an approved decision**.

The Space chose the Project Manager as the only one who integrates and publishes independently reviewed pre-production work through Stages 4 and 5. That is the Space's coordination choice under Joff's instruction above, not his own decision, and it does not authorize production.

## Risks

Likelihood and impact are the Project Manager's judgment, not measurements. The Project Manager holds each risk until its owner is active.

| ID | Risk | Likelihood | Impact | Response | Owner |
|---|---|---|---|---|---|
| R-01 | A proposal is read as approved because it is on `main` | High | High | Label status in every document; check it at each gate | Canon and Documentation Steward |
| R-02 | Folklore is flattened, stereotyped or wrongly sourced | Medium | High | Record region and source; use the culture and history gate; propose human cultural readers before canon is approved | Folklore Researcher |
| R-03 | Characters and places drift between generated images, and cutscenes may need more art than levels: an untested estimate is 42 to 79 stills per proposed 6-level case if every shot is new | High | High | Limit and reuse illustrations: the [format comparison](../narrative/cutscenes/format-comparison.md) proposes 21 newly drawn pieces for such a case and a provisional limit of 28, both untested. One unpublished draft case came close to 28 and may need about 30. Seek approval to run the section 17 consistency test, and report the result before Joff chooses an art direction. Until then, the Stage 5 proposal says that consistency is untested | Art Director |
| R-04 | Images cannot be reproduced exactly because the current image tool exposes no seed | High | Medium | Keep every other record section 16.1 requires, plus the original output files | Art Director |
| R-05 | No built-in music or sound generator was found in Stage 1 | High | Medium | Limit early work to audio direction; compare licensed, commissioned and generated sources | Audio and Sound Designer |
| R-06 | Scope grows beyond a hidden-object game | Medium | High | Check additions against the pillars and send scope changes to Joff | Project Manager |
| R-07 | Agent reviews miss what real players would notice | High | High | Plan human playtests before the slice is accepted | QA and Playtesting |
| R-08 | Direct pushes to `main` spread mistakes to every later thread | Medium | Medium | Review first; only the Project Manager integrates and pushes independently reviewed pre-production work through Stage 5, by the Space's choice; revert bad commits without rewriting history; name who pushes before any work after Stage 5 | Project Manager |
| R-09 | Work left in an Orb is lost or invisible to other threads | Medium | High | Import finished work and push it promptly; an unpinned Orb is deleted after 7 idle days | Project Manager |
| R-10 | Too many open choices reach Joff at once | Medium | Medium | Bring a few options with a recommendation, in dependency order | Project Manager |
| R-11 | Running many threads costs more than expected | Medium | Medium | Recommend threads only when work is ready; report Orb and image costs at each stage | Project Manager |
| R-12 | The game resembles an existing title, uses assets with unclear rights, or looks like generic AI art | Medium | High | Record provenance for every asset, bar proprietary assets, and check originality at creative gates | Creative Quality Director |
| R-13 | Scenes made for a desktop screen do not work on a phone later, or the engine cannot run the game well in a browser | High | Medium | Keep layered originals; compare engines for all three platforms before choosing one; tell Joff what a later mobile version may need to redraw | Technical Architect, Art Director |
| R-14 | The first level is planned on calculated object counts, sizes and times, and a real picture or player shows that they are wrong | High | High | Label the numbers as calculated; use the object model only as a guide, because it passed its independent check with limits; once Joff permits each step, measure the first real picture and test it with players before fixing the counts for more levels | Gameplay Designer, UI/UX Designer |
| R-15 | The web version loses progress, because a browser crashes or deletes the save | Medium | High | Finish each save before showing its result; warn the player that a browser may delete progress, and offer a save file to download ([`PROPOSED`](../architecture/architecture-options.md#saving-in-a-browser)); ask Joff what the web version should promise; once he permits a build, test forced closes in every supported browser | Technical Architect |
| R-16 | Screen reader users cannot use the web version's menus, list and dialogue, because Godot has no screen reader support in browsers, and nobody has tried our browser preview with a screen reader | High | High | Once Joff permits the engine tests, check a screen reader in both versions of the one-room test, using the team's own page layer for Godot; if the option we test fails only in a browser, let Joff choose between a repair, a stated limit and another option | Technical Architect, Accessibility Specialist |

## Decisions needed from Joff, in order

Stage 5 should bring evidence and a recommendation for each one. The order is **PROPOSED**, and the [pre-production plan](../planning/pre-production-plan.md) gives the options.

We propose asking Joff for four smaller permissions earlier. **None is authorized yet.**

- With the Stage 5 proposal, and before the art decision below: a small set of test images. The forest study comes first, because it tests the condition Joff set. Joff was asked about its first two images with the reviewed proposal on 27 Dec 2026 and has not answered ([Q-003](open-questions.md#q-003-may-the-team-make-a-limited-set-of-test-images)). The Space has put them on hold while the rough playable version comes first ([D-038](decision-register.md#d-038-make-a-rough-playable-version-first)). They still need his explicit yes. Do not remind him. The section 17 road test and the comparison of art directions are separate requests.
- During Stage 4 or 5: contact with people outside the team, in three parts he can answer separately ([Q-028](open-questions.md#q-028-may-the-team-contact-people-outside-it)). Local readers, starting with Bohol for the forest test picture, and readers with the experience some themes need, would check stories, names and pictures before anything becomes canon. Bohol is not an approved setting. Eight adults would try a paper version of the search. The third part asks whether a community's refusal about its own sacred or restricted tradition is final. Agents cannot stand in for either group of people, and nobody has been contacted.
- Before the detailed slice plan: a small throwaway gameplay test with simple art, to judge hints, object size and evidence finding. It is a prototype under section 9.11, not the start of implementation: its code is not reused, and it does not choose an engine. Run it before decision 3 where possible; otherwise its results can reopen that decision. The rough prototype allowed by [D-038](decision-register.md#d-038-make-a-rough-playable-version-first) comes first and does not replace this test, which still needs Joff's permission ([Q-004](open-questions.md#for-joff-before-specific-work-starts)).
- Before decision 5, and before anyone builds the slice: a one-room test that compares Godot with a browser-made game, then fuller tests of the option we then propose, on real computers and in browsers (`PROPOSED`). Neither chooses the engine, and neither does declining them. Phone tests move to the mobile version and need their own permission. The tests are described in the [engine comparison](../architecture/engine-comparison.md#what-only-a-prototype-can-answer). They need a small throwaway app, which is a prototype under section 9.11 and not the start of implementation. Each test needs Joff's permission under [Q-018](open-questions.md#for-joff-after-stage-4-research), and he has given none. Permission for the gameplay test above does not cover it.

**The art evidence comes first, but the choice of style stays fourth.** A style has to show a believable place and readable objects, so it depends on decision 1 and on the object-visibility part of decision 3. The test images can come before the style choice because they choose nothing, but they wait until the Space lifts its hold ([D-038](decision-register.md#d-038-make-a-rough-playable-version-first)). The Stage 5 proposal may recommend moving the style choice up to second, because it does not depend on hint rules or the number of levels.

The main decisions follow in this order:

1. Setting and time period, target audience, age rating, the desktop screen to design for, operating systems and launch languages. Joff has already set the platform order: "Ok primary platform is desktop, web, then mobile" ([D-037](decision-register.md#d-037-put-desktop-first-then-web-then-mobile)). He has not said whether this is also the release order, which stays `OPEN`. Two questions follow from it. Both went to him with the reviewed proposal on 27 Dec 2026, and he has not answered: whether the web version is a free opening level or the whole game, and whether scenes are framed for desktop now or made to fit a phone from the start ([Q-008](open-questions.md#for-joff-after-stage-4-research)). The second must be settled before any scene is framed. If scenes are framed for desktop now, as the team proposes, phone sizes and how a phone is held can wait for the mobile version. If every scene must fit a phone from the start, he must settle both before any scene is framed.
2. Supernatural rules, protagonist and the larger story that joins the cases ([Q-031](open-questions.md#for-joff-after-stage-4-research)).
3. Hidden-object rules and the number of levels in a case. A separate choice here is what picture an object's description shows, a clear drawing or a silhouette ([Q-029](open-questions.md#for-joff-after-stage-4-research)). The length of a case in minutes cannot be settled here. Planning it needs experienced hidden-object players and newcomers timed in a finished level on a computer. No finished level can exist before the slice is built, and both the build and the timing need Joff's permission. Only a whole case, played through, shows its real length.
4. Art direction, then cutscene format.
5. Interface direction, audio direction, engine and architecture.
6. The slice's case, vertical-slice and MVP scope, budget and production schedule, then monetization and distribution. Do not set any MVP scope, budget or price from a case length in minutes until that timing is done.

## Keeping this current

The Project Manager updates this file when a stage passes its exit condition, a dependency changes or a risk appears. A change to approved direction is recorded in the Decision Register first, then reflected here.
