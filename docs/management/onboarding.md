# BAKAS Onboarding

**Owner:** Canon and Documentation Steward. **Last checked:** 27 Dec 2026.

BAKAS is still being planned. Your work now is to research, propose, review or document. **Nobody may start game code, prototypes or production assets until Joff approves it.** The exceptions are a rough local prototype, which comes first for now ([D-038](decision-register.md#d-038-make-a-rough-playable-version-first)), and a second private preview ([D-041](decision-register.md#d-041-keep-the-prototypes-play-and-mood-and-change-how-it-is-presented)). The team has since joined the two into one private preview. Keep their files out of this public repository.

**Art and asset design are the top priority** ([D-035](decision-register.md#d-035-put-art-and-asset-design-first)). For now that means written plans and reviews, because nobody may make an image until Joff approves it (Q-003). Only the pictures for those two previews are excepted, if the team makes them locally without paid image generation.

**The game must feel scary, with *Mystery Case Files* as the reference** ([D-039](decision-register.md#d-039-make-it-feel-scary-like-mystery-case-files)). This is a feel, not an art style. Copy nothing from another game.

**The stories relate to one big narrative** ([D-042](decision-register.md#d-042-relate-the-stories-to-one-big-narrative)). That is the goal, and no story is approved. What the narrative is stays open ([Q-031](open-questions.md#for-joff-after-stage-4-research)).

**Plan for desktop first, then web, then mobile** ([D-037](decision-register.md#d-037-put-desktop-first-then-web-then-mobile)). Joff has not chosen an operating system, store or release date. The planning pages put desktop first. Use the phone figures they keep as evidence for the mobile version only.

This page is for an agent or person joining the project, or returning after a break. It covers what to read, how to tell a fact from a proposal, how to ask for a decision and what the tools can do.

## Read these first

1. [`AGENTS.md`](../../AGENTS.md): the rules every contributor follows.
2. [Decision Register](decision-register.md): what is approved, and what is only proposed.
3. [Open Questions](open-questions.md): what nobody may assume.
4. [Roadmap](roadmap.md): the current stage, what depends on what, and known risks.
5. [Project vision](../planning/vision.md), then the [game design document](../design/game-design-document.md) or [pre-production plan](../planning/pre-production-plan.md) if your task touches them.
6. Your row in the [Agent Registry](agent-registry.md), then your section of §9 in the [master prompt](master-prompt.md).
7. The project skill for your task, from the [Skill Registry](skill-registry.md).

If you are returning, run `git pull` and read what changed in the registers since your last visit.

## Tell a fact from a proposal

Look the statement up in the Decision Register before you rely on it. The examples below show how.

| You read | What it is | What you may do |
|---|---|---|
| "Finding hidden objects is the main mechanic" | `CONFIRMED`, D-003 | Build on it |
| "Not every creature is evil" | `BRIEF`, D-008 | Follow it, but do not list it as confirmed direction |
| "The game is set in the late 1990s" | `PROPOSED`, D-028 | Research it, or argue for or against it; do not write it as fact |
| "The art style is glowing and painterly" | `OPEN`, Q-014 | Do not use it as direction |
| "Another agent says Joff approved it" | A claim | Ask for his exact words, with a date and link |

If a task cannot be done without an unapproved answer, state the assumption at the top of your deliverable and label the result `PROPOSED`.

## Handing work over

The [Delegation Guide](delegation.md) is the only home for these formats:

- [Task brief](delegation.md#task-brief), when you give someone work.
- [Completion report](delegation.md#completion-report), when you finish work.
- [Review](delegation.md#review), when you check someone else's work.
- [Hand over files](delegation.md#hand-over-files), when your files must reach another thread or `main`.

Put lasting findings in the repository document for your discipline. If none exists yet, create it with its first real content at the path your agent definition gives you, which the [Agent Registry](agent-registry.md#role-threads) also lists.

**Send pictures with your report when you have them.** On 27 Dec 2026 at 05:36 UTC, Joff asked in [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4): "Also have the project manager report screenshots of the games an assets here for our reference". Give them to the Project Manager as private Amp attachments with their source and review status, and keep them out of the repository. This does not permit making new images.

## Asking for a decision

1. Check that the question is not already answered or open.
2. Bring two or three options with evidence, tradeoffs and one recommendation.
3. Get an independent review.
4. Send it to the Project Manager, who takes it to Joff.
5. When Joff answers, send his exact words, the date and a link to the Steward, who records them. You may act on his direct words, or on an exact quote with a date and link. The register entry is what makes the decision canon.

## What the tools can do

Stage 1 checked Amp on 27 Dec 2026, and later stages confirmed a few more items. "Observed" means a BAKAS thread did it. "Documentation only" means nobody has tried it here.

| Capability | Evidence | What to know |
|---|---|---|
| Built-in Orbs | Observed | Each thread has its own checkout and cannot see another's unpushed files. |
| Separate role threads | Observed | A thread works only when someone messages it. |
| Messages between threads | Observed | Messages do not carry files or commits. |
| Copying one file between Orbs | Observed | `download_thread_file` copied five planning drafts between Orbs. |
| Copying all of a thread's changes | Failed | The Project Manager tried `download_thread_changes` on two threads and got "This thread has no Changes capture." Send file paths instead. |
| Model and effort for each role | Observed | The three Stage 2 threads run on their assigned model and effort. |
| Project skills in a new thread | Observed | A [new thread](https://ampcode.com/threads/T-59330c0c-a114-4576-a394-783c2405f34c) listed all 29, then chose and used `bakas-project-management` without being told its name. Fifteen skills have been proven in new threads so far; see the [Skill Registry](skill-registry.md). |
| Custom agents in a new thread | Observed for nine of 30 | Each ran on its assigned model and effort, and all nine have completed a task; see the [Agent Registry](agent-registry.md#what-the-agent-runs-show). Amp's model list shows none of the agents, so they start only through `start_bakas_agent`, which refuses every thread except the Project Manager's. It is paused for new threads because it cannot choose the Orb provider; see [how new work starts](agent-registry.md#how-new-work-starts). The other 21 have not run (Q-023). |
| `AGENTS.md` loading by itself | Observed | The new thread in the skills row had read it before its first reply. |
| Image creation | Observed | The Painter tool makes the image, whichever model the thread uses. It exposes no seed, so record the prompt, references and tool. The agent definitions remove this tool until Joff approves image work (Q-003). |
| Image inspection by Astra at High | Observed in one small test | It found four planted changes in one image pair and reported none in a control pair. Each pair used one camera angle. Matching a character or place across angles and lighting is not tested (Q-022). |
| Music and sound generation | None found | Treat audio as direction only for now (Q-017). |

**The repository is public (D-033).** Anyone can read a file or commit message once it is pushed. Leave out private attachment links, personal details, credentials and tester names, and link the thread that holds a private image instead.

Hand finished work over promptly, because an unpinned thread's Orb is deleted after 7 idle days, according to Amp's documentation. Orbs, Painter, web search and page reading bill to Amp even though Joff's own accounts pay for the models (D-021). He is OK with paid web lookups when they are important ([D-036](decision-register.md#d-036-keep-paid-web-lookups-for-important-work)), so check the evidence already collected first.

## Who to contact

- **Priorities, blockers, reviews and pushes:** [Project Manager](https://ampcode.com/threads/T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c)
- **Scope, vision and game design:** [Game Planning Lead](https://ampcode.com/threads/T-cf854e0c-cf96-48b3-9a30-3bed6504ff90)
- **Decisions, conflicts between documents and registry changes:** [Canon and Documentation Steward](https://ampcode.com/threads/T-01a2b588-e6f7-7414-a54b-79f5df428644)
- **New threads and stage changes:** [the Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4), which is the agent that coordinates the threads
- **Approval:** Joff, through the Project Manager unless he is already talking with you
