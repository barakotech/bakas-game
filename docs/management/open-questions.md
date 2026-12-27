# BAKAS Open Questions

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

Two questions are waiting for Joff now: how far the team may run without checking in, and whether the Delegation Guide should recognize his direct approval of an agent thread. Both have already been asked. Three smaller ones need him before specific work starts. The rest wait for evidence, which Stage 5 should bring him with a recommendation for each.

**Nothing on this page is decided or authorized.** Leans come from the [pre-production plan](../planning/pre-production-plan.md#decisions-for-joff), which gives the options and what could change each lean. Every lean is `PROPOSED`, and no outside research supports it yet.

## For Joff now

### Q-001: How far may the team run without checking in?

On 27 Dec 2026 at 03:25 UTC, Joff wrote in the [Stage 1 thread](https://ampcode.com/threads/T-01a2b53d-8e49-776b-93a2-334ac128904d): "I need to kick start the autodev in the beginning until we get to a certain good progress".

He has not said what "autodev" covers or what counts as good progress. The same thread then asked him: "Should the team keep going by itself until that proposal is ready, or check with you after each stage?" The Steward found no answer when it checked that thread and the Space on 27 Dec.

- **Recommendation from Stage 1:** run Stages 2 to 5 without stopping, then stop for his decisions on the pre-production proposal.
- **Until he answers:** the Space decides when each stage starts. **His message does not approve prototypes, implementation or production** (D-010).
- **Do not ask him again.** The question has reached him and stays open until he answers.
- **Blocks:** nothing in Stage 2 or in Stage 3 initialization.

### Q-026: Should the guide recognize Joff's direct approval of an agent thread?

The Project Manager starts an agent thread only after it is approved. The launcher's description used to name the Space or Joff as the approver, while the [Delegation Guide](delegation.md) named only the Space. On 27 Dec 2026 at 05:00 UTC, [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) asked Joff: "Should the guide also recognize your direct approval?" He had not answered when the Steward checked that day.

- **Until he answers:** the Space approves agent threads, as a working arrangement.
- **Do not ask him again.** The question has reached him and stays open until he answers.
- **Blocks:** nothing. The question covers only starting agent threads, not what counts as his approval for other work.

## For Joff before specific work starts

| ID | Question | What we know | Needed before |
|---|---|---|---|
| Q-002 | Should the existing [Assets Generator](https://ampcode.com/threads/T-01a29cad-af64-748e-9d22-fb9e0b27360b) thread take the Art Director and Asset Creator role? | It already runs on that role's model and effort, and Stage 1 recommends reusing it. Joff named the thread but did not define its scope (D-023). The master prompt lists Art Director and Asset Creator as two agents, and each now has its own definition. Amp's [documentation](https://ampcode.com/docs/model-selector#your-agents) says a thread that starts on a plugin agent keeps that agent, so one thread cannot run both definitions. Assets Generator started before them and runs neither, so their limits reach it only as instructions. The answer must also say whether the roles use one thread or two. Raise this before Stage 4, not now. | The Stage 4 art role starts |
| Q-003 | May the team make a limited set of concept images at a fixed cost during Stage 4, including the §17 consistency test? | He cannot compare art directions without images, and §17 calls for "an approved consistency test". The number and cost limit are not set yet. | The consistency test (§17). As a team safeguard, also any other BAKAS concept image |
| Q-004 | May the team build a small throwaway gameplay test with simple art? | It would judge hints, object size and evidence finding. Its code would not be reused, and it would not choose an engine. Paper tests inside the team need no permission. | The detailed slice plan, and Q-012 where possible |

## For Joff after Stage 4 research

The groups follow the order proposed in the [Roadmap](roadmap.md#decisions-needed-from-joff-in-order). The master prompt lists most of these as not finalized (§2). It does not mention launch languages, and it covers interface direction only in §19 and §25.

| ID | Question | Current lean (`PROPOSED`) | Affects |
|---|---|---|---|
| | **First: who, where and on what screen** | | |
| Q-005 | When is the game set, and in which places? | Late 1990s to early 2000s (D-028). No region is proposed. | Story, art, objects, audio |
| Q-006 | Who is the target audience? | Filipino players first, hidden-object players elsewhere second | Difficulty, language, platforms |
| Q-007 | What is the age rating? | Teen | Case selection, horror level |
| Q-008 | Which platforms come first? | Phones and tablets, designed for touch | Object size, interface, engine |
| Q-009 | Which languages will the text and voices use at launch? | Filipino and English | Object names, dialogue, interface, voice |
| | **Second: the story foundation** | | |
| Q-010 | What are the supernatural rules? | None. A rule set for one case binds later ones, and traditions differ by region. | Every case, creature design |
| Q-011 | Who is the protagonist, and what drives them? | None. The plan lists four starting types. | Story, cutscenes |
| | **Third: how it plays** | | |
| Q-012 | What are the exact rules for finding objects, hints, difficulty and scoring? | An object list, then one story-critical "trace", with unlimited recharging hints (D-024, D-025) | Game design document, interface |
| Q-013 | How long is a case, and how many levels does it have? | 45 to 65 minutes in 6 levels | Slice, MVP, schedule |
| | **Fourth: how it looks and tells the story** | | |
| Q-014 | What is the art style? | None. Assets Generator calls its [footprints image](https://ampcode.com/user-content/attachments/3d275b3de5cfe7a3a13834bf2010ed0b4a649a99c01975bfd21d1066c6b043e9-file.png) its starting reference, but Joff never commented on it. | Art Bible and every visual asset |
| Q-015 | How are cutscenes presented? | A mix of stills, motion comics and dialogue, with a limit on new images (D-026) | Art volume, engine |
| | **Fifth: how it is built, heard and used** | | |
| Q-016 | What is the interface direction? | None. It follows the art direction. | UI Design System |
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
| Q-023 | Do the other 27 project agents run with their assigned model, effort and removed tools, and why does Amp's model list omit all 30? | **Answered on 27 Dec 2026:** `AGENTS.md` and all 29 skills loaded in a [new thread](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c), and [another](https://ampcode.com/threads/T-891c4f06-ff4c-4b7c-a070-1a97b5b9238d) found all 30 agents. Three agents ran on their assigned model and effort: [`bakas-design-review`](https://ampcode.com/threads/T-01a2b5c5-729c-7256-a4ab-2cc514e95189) and [`bakas-code-reviewer`](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79) on Opus, and [`bakas-visual-review`](https://ampcode.com/threads/T-01a2b5d5-c300-768d-8fa6-67fa2b6e9ca5) on Astra. The last run did not have `start_bakas_agent` in the list of direct tools it reported, and the launcher's permission check refused it. [The Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) decided the same day that the discovery check and the first two runs meet the master prompt's discovery and use requirement for Stage 3, and that each agent is still validated separately. **Still open:** the other 27 agents have not run, and the cause of the model list gap is unknown. The launcher itself has refused calls only in a mock test, and no plain-model thread or Astra agent has tried its current version. The [Agent Registry](agent-registry.md#reusable-agents) has the details. | The Space and Project Manager, as each agent gets its first approved task |
| Q-024 | What is the final repository structure? | §22 suggests one (D-029). Until this is settled, the Project Manager's working arrangement gives each path one owner; see the [Agent Registry](agent-registry.md#role-threads). The Technical Architect should help propose the final structure and has not started. | Technical Architect, Project Manager, Steward |

## Closed

| ID | Question | Answer | Closed |
|---|---|---|---|
| Q-021 | Which model and effort should the eight reusable agents without a clear assignment use? | The Project Manager assigned all eight under D-014, with two exceptions explained in the [Agent Registry](agent-registry.md#reusable-agents). Joff can change them. | 27 Dec 2026 |
| Q-025 | Who pushes to `main` from Stage 4 onward? | The Project Manager stays the only one who integrates and pushes independently reviewed pre-production work through Stages 4 and 5. [The Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) chose this at 05:08 UTC as a coordination arrangement under D-022. It is not Joff's decision and does not authorize production. Who pushes after Stage 5 is not settled. | 27 Dec 2026 |

## Closing a question

When Joff answers, record his decision in the Decision Register first. When the team settles a working choice, record it in the document that owns the subject, and name who made it. Then move the question to "Closed" with a link and the date. Question IDs are never reused.
