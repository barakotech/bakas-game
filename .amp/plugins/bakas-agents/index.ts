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

import type { PluginAPI } from '@ampcode/plugin'
import { creative } from './creative'
import { engineering } from './engineering'
import { management } from './management'
import { research } from './research'
import { excludedTools, instructionsFor } from './spec'
import { visualAndAudio } from './visual-audio'

export const description = 'Adds the 30 BAKAS project agents, each with its assigned model, effort, skills and limits.'

export default function (amp: PluginAPI) {
	for (const agent of [...management, ...research, ...creative, ...visualAndAudio, ...engineering]) {
		const { definition } = amp.createAgent({
			name: `BAKAS ${agent.role}`,
			model: agent.model,
			reasoningEffort: agent.effort,
			instructions: instructionsFor(agent),
			tools: { exclude: excludedTools(agent.access) },
			display: { label: agent.label },
		})
		amp.registerAgentMode({ key: agent.id, description: agent.description, agent: definition })
	}
}
