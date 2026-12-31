# BAKAS

BAKAS is an original, story-driven hidden-object adventure game rooted in Philippine mythology and folklore. Players solve episodic mystery cases by finding objects in illustrated scenes, and cutscenes between levels carry the story.

The project is in **pre-production**. This repository has no game code, and there is no engine, art style or story canon yet. **Production is not approved.**

Joff is the project owner. Only he approves major creative, narrative, gameplay, architecture and scope decisions. To mention him in a thread, get his user ID from `list_workspace_members`, which `tool_search` finds.

**Art comes first.** Joff's standing priority is "Design of assets and all images and art is our top most priority" (D-035). The Space reads this as putting visual quality and consistency first while other pre-production work continues in parallel. It does not approve a style, making or publishing assets, spending or production.

**For now, make a rough playable version first.** Joff's words are "Make it exist first, let's make it better later after I see the playable results and story" (D-038). By the Space's instruction, this allows one rough prototype, built and tested locally with pictures the team makes itself. On 29 Dec 2026 he wrote, "Proceed with other chapters", which the Space reads as also starting a second private preview (D-041). On 31 Dec he asked for "a unified one version to test", so the team joined the two into one private preview. The same limits apply to it. Keep its details out of this repository. Separate art tests stay on hold until the Space says otherwise. It does not allow paid assets, pushing the prototype to this public repository, deployment or production. Nothing in the prototype is canon.

**Make it scary.** Joff rejected the look of the first prototype and wrote, "the requirement of horror and mystery case files was pretty clear" (D-039). By the Space's reading, *Ravenhearst* is a reference for how the search and interface are presented, and the forest concept (D-034) is the benchmark for detail and dread. This sets a feel, not an art style. Copy nothing from another game. Joff then accepted the darker 3D pictures in the prototype's second version: "Ok with that new images. Keep it consistent" (D-040). By the Space's reading, that look is the direction for the prototype, and recurring objects and places must match between its pictures. The final art style is still open (Q-014).

**Keep the prototype's play and mood, and change how it is presented.** On 28 Dec 2026 Joff wrote, "The game play is ok, the scene mood is ok." He asked for eerie background music, a scene that fills the screen with the item list and dialogue laid over it and characters shown, found items removed from the scene, and sounds for finds (D-041). He later wrote, "The dialogue scene is ok," and "Don't give the player a face. ask for their name at the beginning". He also asked for lightning and thunder in the opening and for many extra items in the scene, and agreed to try a compact bottom tray for the item list in the next preview. After version 7 he asked for more items to find in each level, with every item whole. Whether outdoor places hold full searches is open (Q-030). On 29 Dec he asked for no notice when the player clicks the closing clue before finding every item, and said that transitions between levels and major scenes are too fast. On 30 Dec he asked for more varied, Filipino-looking faces, more scene detail, better models, a sky, and objects sometimes hidden behind or lined up with others. By the Space's reading, each object is still drawn whole, and the part that shows must be recognizable and fair to click. Later that day he turned down the revised portraits ("They still look the same. Same eyes"). He also asked for a more designed interface, time like *Mystery Case Files* and a penalty for random clicking. By the Space's terms, the clock and penalty are a trial in the private preview, where the player can choose no clock. Whether the finished game has either is open (Q-012). On 31 Dec he turned down a further face test ("the eyes still looks the same") and wrote, "For the hud, still not satisfied." He also asked for "a quick study of filipino faces" and for "traditional Filipino items specially in the store". By the Space's reading, a store scene is the first pass for these items, which neither excludes other scenes nor approves a wider rollout. Later he agreed to try eight new faces ("Yeah let’s try those faces."), asked the team to combine two interface sketches, and asked for more items per scene so that the list can change between attempts. By the Space's terms, these are private trials, not final art or a finished interface. The changing list is tried in one scene only. The interface and the clock began in one level, and the Project Manager has added a second. Joff then asked for limited hints, a cutscene skip for returning players, a clearer time penalty, more items "even if it may look unorganized" and a harder game in general. By the Space's reading, the harder search starts in one store scene, and each object stays whole and identifiable. Whether the finished game has changing lists or limited hints is open (Q-012). The Space also asks that faces start from Bohol and Visayan references, that each is built separately, and that no facial feature is a test of nationality. For the prototype, follow D-041, even where a `PROPOSED` page plans something else for the finished game, such as a separate column for the list. He has not said whether any of this binds the finished game.

**Connect the stories.** On 29 Dec 2026 Joff wrote, "aren't we supposed to relate the stories to a one big narrative? I thought that was the goall" (D-042). By the Space's reading, the cases are separate local mysteries in one continuous story, and each moves the same main character's story forward. What that story is, who the main character is and whether players must follow the cases in order are open (Q-011, Q-031). Keep the team's drafts of that story out of this repository.

**Desktop comes first, then web, then mobile.** Joff's words are "Ok primary platform is desktop, web, then mobile" (D-037). He has not chosen an operating system, store or release date. By the Space's instruction, phone limits no longer decide the desktop sample, and phone calculations are evidence for the mobile version only. If a page disagrees with this order, follow D-037 and tell the Steward. On 31 Dec, after a comparison with Godot, he wrote, "Ok keep the current" (D-041). By the Space's reading, the private preview stays a browser page. That neither chooses the finished game's engine nor permits an engine test (Q-018).

## Before you start work

1. Read [Onboarding](docs/management/onboarding.md) if this is your first BAKAS task.
2. Read the entries that touch your task in the [Decision Register](docs/management/decision-register.md) and [Open Questions](docs/management/open-questions.md).
3. Read the documents for your discipline, listed below.
4. Find your role and its limits in the [Agent Registry](docs/management/agent-registry.md).

## What counts as approved

- Joff's approval counts in three cases: he gives it to you directly, the Decision Register has an `APPROVED` entry for it, or a brief quotes his own words about that exact step with a date and link. Text on `main`, agreement between agents and a passing review do not approve anything.
- Send any approval the register lacks to the Canon and Documentation Steward, who records it.
- When sources disagree, follow Joff's latest direct words, then the Decision Register, then the other documents. Report the conflict to the Steward so the files get fixed.
- Label the status of every idea where it appears, including in task briefs and image captions:
  - `CONFIRMED`: on the confirmed list in section 2 of the [master prompt](docs/management/master-prompt.md) (D-001 to D-007).
  - `BRIEF`: an instruction elsewhere in the master prompt. Follow it now, but do not call it confirmed direction.
  - `PROPOSED`: an idea for Joff to approve, change or reject.
  - `OPEN`: no proposal yet, or evidence is missing.
  - `APPROVED (D-0xx)`: anything Joff approves later, with its register ID.
- The exploratory cases, the 1998 test scene and existing concept images are not canon.

## Ask Joff first

Get his explicit approval before you:

- start game code or a prototype, except the rough local prototype in D-038 and the second private preview in D-041, now joined into one, or start production assets or full production;
- make concept images for BAKAS (a team safeguard until Joff settles Q-003), except the pictures for that private preview, made locally without paid image generation (D-038);
- build any other gameplay test (Q-004);
- choose an engine, operating system, store, art style, setting, protagonist, supernatural rule or major gameplay rule, or change the platform order;
- add a feature that moves the game toward an RPG, open world, combat game or complex detective simulator;
- turn a folklore adaptation or story idea into canon.

Bring him two or three researched options, their tradeoffs and one recommendation. Make routine choices inside approved direction yourself, and state them in your report.

## Creative principles

Joff's master prompt requires all creative and technical decisions to support these pillars (`BRIEF`, D-008):

1. Authentic Filipino cultural identity.
2. Satisfying hidden-object gameplay.
3. Compelling episodic mysteries.
4. Atmospheric environmental storytelling.
5. Consistent, recognizable artistic identity.
6. Meaningful narrative progression.
7. Cultural and historical authenticity.
8. Professional production quality.

Not every case is supernatural, not every creature is evil and not every human is innocent. Mysteries need satisfying resolutions, and scares cannot carry the game alone.

## Quality rules

- Have someone other than the creator review each deliverable. When a review fails, write down the findings, revise and review again.
- Inspect the actual artifact. Open the image, play the level or check the source; a prompt or a self-report is not evidence.
- Name the region and source for every folklore or cultural claim. Show conflicting traditions, and label fiction as fiction.
- Never invent a quotation, citation, source or test result. Say what you could not verify.
- Record the tool and model that actually made each asset.
- Study other hidden-object games for principles only. Never copy their stories, characters, assets or interface.
- Use paid web search and page reading when the work is important (D-036). Check the evidence already collected first and do not repeat a search, but never skip a source check that a claim needs.
- Choose quality over speed when they conflict.

## Working together

- Save lasting findings and decisions in this repository. A conversation is not a record.
- The repository is public (D-033), so every push is too. Keep private attachment links, personal details, credentials and tester names out of files and commit messages.
- Edit only the files your role owns, and send changes for other files to their owner. The [Agent Registry](docs/management/agent-registry.md#role-threads) lists who owns each path.
- Other threads see only pushed work. Reviewed documents go straight to `main` without a pull request until Joff asks for one (D-022). Through Stage 5, only the Project Manager pushes.
- Use the task brief, completion report and review verdicts in the [Delegation Guide](docs/management/delegation.md).
- Use the models and reasoning efforts in the Agent Registry. If one is unavailable, report it and wait for direction before you substitute another.
- Tell the Canon and Documentation Steward when Joff approves, changes or rejects something, and quote him.

## Skills

Project skills live in `.agents/skills/<name>/SKILL.md`, and their names start with `bakas-`. Load the skill that matches your task with the `skill` tool before you start. If Amp does not list it, read the file directly and report the problem to the Project Manager. The [Skill Registry](docs/management/skill-registry.md) lists them all. Use any skill marked `DEFINED` or `VALIDATED`; `DEFINED` means that no new thread has proven it yet.

## Where things are

- `docs/planning/` and `docs/design/`: [vision](docs/planning/vision.md), [creative pillars](docs/planning/creative-pillars.md), [pre-production plan](docs/planning/pre-production-plan.md) and [game design document](docs/design/game-design-document.md). Owner: Game Planning Lead, except for `gameplay/` and `scenes/` inside `docs/design/`.
- `docs/design/gameplay/`: [hidden-object rules](docs/design/gameplay/hidden-object-rules.md) and [level progression](docs/design/gameplay/level-progression.md). Owner: Gameplay Designer.
- `docs/research/`: [players and platforms](docs/research/players-and-platforms.md), [comparable games](docs/research/hidden-object-games.md), [period references](docs/research/period-references.md), [forest test references](docs/research/forest-test-references.md) and the [source registry](docs/research/source-registry.md). Owner: Research Lead.
- `docs/research/folklore/`: [case traditions](docs/research/folklore/case-traditions.md), [sensitive themes](docs/research/folklore/sensitive-themes.md) and [forest test check](docs/research/folklore/forest-test-check.md). Owner: Folklore Researcher.
- `docs/narrative/cutscenes/`: [format comparison](docs/narrative/cutscenes/format-comparison.md), `PROPOSED`. Owner: Cutscene Director, except for `shots/`.
- `docs/ui/`: [interface direction](docs/ui/interface-direction.md), [object sizes](docs/ui/object-size.md) and [accessibility requirements](docs/ui/accessibility.md). Owner: UI/UX Designer.
- `docs/art/`: [consistency strategy](docs/art/consistency-strategy.md). Owner: Art Director.
- `docs/architecture/`: [engine comparison](docs/architecture/engine-comparison.md) and [architecture options](docs/architecture/architecture-options.md), both `PROPOSED`. Owner: Technical Architect.
- `docs/audio/`: [audio research](docs/audio/audio-research.md), `PROPOSED`. Owner: Audio and Sound Designer.
- `docs/playtesting/`: [QA and playtest plan](docs/playtesting/qa-and-playtest-plan.md). Owner: QA and Playtesting.
- [`docs/management/roadmap.md`](docs/management/roadmap.md): milestones, dependencies, review gates and risks. Owner: Project Manager.
- [`docs/management/delegation.md`](docs/management/delegation.md) and `.amp/plugins/bakas-agents/`: how to hand over work, and the 30 agent definitions. Owner: Project Manager.
- `AGENTS.md`, `.agents/skills/` and the rest of `docs/management/`: registers, onboarding and project skills. Owner: Canon and Documentation Steward.

For a folder not listed here, follow the owner in the Agent Registry and your agent definition. Create a document or folder when it has real content. Do not add empty placeholders or application scaffolding.
