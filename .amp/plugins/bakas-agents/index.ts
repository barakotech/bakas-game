// @amp-agent-mode {"key":"bakas-project-manager","label":"Project Manager"}
// @amp-agent-mode {"key":"bakas-planning-lead","label":"Game Planning Lead"}
// @amp-agent-mode {"key":"bakas-canon-steward","label":"Canon Steward"}
// @amp-agent-mode {"key":"bakas-research-lead","label":"Research Lead"}
// @amp-agent-mode {"key":"bakas-folklore","label":"Folklore Researcher"}
// @amp-agent-mode {"key":"bakas-history-review","label":"Historical Accuracy"}
// @amp-agent-mode {"key":"bakas-culture-review","label":"Cultural Authenticity"}
// @amp-agent-mode {"key":"bakas-quality-director","label":"Quality Director"}
// @amp-agent-mode {"key":"bakas-story","label":"Story Orchestrator"}
// @amp-agent-mode {"key":"bakas-gameplay","label":"Gameplay Designer"}
// @amp-agent-mode {"key":"bakas-design-review","label":"Game Design Expert"}
// @amp-agent-mode {"key":"bakas-mystery-review","label":"Mystery Expert"}
// @amp-agent-mode {"key":"bakas-cutscene-director","label":"Cutscene Director"}
// @amp-agent-mode {"key":"bakas-art-director","label":"Art Director"}
// @amp-agent-mode {"key":"bakas-asset-creator","label":"Asset Creator"}
// @amp-agent-mode {"key":"bakas-char-designer","label":"Character Design"}
// @amp-agent-mode {"key":"bakas-character-review","label":"Character Continuity"}
// @amp-agent-mode {"key":"bakas-env-designer","label":"Environment Design"}
// @amp-agent-mode {"key":"bakas-scene-designer","label":"Hidden-Object Scenes"}
// @amp-agent-mode {"key":"bakas-visual-review","label":"Visual Consistency"}
// @amp-agent-mode {"key":"bakas-cinematic","label":"Cinematic Direction"}
// @amp-agent-mode {"key":"bakas-ui-ux","label":"UI/UX Designer"}
// @amp-agent-mode {"key":"bakas-game-ux","label":"Game UX Expert"}
// @amp-agent-mode {"key":"bakas-audio","label":"Audio Designer"}
// @amp-agent-mode {"key":"bakas-architect","label":"Technical Architect"}
// @amp-agent-mode {"key":"bakas-engineer","label":"Software Engineer"}
// @amp-agent-mode {"key":"bakas-code-reviewer","label":"Code Reviewer"}
// @amp-agent-mode {"key":"bakas-performance","label":"Performance"}
// @amp-agent-mode {"key":"bakas-access-review","label":"Accessibility"}
// @amp-agent-mode {"key":"bakas-qa","label":"QA and Playtesting"}

// Amp reads the lines above before this plugin runs. Keep one per agent, with the same id and label.

import type { Agent, PluginAPI } from '@ampcode/plugin'
import { creative } from './creative'
import { engineering } from './engineering'
import { management } from './management'
import { research } from './research'
import { excludedTools, instructionsFor, LAUNCHER_THREAD, START_AGENT_TOOL } from './spec'
import { visualAndAudio } from './visual-audio'

export const description = 'Adds the 30 BAKAS project agents, each with its assigned model, effort, skills and limits.'

export default function (amp: PluginAPI) {
	const agents = new Map<string, Agent>()
	for (const agent of [...management, ...research, ...creative, ...visualAndAudio, ...engineering]) {
		const handle = amp.createAgent({
			name: `BAKAS ${agent.role}`,
			model: agent.model,
			reasoningEffort: agent.effort,
			instructions: instructionsFor(agent),
			tools: { exclude: excludedTools(agent.access) },
			display: { label: agent.label },
		})
		amp.registerAgentMode({ key: agent.id, description: agent.description, agent: handle.definition })
		agents.set(agent.id, handle)
	}

	const requireLauncherThread = (threadID: string) => {
		if (threadID !== LAUNCHER_THREAD) {
			throw new Error('Only the Project Manager thread may start BAKAS agents. Send it your task brief.')
		}
	}

	// Temporary: tests the launcher's permission check in a running agent. It cannot start a thread.
	amp.registerTool({
		name: 'check_bakas_launch_permission',
		description: 'Report whether this thread may start BAKAS agents. It runs the permission check only and cannot start a thread.',
		inputSchema: { type: 'object', properties: {} },
		async execute(_input, ctx) {
			const caller = (await ctx.thread.agent()).definition
			let decision = 'allowed'
			try {
				requireLauncherThread(ctx.thread.id)
			} catch (error) {
				decision = `refused: ${(error as Error).message}`
			}
			return JSON.stringify({
				thread: ctx.thread.id,
				agent: caller.kind === 'agent-definition' ? caller.name : caller.mode,
				decision,
			})
		},
	})

	// Amp's model list omits project agents, so threads are started from the agent handles here.
	amp.registerTool({
		name: START_AGENT_TOOL,
		// A direct tool, because excluding a deferred one leaves it importable in `code_exec`.
		defer: false,
		description:
			'Start one BAKAS project agent in its own Orb thread, with its assigned model, effort and tool limits, and send it a task brief. Only the Project Manager thread may use it, and only when the Space or Joff has approved that agent thread. Returns the thread ID without waiting for the result.',
		inputSchema: {
			type: 'object',
			properties: {
				agent: { type: 'string', enum: [...agents.keys()], description: 'Agent ID from the Agent Registry.' },
				brief: { type: 'string', description: 'Complete task brief, as docs/management/delegation.md describes.' },
			},
			required: ['agent', 'brief'],
		},
		async execute(input, ctx) {
			requireLauncherThread(ctx.thread.id)
			const handle = agents.get(String(input.agent))
			const brief = typeof input.brief === 'string' ? input.brief.trim() : ''
			if (!handle || !brief) throw new Error('Pass a BAKAS agent ID and a task brief.')
			ctx.signal.throwIfAborted()
			const thread = await handle.createThread({ parentThreadID: ctx.thread.id, executor: 'orb' })
			try {
				ctx.signal.throwIfAborted()
				await thread.appendUserMessage({ type: 'user-message', content: brief })
			} catch (error) {
				throw new Error(`Created ${thread.id}, but the brief may not have been delivered. Check that thread before retrying.`, {
					cause: error,
				})
			}
			return `Started ${input.agent} in ${thread.id}.`
		},
	})
}
