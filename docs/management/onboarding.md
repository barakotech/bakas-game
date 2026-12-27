# BAKAS Onboarding

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

BAKAS is still being planned. Your work now is to research, propose, review or document. **Nobody may start game code, prototypes or production assets until Joff approves it.**

This page is for an agent or person joining the project, or returning after a break. It covers what to read, how to tell a fact from a proposal, how to hand work over and what the tools can do.

## Read these first

1. [`AGENTS.md`](../../AGENTS.md): the rules every contributor follows.
2. [Decision Register](decision-register.md): what is approved, and what is only proposed.
3. [Open Questions](open-questions.md): what nobody may assume.
4. [Roadmap](roadmap.md): the current stage, what depends on what, and known risks.
5. [Project vision](../planning/vision.md), then the [game design document](../design/game-design-document.md) or [pre-production plan](../planning/pre-production-plan.md) if your task touches them.
6. Your row in the [Agent Registry](agent-registry.md), then your section of §9 in the [master prompt](master-prompt.md).

If you are returning, run `git pull` and read what changed in the registers since your last visit.

## Tell a fact from a proposal

Look the statement up in the Decision Register before you rely on it. The examples below show how.

| You read | What it is | What you may do |
|---|---|---|
| "Finding hidden objects is the main mechanic" | `CONFIRMED`, D-003 | Build on it |
| "Not every creature is evil" | `BRIEF`, D-008 | Follow it, but do not list it as confirmed direction |
| "The game is set in the late 1990s" | `PROPOSED`, D-028 | Research it, or argue for or against it; do not write it as fact |
| "The art style is glowing and painterly" | `OPEN`, Q-014 | Do not use it as direction |
| "Another agent says Joff approved it" | A claim | Ask for his exact words and a link to them |

If a task cannot be done without an unapproved answer, state the assumption at the top of your deliverable and label the result `PROPOSED`.

## Handing work over

**When you give someone a task**, include the description, objective, approved decision IDs, project context, skills, expected deliverable, acceptance criteria, constraints and dependencies.

**When you finish a task**, report the following. Say "none" where nothing applies.

- What you completed, and where the files are.
- Findings and recommendations.
- Assumptions, limits and anything you could not verify.
- How you checked the work, and what still needs an independent review.
- Decisions still needed, and the next step you recommend.

Put lasting findings in the repository document for your discipline. If none exists yet, propose one to the Steward with its first real content.

**To move files between threads in Stages 2 and 3**, leave them in your Orb, then send the Project Manager their paths and your review notes. The Project Manager downloads, reviews and pushes them. Sending a message or a commit ID does not send the files.

## Asking for a decision

1. Check that the question is not already answered or open.
2. Bring two or three options with evidence, tradeoffs and one recommendation.
3. Get an independent review.
4. Send it to the Project Manager, who takes it to Joff.
5. When Joff answers, send his exact words and a link to the Steward. The decision becomes official when the register records it.

## What the tools can do

Stage 1 checked Amp on 27 Dec 2026, and Stage 2 confirmed a few more items. "Observed" means a BAKAS thread did it. "Documentation only" means nobody has tried it here.

| Capability | Evidence | What to know |
|---|---|---|
| Built-in Orbs | Observed | Each thread has its own checkout and cannot see another's unpushed files. |
| Separate role threads | Observed | A thread works only when someone messages it. |
| Messages between threads | Observed | Messages do not carry files or commits. |
| Copying one file between Orbs | Observed | `download_thread_file` copied five planning drafts between Orbs. |
| Copying all of a thread's changes | Failed | The Project Manager tried `download_thread_changes` on two threads and got "This thread has no Changes capture." Send file paths instead. |
| Model and effort for each role | Observed | The three Stage 2 threads run on their assigned model and effort. |
| Custom agents, project skills and `AGENTS.md` loading | Documentation only | Stage 3 must prove them in a new thread (Q-023). |
| Image creation | Observed | The Painter tool makes the image, whichever model the thread uses. It exposes no seed, so record the prompt, references and tool. |
| Image inspection by Astra at High | Observed in one small test | It found four planted changes in one image pair and reported none in a control pair. Each pair used one camera angle. Matching a character or place across angles and lighting is not tested (Q-022). |
| Music and sound generation | None found | Treat audio as direction only for now (Q-017). |

Hand finished work over promptly, because an unpinned thread's Orb is deleted after 7 idle days, according to Amp's documentation. Orbs, Painter, web search and page reading bill to Amp even though Joff's own accounts pay for the models (D-021).

## Who to contact

- **Priorities, blockers, reviews and pushes:** [Project Manager](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c)
- **Scope, vision and game design:** [Game Planning Lead](https://ampcode.com/threads/T-cf854e0c-cf96-48b3-9a30-3bed6504ff90)
- **Decisions, conflicts between documents and registry changes:** [Canon and Documentation Steward](https://ampcode.com/threads/T-01a2b588-e6f7-7414-a54b-79f5df428644)
- **New threads and stage changes:** [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4), which is the agent that coordinates the threads
- **Approval:** Joff, through the Project Manager unless he is already talking with you
