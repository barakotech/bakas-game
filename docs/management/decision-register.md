# BAKAS Decision Register

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

This register is the authority on what is approved. A statement with no `APPROVED` entry here is not project canon, even when it appears in a document on `main`. If Joff has approved something that is missing here, send his words, the date and a link to the Steward.

Joff has given the core direction and working instructions in his master prompt, and he has made six choices about how the team works. **He has not approved a setting, protagonist, art style, platform, engine, case or production.** Those are proposals below or [open questions](open-questions.md).

## Sources

- **Master prompt:** [BAKAS Project Master Prompt v2.0](master-prompt.md), cited by section as "§2". The file is an exact copy of [Joff's original attachment](https://ampcode.com/user-content/attachments/a3f4aec0c831a7e40aac26ca38ce313b8a1a63dbc78e7ab546da3f5520f3d55f-BAKAS_Amp_Code_Master_Prompt_v2.0.md). Do not edit it; record changes to its direction in this register.
- **Joff's instruction to follow it:** 27 Dec 2026, 02:03 UTC, in [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4): "Read the attached master prompt in full and follow its project initialization sequence. Begin by asking me to select an execution environment. Do not proceed to production without approval."

All times are UTC. Quotes keep Joff's spelling.

## How document labels match this register

Planning and design documents use the labels defined in the [project vision](../planning/vision.md#how-to-read-status). The register uses the five statuses in §12.1.

| Label in a document | Status here | Meaning |
|---|---|---|
| `CONFIRMED` | `APPROVED` | Confirmed product direction, D-001 to D-007 |
| `BRIEF` | `APPROVED` where listed | An instruction in force now, but not confirmed product direction. D-008 to D-018 are the ones other work depends on; the prompt's other instructions apply too |
| `APPROVED (D-0xx)` | `APPROVED` | Something Joff approved outside the master prompt, D-019 onward |
| `PROPOSED` | `PROPOSED` or `UNDER REVIEW` | Waiting for Joff |
| `OPEN` | No entry | See [Open Questions](open-questions.md) |

A detailed proposal, such as a hint timer, stays labelled in its own document. It gets an entry here when it is ready for Joff to decide or when other work starts to depend on it.

## Approved: confirmed product direction (CONFIRMED)

These seven come from the "Confirmed direction" list in §2. For each one, the status is `APPROVED`, the approver is Joff and the date is 27 Dec 2026. The master prompt records no rationale or alternatives for them.

| ID | Decision | Discipline | Affected documents | Related |
|---|---|---|---|---|
| D-001 | The game is named BAKAS. | Planning | All | D-018 |
| D-002 | Philippine mythology and folklore are central to the experience. | Narrative, research | Vision, game design document; later lore and story bibles | D-008, D-027 |
| D-003 | Finding hidden objects is the primary gameplay mechanic. | Gameplay | Vision, game design document | D-009, D-024 |
| D-004 | The game progresses through levels. | Gameplay | Vision, game design document | D-017 |
| D-005 | Narrative cutscenes advance the story between levels. | Narrative | Vision, game design document | D-017, D-026 |
| D-006 | Cases are organized as episodes. | Narrative | Vision, game design document | D-027 |
| D-007 | The game keeps exceptionally high visual and narrative consistency. | Creative quality | Vision, creative pillars; later art and story bibles | D-012, D-030 |

## Approved: working instructions from the master prompt (BRIEF)

These instructions apply now, although §2 does not list them as confirmed direction. For each one, the status is `APPROVED`, the approver is Joff and the date is 27 Dec 2026. The master prompt records no alternatives.

| ID | Decision | Rationale | Discipline | Affected documents | Related |
|---|---|---|---|---|---|
| D-008 | All creative and technical decisions support the eight creative pillars (§3). The narrative principles in §3 also apply. | None recorded | Creative quality | `AGENTS.md`, vision, creative pillars | D-002 |
| D-009 | The game is not unnecessarily expanded into an RPG, open-world adventure, combat game or complex detective simulator (§4). | Hidden-object play must stay the foundation (§4.1). | Planning | Vision, game design document | D-003 |
| D-010 | Full production does not begin without Joff's approval (§2, §28). | The creative, narrative, gameplay, art and technical foundations come first (§2). | Project management | `AGENTS.md`, roadmap | D-011, D-013 |
| D-011 | Joff approves major creative, narrative, gameplay, architecture and scope decisions. Agents may make routine decisions within approved specifications (§23). | Unapproved proposals must not become canon (§12.1). | Project management | `AGENTS.md`, this register | D-010 |
| D-012 | A deliverable's creator is not its only reviewer whenever independent review is practical (§21). | Agreement between agents is not proof of quality (§21.1). | Creative quality | `AGENTS.md`, roadmap | D-007 |
| D-013 | Initialization runs through Stages 1 to 5 in the order given in §24, and implementation does not follow automatically. | None recorded | Project management | Roadmap | D-010, D-031 |
| D-014 | Each role uses the model and reasoning effort in §9 and §10.2. Unavailable models are reported, not silently replaced (§8). | None recorded | Project management | [Agent Registry](agent-registry.md) | D-020 |
| D-015 | BAKAS has its own identity, stories, characters, environments, assets and interface, and uses no proprietary game assets (§1, §16.2). | Comparable games may be studied for general design principles only (§1). | Creative quality | `AGENTS.md`, vision; later art and asset documents | D-008 |
| D-016 | The shared, version-controlled repository is the authoritative source of project knowledge (§12). | No approved idea should exist only in a conversation (§9.3). | Documentation | `AGENTS.md`, [Onboarding](onboarding.md) | D-022 |
| D-017 | Design around the eight-step core loop in §4.1. The prompt calls the loop "intended", and the detailed rules within it are still proposals. | The loop keeps hidden-object play as the foundation (§4.1). | Gameplay | Game design document | D-003 to D-006, D-024, D-025 |
| D-018 | Use "Philippine Paranormal Case Files" as the working subtitle and "Every legend leaves a trace." as the working tagline (§1). Neither is final. | None recorded | Planning | Vision | D-001 |

## Approved: Joff's choices about how the team works

### D-019: Use Amp's built-in Orbs

- **Status:** `APPROVED` by Joff, 27 Dec 2026, 02:03, in [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4).
- **His words:** "Yes use builtin orb"
- **Rationale:** he gave none. No runner was connected when he was asked.
- **Alternative considered:** a runner on Joff's machine.
- **Discipline:** project management. **Affects:** [Onboarding](onboarding.md). **Related:** D-013.

### D-020: Set the Space's Thread Model to Account Default

- **Status:** `APPROVED` by Joff, 27 Dec 2026, 02:18, in [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4).
- **His words:** "go back to Account Default"
- **Rationale:** the question he answered said this lets each role start with the model and effort he specified.
- **Alternative considered:** keep the Space on Claude Opus 5.6 and switch each thread after it starts.
- **Discipline:** project management. **Affects:** [Agent Registry](agent-registry.md). **Related:** D-014, D-021.
- **Evidence:** the Space reported the change. The three Stage 2 threads started afterwards run on their assigned models and efforts.

### D-021: Pay for models through Joff's own accounts

- **Status:** `APPROVED` by Joff, 27 Dec 2026, 02:19, in the [Stage 1 thread](https://ampcode.com/threads/T-01a2b53d-8e49-776b-93a2-334ac128904d).
- **His words:** "Sorry for the model I want the space to use my logged in accounts not my amp subscription credit"
- **Rationale:** he does not want models to use his Amp credit.
- **Alternatives considered:** none recorded.
- **Discipline:** project management. **Affects:** [Onboarding](onboarding.md). **Related:** D-014, D-020.
- **Limit found in Stage 1:** Orbs, the Painter image tool, web search and page reading still bill to Amp.

### D-022: Save work straight to `main`

- **Status:** `APPROVED` by Joff, 27 Dec 2026, 03:25, in the [Stage 1 thread](https://ampcode.com/threads/T-01a2b53d-8e49-776b-93a2-334ac128904d).
- **His words:** "Save it staright to main, I will tell you later if pull requests is needed at a certain stage of the develoment."
- **Rationale:** he gave none for this sentence. The same message goes on to say he wants to "kick start the autodev", which he has not defined. His later message about working without check-ins is [D-032](#d-032-let-the-threads-work-on-their-own-for-now).
- **Alternative considered:** pull requests that Joff merges, which Stage 1 recommended.
- **Discipline:** project management. **Affects:** `AGENTS.md`, roadmap. **Related:** D-010, D-016.
- **Limits:** a push publishes a document and does not approve the proposals in it. The rule that only the Project Manager pushes reviewed work is the Space's working arrangement, not Joff's decision. [The Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) set it for Stage 2, and on 27 Dec 2026 extended it to Stage 3 and then to pre-production work through Stages 4 and 5 ([Q-025](open-questions.md#closed)). Who pushes after Stage 5 is not settled. None of this authorizes production.

### D-023: Keep an Assets Generator thread

- **Status:** `APPROVED` by Joff, 22 Dec 2026, 07:38, in [Assets Generator](https://ampcode.com/threads/T-01a29cad-af64-748e-9d22-fb9e0b27360b).
- **His words:** "Ok let's make this thread the Assets Generator". A minute earlier, in the same thread: "Use gpt astra"
- **Rationale and alternatives:** none recorded.
- **Discipline:** art. **Affects:** [Agent Registry](agent-registry.md). **Related:** D-014.
- **Limits:** he did not define the thread's scope or comment on its image. Whether it takes the Art Director and Asset Creator role is [Q-002](open-questions.md#for-joff-before-specific-work-starts).

### D-032: Let the threads work on their own for now

- **Status:** `APPROVED` by Joff, 27 Dec 2026, 05:11, in [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4).
- **His words:** "Can you ahve the threads work on their own for now"
- **How the team applies it:** the threads carry on through pre-production without routine check-ins, and stop when the independently reviewed Stage 5 proposal is ready for Joff. This is the Space's reading. Joff did not name a stage or an end point. The Space told him this reading in the same minute, and he had not replied when the Steward checked.
- **Rationale:** he gave none.
- **Alternative considered:** checking in with him after each stage. The [Stage 1 thread](https://ampcode.com/threads/T-01a2b53d-8e49-776b-93a2-334ac128904d) had offered him both choices at 03:27 (Q-001).
- **Discipline:** project management. **Affects:** Open Questions, roadmap. **Related:** D-010, D-011, D-012, D-013, D-022.
- **Limits:** "for now" means he can change this at any time. It removes routine check-ins only. Independent reviews continue, and Joff still makes every major decision. It does not authorize concept images (Q-003), a gameplay test or other prototype (Q-004), implementation or production. It does not answer [Q-026](open-questions.md#q-026-should-the-guide-recognize-joffs-direct-approval-of-an-agent-thread). Unsettled choices stay `PROPOSED` or `OPEN`, and a blocker that only Joff can clear still goes to him.

## Proposed: not approved

Do not build on these as if they were settled. For each one, the status is `PROPOSED`, the date is 27 Dec 2026, and Joff is the approver but has not approved it. D-024 to D-030 come from the master prompt, and D-031 comes from the Project Manager.

| ID | Proposal | Rationale | Alternatives | Discipline | Affected documents | Related |
|---|---|---|---|---|---|---|
| D-024 | Combine classic object checklists with story-critical discoveries (§4.2). | The prompt's "preferred starting proposal"; other mechanics would be occasional variations. | Silhouette search, interactive objects, contextual puzzles | Gameplay | Game design document | D-003, D-025 |
| D-025 | Start from the rules in §4.3, including no mandatory time limits, minimal punishment for wrong picks, limited hints, rising difficulty and optional scoring. | Starting preferences to evaluate. | Compared in the [game design document](../design/game-design-document.md#mistakes-hints-and-scoring) | Gameplay | Game design document | D-024 |
| D-026 | Present cutscenes as a mix of cinematic illustrations, motion comics and illustrated dialogue (§5). | The prompt's "current preferred proposal". | Stills, parallax, full animation, narration | Narrative, art | Game design document | D-005 |
| D-027 | Develop five cases: Hatinggabi, Huling Biyahe, Ang Puno, Ang Iyak and Ang Nawawalang Barangay (§6.1). | Exploratory concepts. Regional folklore research must come before any is finalized. | Replace, expand or reorder them | Narrative | Pre-production plan; later case specifications | D-002, D-006 |
| D-028 | Set the game in the Philippines of the late 1990s or early 2000s (§7). | Provincial nostalgia, analog investigation, limited communication technology and atmosphere. | Present day; an earlier period | Narrative, art | Pre-production plan; later world bible | D-030 |
| D-029 | Organize the repository as sketched in §22. | A suggested structure. The Technical Architect, Project Manager and Steward should propose the final one. | None recorded | Documentation | `AGENTS.md` | D-016 |
| D-030 | Use a rain-soaked provincial road in 1998 as the test scene for art direction and visual consistency (§17). | It tests whether a place stays the same across viewpoints. The prompt says it is not canon. | None recorded | Art | Pre-production plan; later art documents | D-007, D-028 |
| D-031 | Follow the [Roadmap](roadmap.md) for the content, scope and budget of the steps after Stage 5, and for the order of Joff's decisions. | Each decision is placed after the ones it depends on. | None recorded | Project management | Roadmap | D-010, D-013 |

## Rejected and superseded

None yet. Pull requests were an alternative to D-022, and Joff may still ask for them later.

## Changing this register

An entry keeps its ID for life, and IDs are never reused. Open questions use `Q-` numbers, roadmap risks use `R-` numbers and research briefs use `RB-` numbers.

The five statuses are `PROPOSED`, `UNDER REVIEW` (an independent review is in progress), `APPROVED`, `REJECTED` and `SUPERSEDED`.

1. **Propose:** send the Canon and Documentation Steward the decision, rationale, alternatives, discipline, affected documents, related decisions, and research or review references.
2. **Approve or reject:** record Joff's exact words, the date and a link to his message. Move the proposal out of the "Proposed" table into its own entry with every field.
3. **Replace:** add a new entry, mark the old one `SUPERSEDED` with a link to the new one, and keep its text.
4. **Follow through:** update the affected documents, skills and agent definitions, then notify the affected threads.
