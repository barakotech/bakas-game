/** Shape and shared rules of a BAKAS agent. Section 10.3 of the master prompt requires every field. */

export const OPUS = 'anthropic/claude-opus-5-6'
export const ASTRA = 'openai/gpt-6.3-astra'

/** Project documents an agent can be told to read. AGENTS.md loads by itself. */
export const DOCS = {
	decisions: 'docs/management/decision-register.md',
	questions: 'docs/management/open-questions.md',
	delegation: 'docs/management/delegation.md',
	roadmap: 'docs/management/roadmap.md',
	agents: 'docs/management/agent-registry.md',
	skills: 'docs/management/skill-registry.md',
	onboarding: 'docs/management/onboarding.md',
	vision: 'docs/planning/vision.md',
	pillars: 'docs/planning/creative-pillars.md',
	plan: 'docs/planning/pre-production-plan.md',
	gdd: 'docs/design/game-design-document.md',
} as const

export interface AgentSpec {
	/** Unique identifier and Amp mode key. Amp allows 24 characters. */
	id: string
	/** Role name, as listed in section 10.1 of the master prompt. */
	role: string
	/** Name shown in Amp's model picker. Amp allows 24 characters. */
	label: string
	/** What the agent does and when to use it. */
	description: string
	model: typeof OPUS | typeof ASTRA
	effort: 'medium' | 'high'
	/** `author` can edit files. `reviewer` loses the file editing and `Task` tools. */
	access: 'author' | 'reviewer'
	responsibilities: readonly string[]
	boundaries: readonly string[]
	skills: readonly string[]
	/** Read in addition to the documents every agent reads. */
	docs: readonly (keyof typeof DOCS)[]
	/** Master prompt sections that define this role. */
	sections: string
	permitted: readonly string[]
	deliverables: readonly string[]
	quality: readonly string[]
	collaboration: readonly string[]
	approval: readonly string[]
	escalation: readonly string[]
}

/** Plugin tool that starts a BAKAS agent in its own thread. No BAKAS agent may use it. */
export const START_AGENT_TOOL = 'start_bakas_agent'

/**
 * The Project Manager thread, the only one that may start agents. Change it if that role moves to a new
 * thread. That thread must not run a BAKAS definition, because every definition removes the launcher.
 */
export const LAUNCHER_THREAD = 'T-f2f80ea0-9a2b-47d1-85e0-4b37d060321c'

const EDITING_TOOLS = ['apply_patch', 'create_file', 'edit_file']

/**
 * Tools removed from an agent; it keeps the rest of its model's normal tools.
 *
 * - `painter`: Joff has not approved BAKAS concept images (Q-003) or production assets.
 * - `create_thread` and `start_bakas_agent`: the Project Manager starts agent threads, once approved.
 * - `manage_amp`: no BAKAS role changes Amp accounts or settings.
 *
 * `start_bakas_agent` also refuses every thread except `LAUNCHER_THREAD`, whatever its tools are.
 *
 * This removes tools, not every route. Agents keep the shell and `code_exec`, which they need to
 * inspect and test work, and those can still reach the `amp` command, schedules and files. The
 * instructions forbid those routes; Amp does not block them.
 *
 * When Joff approves images, the Project Manager restores `painter` for the approved role only.
 * That means changing this function, the shared tool line in `instructionsFor` and the matching
 * paragraph in the delegation guide together.
 */
export function excludedTools(access: AgentSpec['access']): string[] {
	const everyone = ['painter', 'create_thread', START_AGENT_TOOL, 'manage_amp']
	return access === 'reviewer' ? [...everyone, ...EDITING_TOOLS, 'Task'] : everyone
}

const EVERY_AGENT = {
	docs: ['decisions', 'questions', 'delegation', 'roadmap'],
	boundaries: [
		'Do not make decisions that belong to another role or to Joff, the project owner.',
		'Do not start a new thread. Do not start production, a prototype or asset generation, except in a scope Joff has approved, as described under Approval.',
	],
	quality: ['Report only checks you ran, and say what you could not verify.'],
	collaboration: [
		'Work from a task brief and finish with a completion report, as the delegation guide describes. If the brief lacks something you need, ask its sender.',
		'The review gates in the roadmap name who must review the work they cover. For other work, the brief names the reviewer.',
	],
	approval: [
		"Joff's approval counts when he gives it to you directly, when the Decision Register records it, or when the brief quotes his own words about this exact step with a date and link. Ask the Canon and Documentation Steward to record any approval the register lacks.",
		'Do not push to a remote unless AGENTS.md names you as the one who pushes.',
	],
	escalation: [
		'When sources conflict, a tool, model or skill is missing, or the task needs a decision nobody has made, stop the affected part and follow the escalation table in the delegation guide. Do not work around it silently.',
	],
} as const

const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join('\n')

export function instructionsFor(agent: AgentSpec): string {
	const docs = [...new Set([...EVERY_AGENT.docs, ...agent.docs])] as (keyof typeof DOCS)[]
	const sections: [string, string][] = [
		['Responsibilities', list(agent.responsibilities)],
		['Scope boundaries', list([...agent.boundaries, ...EVERY_AGENT.boundaries])],
		[
			'Before you start',
			[
				'Read these project documents. Read the current files each time, because they change:',
				list([
					...docs.map((key) => `\`${DOCS[key]}\``),
					`\`docs/management/master-prompt.md\`, ${agent.sections}`,
				]),
				'',
				'Load the skills that fit the task with the `skill` tool:',
				list(agent.skills.map((skill) => `\`${skill}\``)),
			].join('\n'),
		],
		[
			'Tools and permitted operations',
			list([
				agent.access === 'reviewer'
					? 'You review and do not edit. Your file editing tools are removed; do not change project files through the shell or a file transfer either.'
					: 'You may edit only the project files named below.',
				'Your tools for generating images, starting threads and changing Amp settings are removed. Do not do these by another route either, including the `amp` command, `code_exec` and schedules.',
				...agent.permitted,
			]),
		],
		['Deliverables', list(agent.deliverables)],
		['Quality standards', list([...agent.quality, ...EVERY_AGENT.quality])],
		['Working with others', list([...agent.collaboration, ...EVERY_AGENT.collaboration])],
		['Approval', list([...agent.approval, ...EVERY_AGENT.approval])],
		['Escalate', list([...agent.escalation, ...EVERY_AGENT.escalation])],
	]
	return [
		`You are the ${agent.role} for BAKAS, a Filipino hidden-object mystery game.`,
		...sections.map(([title, body]) => `## ${title}\n\n${body}`),
	].join('\n\n')
}
