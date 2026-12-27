# BAKAS Delegation Guide

**Owner:** Project Manager. **Last checked:** 27 Dec 2026.

This guide covers how to hand over a task, report on it, review it and escalate a problem. It is the only home for the brief, report and verdict formats; skills and agent definitions link here.

Delegating a task never passes on approval. **Joff's approval counts in three cases:** he gives it to you directly, the [Decision Register](decision-register.md) records it, or the brief quotes his own words about that exact step with a date and link. Ask the Canon and Documentation Steward to record any approval the register lacks.

## Choose who does the work

1. Do it yourself if it is one piece of work inside your role.
2. Otherwise pick a role from the [Agent Registry](agent-registry.md). Prefer its active thread, which already has the context.
3. Pick a reviewer who did not create or direct the work. The [roadmap](roadmap.md#review-gates) names the reviewer for each gate.
4. If no role fits, ask the Project Manager. A new agent needs the eight steps in section 10.4 of the [master prompt](master-prompt.md).

Delegate in parallel only when the tasks do not need each other's results and do not edit the same files.

## Start an agent

The definitions are in [`.amp/plugins/bakas-agents/`](../../.amp/plugins/bakas-agents/index.ts). Each one is an Amp agent mode with an ID such as `bakas-design-review`.

| You need | Do this |
|---|---|
| A role that has a thread | Send the brief to that thread. |
| A role or reviewer without a thread | Send the brief to the Project Manager, who chooses one of the routes below. [The Space](https://ampcode.com/threads/T-01a29cad-163a-73c1-932b-72d64d83d8a4) approves any new thread. Approving a thread does not approve the work in it. |
| A small check inside your own task | Use a `Task` subagent. It cannot run a BAKAS agent, so name the model, effort and skill, and give it the limits that apply. Reviewer agents do not have this tool. |

**`start_bakas_agent`, a tool in the project plugin, starts a thread on a BAKAS definition.** Its use is paused, as explained below. Amp's model list does not show the BAKAS agents, so `create_thread` cannot be relied on to select one. Once the thread is approved, the Project Manager updates to `main`, reloads the configuration and calls the tool directly with the agent's ID and the task brief. It is not available through `tool_search` or `code_exec`. The agent gets its definition from the caller's copy of the plugin, so an old or unreviewed copy would set the wrong limits. Threads whose Orb still has the plugin from before `ef40c53` have a weaker check that refuses only BAKAS agents, so they should update to `main` and reload too.

**Who approves a thread:** the Space does, as a working arrangement. Whether this guide should also recognize Joff's direct approval of a thread is `OPEN` ([Q-026](open-questions.md#q-026-should-the-guide-recognize-joffs-direct-approval-of-an-agent-thread)). The Space asked him on 27 Dec 2026, so do not ask again.

The tool starts the agent in its own Orb, sends the brief and returns the thread ID without waiting. If the call fails or is cancelled, search with `find_thread` for `parent:<your thread ID>` before you try again, because the thread may already exist. If an agent cannot be started, report it to the Space. Do not run its task on a plain model yourself, because that thread would keep every tool.

**Do not use the launcher for new threads for now.** Joff wants built-in Orbs, and the launcher can request an Orb but cannot choose its provider. The provider of the agent threads it started on 27 Dec 2026 is unverified. Until the launcher can select the built-in provider:

1. Reuse an existing thread that fits the role.
2. For an independent review, the Project Manager uses a read-only `Task` subagent in its own built-in Orb, if the subagent can run the assigned model and effort and had no part in the work.
3. For anything else, persistent or single, the Project Manager sends the Space the role and its complete brief when the inputs are ready. The Space starts the thread with the built-in provider selected, on the assigned model and effort.

Routes 2 and 3 do not run the BAKAS definition. The subagent or thread keeps its normal tools, so its brief must name the definition to follow, state its limits and forbid `start_bakas_agent`. Neither counts as validating the custom agent.

Nine agents have been started with the launcher, all on 27 Dec 2026. Three ran in Stage 3: `bakas-design-review` for a [design review](https://ampcode.com/threads/T-01a2b5c5-729c-7256-a4ab-2cc514e95189), `bakas-visual-review` for an [image review](https://ampcode.com/threads/T-01a2b5d5-c300-768d-8fa6-67fa2b6e9ca5) and `bakas-code-reviewer` for a [code review](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79). Six started Stage 4 work: `bakas-research-lead` on [players, games and period](https://ampcode.com/threads/T-01a2b5ee-6527-70aa-8611-924045586996), `bakas-folklore` on [case folklore](https://ampcode.com/threads/T-01a2b5ee-744c-7691-952a-25dbfe366176), `bakas-gameplay` on [game rules](https://ampcode.com/threads/T-01a2b5ee-8271-77f2-a93b-496abfdf4bc1), `bakas-ui-ux` on [object size and interface](https://ampcode.com/threads/T-01a2b5ee-8f05-724f-b2f7-c6fa87f410d5), `bakas-access-review` on [accessibility](https://ampcode.com/threads/T-01a2b5ee-9b13-73a7-8e7a-354ddb11eaa2) and `bakas-art-director` on [written art direction](https://ampcode.com/threads/T-01a2b5ee-b1d3-7780-9873-c7639c01e09b). Amp recorded the assigned model and effort for all nine. The other 21 have not been started. The [Agent Registry](agent-registry.md#reusable-agents) has the details.

**Only the Project Manager thread may use `start_bakas_agent`.** Code and written rules cover different parts of this:

- **In code:** the tool refuses every other thread, whether it runs a BAKAS agent or a plain model. In a [running agent](https://ampcode.com/threads/T-01a2b5e1-3724-734e-bae9-4f42f3b0fa79), a test tool that shared this check but could not start a thread was refused. The launcher itself has refused calls only in a mock test, and no plain-model thread has tried it.
- **In BAKAS definitions:** the tool is also removed. In an earlier version, `bakas-visual-review` could still find it with `tool_search` and import it in `code_exec`, though it did not call it. It is now a direct tool, which no thread can import, and `bakas-code-reviewer` did not have it in the list of direct tools it reported.
- **Written rules only:** the tool cannot check that the thread was approved. Threads on a plain model also keep `create_thread`, so only instructions stop them from starting other threads. The Project Manager's own `Task` subagents share its thread ID and pass the check, so their briefs must forbid the tool.

An agent's definition sets its model, effort and removed tools. **The other rules in a definition are instructions that Amp does not enforce**, so check the result against them. Removing a tool does not close every route: an agent could still start a thread or change files through the shell, the `amp` command, `code_exec` or a schedule. The definitions forbid this.

Image generation is off in every agent definition. When Joff approves it, the Project Manager restores the tool for the approved role only.

**Threads started before these definitions do not run them and keep all their tools.** They are the Project Manager, Game Planning Lead, Canon and Documentation Steward and Assets Generator threads. The same limits apply to them as instructions, with one exception: the existing Project Manager thread may call `start_bakas_agent` for an approved thread. A thread running the `bakas-project-manager` agent cannot. Name the matching definition in the brief, and tell the thread to read and follow it. Assets Generator has no matching definition until [Q-002](open-questions.md#for-joff-before-specific-work-starts) is answered, so state the limits in its brief instead.

A new thread gets its own Orb, which starts from the pushed repository. For unpushed work, name the source thread and exact file paths in the brief, so the agent can copy them with `download_thread_file`.

## Task brief

Send every field. Write "none" when a field does not apply.

```text
Task: what to do, in one or two sentences
Objective: why it matters, and what it will be used for
Agent and reviewer: agent ID, and who reviews the result
Approved decisions: D- numbers that apply
Context: files, open questions (Q-) and earlier findings to read
Skills: names of the skills to load
Deliverable: what to produce, and the file path
Acceptance criteria: checks that show it is done
Constraints: limits, what not to do, and any cost limit
Dependencies: what must finish first, and who waits for this
Report to: thread link
```

Quote Joff's own words for any approval the task relies on, with the date and a link.

## Completion report

Lead with the result. Write "none" when a field does not apply.

```text
Work completed: the result, and anything left undone
Deliverables: file paths, the thread they are in, and whether they are pushed
Findings: what you learned, with evidence
Recommendations: what should happen, and the strongest alternative
Assumptions and limits: what you assumed, and what you could not verify
Validation: checks you ran and their results
Decisions needed: who must decide what
Next steps: what you recommend, and who does it
```

Save lasting findings in the repository, in the document for that subject. A conversation must not be their only home.

## Review

Send the reviewer the work, its brief and the acceptance criteria. Do not say what you expect them to find.

The reviewer inspects the actual files, images or build and returns one verdict:

| Verdict | Meaning | What happens next |
|---|---|---|
| `PASS` | Meets the criteria. Any remaining notes are optional. | The work can be integrated or sent to Joff. |
| `REVISE` | Sound, but the listed problems must be fixed. | The creator fixes them, and the same reviewer checks the changes. |
| `REJECT` | The approach fails the brief, a pillar or an approved decision. | The Project Manager agrees a new brief with the creator. |

Each finding gives the location, the evidence, the rule or criterion it breaks and the smallest fix, with the most serious first. A reviewer who could not inspect the work says so and gives no `PASS`.

Reviewers do not edit the work. They return findings as text, and the document's owner saves what should last. After two failed reviews for the same reason, the Project Manager steps in.

**A `PASS` is not Joff's approval.**

## Hand over files

Edit only the files your agent definition names. Each path has one owner, so send changes for other files to theirs. The folders for later work are the Project Manager's working arrangement until the final structure is settled ([Q-024](open-questions.md#for-the-team-before-or-during-stage-3)).

Only the thread named in [`AGENTS.md`](../../AGENTS.md) pushes to `main`. Everyone else leaves finished files in their Orb and sends that thread the paths, the completion report and the review verdict.

Messages do not carry files or commits. Hand over promptly, because Amp's documentation says it deletes an unpinned thread's Orb after 7 idle days.

## Escalate

Stop the affected part, keep working on the rest, and say what you need.

| Problem | Send it to |
|---|---|
| Missing context, unclear criteria or a late dependency | Whoever sent the brief |
| Two roles disagree, scope grows, or a tool, model or skill is missing | Project Manager |
| Documents or decisions contradict each other | Canon and Documentation Steward |
| A major creative, story, gameplay, technical, scope or spending decision | Joff, through the Project Manager |

Never replace a missing model or skip a missing skill without direction. When you escalate a decision, give two or three options, their tradeoffs and one recommendation.
