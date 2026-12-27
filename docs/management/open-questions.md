# BAKAS Open Questions

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

Two project questions are waiting for Joff now: whether the Delegation Guide should recognize his direct approval of an agent thread, and which license should cover the creative work. **He has already been asked both, so do not ask again.** Two account matters also wait for him in their own threads: whether to [publish the agents](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c) to the workspace (Q-023), and which address [future commits](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c) should show. A third project question, on the first two test images, went to him at 06:17 UTC on 27 Dec 2026, so do not repeat that one either. Because art is the top priority ([D-035](decision-register.md#d-035-put-art-and-asset-design-first)), that one comes first. Two smaller ones need him before specific work starts. The rest wait for evidence, which Stage 5 should bring him with a recommendation for each.

**Nothing on this page is decided or authorized.** Leans come from the [pre-production plan](../planning/pre-production-plan.md#decisions-for-joff), which gives the options and what could change each lean. Every lean is `PROPOSED`. Reviewed research has started to arrive, and a row says so where it has provisional evidence.

## For Joff now

### Q-003: May the team make a limited set of test images?

On 27 Dec 2026 at 05:39 UTC, [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) asked Joff: "May we generate up to six test images in Painter and share them here side by side?" The images would test whether a place and its props stay recognizable across angles, lighting and cutscenes, and whether hidden objects stay easy to see. The reference would be the forest image he conditionally supports ([D-034](decision-register.md#d-034-use-the-forest-image-as-the-visual-reference-if-consistency-holds)). The Space told him that Painter uses Amp credits outside his subscriptions. He wrote again within a minute but did not answer. The Space then replaced the question with a promise to bring him the plan and a spending limit first. At 06:17 UTC it asked him about the first two images only, and he had not answered when the Steward checked.

- **Until he approves:** nobody makes a BAKAS image. Neither his conditional words about the forest image nor his art priority (D-035) is permission.
- **What the team owes him:** a reviewed plan and a verified way to stay within the spending ceiling. The Art Director's forest study is `PROPOSED` and in review, and it asks for two images first. The other four would need a separate go-ahead. The Space's instruction, which is not Joff's words, is that nobody generates an image until he approves and the team has that verified way. Cost details stay in private review, so do not add them here.
- **What he also needs to settle:** whether the forest image may be used as a reference, whether the footprints glow or are ordinary prints, and which thread makes the images (Q-002).
- **A separate test:** the published [consistency strategy](../art/consistency-strategy.md) plans up to ten images of the 1998 road (D-030), with no existing concept as a reference. The forest study does not replace it, and neither is approved.
- **Blocks:** proving the condition in D-034, the §17 consistency test, Q-022, and image evidence for Q-014.

### Q-026: Should the guide recognize Joff's direct approval of an agent thread?

The Project Manager starts an agent thread only after it is approved. The launcher's description used to name the Space or Joff as the approver, while the [Delegation Guide](delegation.md) named only the Space. On 27 Dec 2026 at 05:00 UTC, [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) asked Joff: "Should the guide also recognize your direct approval?" He had not answered when the Steward checked that day.

- **Until he answers:** the Space approves agent threads, as a working arrangement.
- **Do not ask him again.** The question has reached him and stays open until he answers.
- **Blocks:** nothing. The question covers only starting agent threads, not what counts as his approval for other work.

### Q-027: Which license should cover the story, art and design work?

The repository has carried the Apache License 2.0 since Joff's first commit on 22 Dec 2026, and it has been public since 27 Dec 2026 ([D-033](decision-register.md#d-033-make-the-repository-public)). The license file names no exception for story, art or design. Joff has not said whether he meant it to cover them. The [Project Manager](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c) asked him on 27 Dec 2026 at 05:37 UTC whether the open license should cover only future code.

- **Options:** keep Apache 2.0 for everything, limit it to code and reserve rights on the creative work, or choose another license for the creative work.
- **Recommendation (`PROPOSED`):** the Project Manager suggests limiting it to future code and reserving rights on the story, art and design. A later change may not undo permission already given. This is not legal advice.
- **Until he answers:** nobody changes `LICENSE`.
- **Blocks:** publishing new art documents, case solutions and scripts. The Project Manager is holding them back from `main` until Joff answers, because every push is public. Planning continues.

## For Joff before specific work starts

Q-003 moved up to "For Joff now" because art comes first.

| ID | Question | What we know | Needed before |
|---|---|---|---|
| Q-002 | Should the existing [Assets Generator](https://ampcode.com/threads/T-01a29cad-af64-748e-9d22-fb9e0b27360b) thread take the Art Director and Asset Creator role? | It already runs on that role's model and effort, and Stage 1 recommends reusing it. Joff named the thread but did not define its scope (D-023). The master prompt lists Art Director and Asset Creator as two agents, and each now has its own definition. Amp's [documentation](https://ampcode.com/docs/model-selector#your-agents) says a thread that starts on a plugin agent keeps that agent, so one thread cannot run both definitions. Assets Generator started before them and runs neither, so their limits reach it only as instructions. The answer must also say whether the roles use one thread or two. On 27 Dec 2026 the Project Manager started a [separate thread](https://ampcode.com/threads/T-01a2b5ee-b1d3-7780-9873-c7639c01e09b) on `bakas-art-director` as a temporary arrangement, for written planning without images. That does not answer this question. | A lasting art role, or any image work |
| Q-004 | May the team build a small throwaway gameplay test with simple art? | It would judge hints, object size and evidence finding. Its code would not be reused, and it would not choose an engine. Paper tests inside the team need no permission. | The detailed slice plan, and Q-012 where possible |

## For Joff after Stage 4 research

The groups follow the order proposed in the [Roadmap](roadmap.md#decisions-needed-from-joff-in-order). The master prompt lists most of these as not finalized (§2). It does not mention launch languages, and it covers interface direction only in §19 and §25.

| ID | Question | Current lean (`PROPOSED`) | Affects |
|---|---|---|---|
| | **First: who, where and on what screen** | | |
| Q-005 | When is the game set, and in which places? | Late 1990s to early 2000s (D-028). No region is proposed. | Story, art, objects, audio |
| Q-006 | Who is the target audience? | Filipino players first, hidden-object players elsewhere second | Difficulty, language, platforms |
| Q-007 | What is the age rating? | Teen | Case selection, horror level |
| Q-008 | Which platforms come first? | Phones and tablets, designed for touch. **Provisional evidence (RB-03):** in the [object size study](../ui/object-size.md)'s worked example, a 100-pixel shape in a 3840-pixel-wide scene reaches the smaller trial size on a desk display but is too small on a phone, even at 2× zoom. Whether one composition can serve both is open. | Object size, interface, engine |
| Q-009 | Which languages will the text and voices use at launch? | Filipino and English | Object names, dialogue, interface, voice |
| | **Second: the story foundation** | | |
| Q-010 | What are the supernatural rules? | None. A rule set for one case binds later ones, and traditions differ by region. | Every case, creature design |
| Q-011 | Who is the protagonist, and what drives them? | None. The plan lists four starting types. | Story, cutscenes |
| | **Third: how it plays** | | |
| Q-012 | What are the exact rules for finding objects, hints, difficulty and scoring? | An object list, then one story-critical "trace", with unlimited recharging hints (D-024, D-025). **Provisional evidence (RB-03):** the [object size study](../ui/object-size.md) proposes trial sizes for seeing and for selecting an object, which may limit how many fit on a phone. No player has tested them. | Game design document, interface |
| Q-013 | How long is a case, and how many levels does it have? | 6 levels. The original target of 45 to 65 minutes is untested and under review. | Slice, MVP, schedule |
| | **Fourth: how it looks and tells the story** | | |
| Q-014 | What is the art style? | None chosen. Joff is OK with the forest image if the world and assets can be kept consistent with it ([D-034](decision-register.md#d-034-use-the-forest-image-as-the-visual-reference-if-consistency-holds)). That is a condition to prove, not a choice of style. **Provisional evidence (RB-03):** whatever the style, the [object size study](../ui/object-size.md) proposes a trial shape size and a contrast check for objects players must find. | Art Bible and every visual asset |
| Q-015 | How are cutscenes presented? | A mix of stills, motion comics and dialogue, with a limit on new images (D-026) | Art volume, engine |
| | **Fifth: how it is built, heard and used** | | |
| Q-016 | What is the interface direction? | A mix, in the reviewed [interface direction](../ui/interface-direction.md): plain controls during the search, and a distinctive mark that carries from the trace reveal into the case file. Joff need not choose until there is an art direction. | UI Design System |
| Q-017 | What is the audio direction, and where will music, sound and voices come from? | None. Stage 1 found no built-in music or sound generator. | Audio Bible, budget |
| Q-018 | Which engine and architecture should we use? | None. The master prompt warns against choosing early (§9.10). | All engineering |
| | **Sixth: how much to make, and how to release it** | | |
| Q-019 | What are the scope, first case, budget and schedule for the slice and the MVP? | Slice: one level and two cutscenes from Huling Biyahe. MVP: one complete 6-level case. No budget or schedule. | All later work |
| Q-020 | How will the game earn money and be distributed? | None, but do not design energy limits or paid hints. | Scope, platforms |

## For the team, before or during Stage 3

These do not need Joff unless the answer would change one of his model assignments or a tool turns out to be unavailable.

| ID | Question | What we know | Who settles it |
|---|---|---|---|
| Q-022 | Can GPT-6.3 Astra at High effort recognize the same character or place across different angles and lighting? | It can inspect images. In one [Project Manager test](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c) on 27 Dec 2026, it found all four changes planted in a copy of one image and reported none in a control pair. The Visual Consistency Reviewer therefore keeps this model. Each pair used one camera angle, so this harder comparison is untested. | Project Manager, through the §17 consistency test, which needs Joff's permission (Q-003) |
| Q-023 | Do the remaining project agents run with their assigned model, effort and removed tools, and why does Amp's model list omit all 30? | **Answered on 27 Dec 2026:** `AGENTS.md` and all 29 skills loaded in a [new thread](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c), and [another](https://ampcode.com/threads/T-891c4f06-ff4c-4b7c-a070-1a97b5b9238d) found all 30 agents. Nine agents have run on their assigned model and effort, and all nine are validated; the [Agent Registry](agent-registry.md#what-the-agent-runs-show) links each one. The [code reviewer's run](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79) also tested the launcher. It did not have `start_bakas_agent` in the list of direct tools it reported, and the launcher's permission check refused it. [The Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) decided the same day that the discovery check and the runs of `bakas-design-review` and `bakas-visual-review` meet the master prompt's discovery and use requirement for Stage 3, and that each agent is still validated separately. **Still open:** 21 agents have not run, and the cause of the model list gap is unknown. The launcher itself has refused calls only in a mock test, and nobody has seen a plain-model thread or an Astra agent try its current version. The launcher is also paused for new threads, because it cannot choose the Orb provider, so agents that have not started cannot be validated for now. **Publishing the agents is not decided.** At 05:32 UTC Joff wrote in the [discovery thread](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c): "@amp Publish to workspace plugins instead, then test one design review thread". Amp blocked the push because that thread is multiplayer, so nothing was published and no test ran. At 05:37 he asked "Why do we need to publish again what's this for". The thread explained that publishing is optional, and he had not chosen when the Steward checked. This does not answer Q-026. The [Agent Registry](agent-registry.md#how-new-work-starts) has the details. | The Space and Project Manager, once agents can start on a built-in Orb |
| Q-024 | What is the final repository structure? | §22 suggests one (D-029). Until this is settled, the Project Manager's working arrangement gives each path one owner; see the [Agent Registry](agent-registry.md#role-threads). The Technical Architect should help propose the final structure and has not started. | Technical Architect, Project Manager, Steward |

## Closed

| ID | Question | Answer | Closed |
|---|---|---|---|
| Q-001 | How far may the team run without checking in? | Through pre-production without routine check-ins, until the reviewed Stage 5 proposal is ready for Joff. He said the threads may work on their own "for now"; the end point is the Space's reading ([D-032](decision-register.md#d-032-let-the-threads-work-on-their-own-for-now)). Reviews and his approval of major decisions, images, prototypes and production stay as they were. | 27 Dec 2026 |
| Q-021 | Which model and effort should the eight reusable agents without a clear assignment use? | The Project Manager assigned all eight under D-014, with two exceptions explained in the [Agent Registry](agent-registry.md#reusable-agents). Joff can change them. | 27 Dec 2026 |
| Q-025 | Who pushes to `main` from Stage 4 onward? | The Project Manager stays the only one who integrates and pushes independently reviewed pre-production work through Stages 4 and 5. [The Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) chose this at 05:08 UTC as a coordination arrangement under D-022. It is not Joff's decision and does not authorize production. Who pushes after Stage 5 is not settled. | 27 Dec 2026 |

## Closing a question

When Joff answers, record his decision in the Decision Register first. When the team settles a working choice, record it in the document that owns the subject, and name who made it. Then move the question to "Closed" with a link and the date. Question IDs are never reused.
