# Case and level progression

**Owner:** Gameplay Designer. **Version:** 0.16, 27 Dec 2026. **Phase:** pre-production. The Game Design Expert's review passed v0.3 on 27 Dec 2026. Version 0.4 updated what the paper test can show. It passed independent review with minor fixes, which version 0.6 applies. Version 0.8 lit the kitchen example with a kerosene lamp and rewrote the comparison to match. It passed independent review with minor fixes, which version 0.9 applies. Version 0.10 updated how the case length table counts cutscene art. It passed independent review with minor fixes, which version 0.11 applies. Version 0.12 updated the count of description pictures and silhouettes. It passed independent review with minor fixes, which version 0.13 applies. Version 0.14 added two edits from the independent review of the [container view](hidden-object-rules.md#the-container-view), about container pictures and the total at 10 objects a level. It also changed the note on believable containers. Version 0.15 says which of them can open in place. Both changes passed independent review with minor fixes, which version 0.16 applies. Joff has not approved it.

**Recommendation (PROPOSED):** a case has 6 levels in 4 places, with two places returning changed. The first level should be a small, lit indoor place.

**How long a case takes is `OPEN`.** Our untested estimates for six levels are 30 to 42 minutes for experienced players and 61 to 88 for newcomers, so plan for about 30 to 90. The original target of 45 to 65 minutes sits between them and is not an estimate.

This page compares case lengths, maps a generic case and compares two kinds of first level. It uses the [hidden-object rules](hidden-object-rules.md) and builds on the [Game Design Document](../game-design-document.md) (GDD). Joff decides case length ([Q-013](../../management/open-questions.md)).

**Everything here is PROPOSED and untested** unless a line says otherwise. The map names no person, creature or place, because no story canon exists. Object counts assume that a phone as small as the iPhone SE is supported, with the 9 mm tap areas in the [object-size draft](../../ui/object-size.md) (RB-03). A Galaxy A07, RB-03's low-cost comparison, has [room for more](hidden-object-rules.md#do-the-objects-fit-on-a-phone).

**If RB-03 settles on 14 mm areas as a layout rule, the counts, times and case length on this page must be redone.** A level would hold about 6 listed objects on the iPhone SE, or 8 to 10 on the Galaxy A07.

## Case length

**The biggest unknown is how long one find takes.** Both estimates below are untested, and neither comes from BAKAS players. They use paces from the [comparable games report](../../research/hidden-object-games.md) (RB-02):

- **Experienced players:** 12 to 20 seconds for each listed object, from thin evidence.
- **Newcomers:** 40 to 60 seconds for each listed object. This comes from **one game maker's guess** that newcomers need two or three times as long.

Both add 1.5 minutes a level for the arrival, trace and close view, and 60 to 90 seconds for each cutscene.

| | 4 levels | 5 levels | 6 levels (recommended) | 10 levels |
|---|---|---|---|---|
| Experienced players | 20 to 28 minutes | 25 to 35 minutes | 30 to 42 minutes | 49 to 70 minutes |
| Newcomers | 40 to 58 minutes | 51 to 73 minutes | 61 to 88 minutes | 103 to 148 minutes |
| Places to draw, plus changed versions | 3 + 1 | 4 + 1 | 4 + 2 | 7 + 3 |
| Listed objects and traces | 44 + 4 | 56 + 5 | 68 + 6 | 116 + 10 |
| Cutscenes, and the proposed limit on new pieces of art for them | 5, up to 20 | 6, up to 24 | 7, up to 28 | 11, up to 44 |
| Traces before the last level | 3, so the ending must use them all | 4, one to spare | 5, two to spare | 9 |
| Main risk | Too short, and the mystery feels obvious | Two story jobs share one level | The middle repeats if places feel alike | Search fatigue, and about 1.6 times the art before anyone can finish a case |

**A new piece of art** is a new view, a new pose or expression, or a changed part of an approved picture, made for a cutscene. The limit allows an average of 4 for each cutscene, so one may use more and another fewer. For six levels that gives 28, the GDD's proposed limit for a case, which is provisional. It is a ceiling, not the plan: the recommended [cutscene format](../../narrative/cutscenes/format-comparison.md) needs about 21. Level scenes and their changed versions, close views of traces and pictures of open containers are counted separately.

**One level** takes about 4 to 5 minutes for experienced players and 9 to 13 for newcomers, on average and without its cutscene.

**The original target is separate.** The GDD aimed for 6 to 9 minutes a level and 45 to 65 minutes a case. No evidence supports either, and 6 to 9 minutes fits neither group above. At that level length, 4, 5, 6 and 10 levels would take 29 to 44, 36 to 54, 43 to 65 and 71 to 107 minutes.

**RB-02's own case figures differ slightly:** 22 to 36 minutes for experienced players and 58 to 87 for newcomers. It counts an earlier GDD's 76 finds, including traces, and leaves out arrivals. We count 68 listed objects and cover the traces and arrivals in the 1.5 minutes.

**We recommend 6 levels, and the margin over 5 is small.** The GDD asks an ending to use at least three earlier traces, and both leave enough. Six levels give each story job in the map below its own level. With five, one level must do two jobs, such as breaking the first explanation and bringing the causes together. Six also leave two spare traces for a wrong explanation, and both returning places. The price is one more level, one more changed picture and one more cutscene.

**Five levels is the strongest alternative.** Choose it if the first case has only five true discoveries, or if newcomers need well over an hour and tire before the end. RB-02 would shorten the lists first, which keeps the story whole. **Choose 8 to 10 levels**, RB-02's alternative, if most players finish at the experienced pace and want a longer paid case. RB-02 warns that one case is short for a paid game, so length also depends on price and on whether cases are sold together (Q-020).

If tests come in short, add story or a changed scene, not more objects. Longer lists crowd a phone scene.

An earlier pre-production plan also listed "2 hours or more". That needs about 14 levels at the original target's pace (99 to 149 minutes).

## Level map

This is a generic case for the Story Orchestrator to fill. `C0xx` stands for any case.

| Level | Place | Story job | Question the player leaves with | What the trace must do |
|---|---|---|---|---|
| C0xx-L01 | A | Show ordinary life, then the first wrong detail | What happened here? | Show that something does not fit |
| C0xx-L02 | B | Show who or what is at risk | Who would want this, or gain from it? | Connect a person to the problem |
| C0xx-L03 | C | Give a believable first explanation | Is it really that simple? | Support that explanation and stay true later |
| C0xx-L04 | A, changed | Break the explanation | Then what are we missing? | Contradict level 3, using something the player saw in level 1 |
| C0xx-L05 | D | Bring human and supernatural possibilities together | Which one is it, or is it both? | Make sense of at least one earlier trace |
| C0xx-L06 | B, changed | Give the final discovery | Answered by the resolution | Settle the question together with at least three earlier traces |

| Level | New idea | Listed objects | Named / silhouette / contained | Easy / medium / hard | Difficulty points | Unlisted props, at least | Minutes, middle estimate | Experienced | Newcomers |
|---|---|---|---|---|---|---|---|---|---|
| L01 | Search, hint and trace | 10 | 10 / 0 / 0 | 6 / 4 / 0 | 4 | 5 | 5.5 | 3.5 to 4.8 | 8.2 to 11.5 |
| L02 | Hard finds | 12 | 12 / 0 / 0 | 6 / 5 / 1 | 7 | 6 | 6.8 | 3.9 to 5.5 | 9.5 to 13.5 |
| L03 | Silhouettes | 12 | 9 / 3 / 0 | 4 / 6 / 2 | 10 | 6 | 7.3 | 3.9 to 5.5 | 9.5 to 13.5 |
| L04 | Containers | 12 | 10 / 0 / 2 | 4 / 5 / 3 | 11 | 6 | 7.6 | 3.9 to 5.5 | 9.5 to 13.5 |
| L05 | None: silhouettes and containers together | 12 | 8 / 2 / 2 | 2 / 6 / 4 | 14 | 6 | 8.2 | 3.9 to 5.5 | 9.5 to 13.5 |
| L06 | None | 10 | 10 / 0 / 0 | 5 / 4 / 1 | 6 | 5 | 5.9 | 3.5 to 4.8 | 8.2 to 11.5 |
| **Total** | | **68** | **59 / 5 / 4** | **27 / 30 / 11** | **52** | **34** | **41.3** | **22.6 to 31.7** | **54.3 to 77.0** |

If all four 12-object levels dropped to 10, the case would have 60 listed objects and 66 finds.

Difficulty points add the [hiding factors](hidden-object-rules.md#requirements-for-every-scene) of the listed objects. **The middle estimate** shows how time follows difficulty from level to level. It takes 1.5 minutes for the arrival, trace and close view, plus 20, 30 or 45 seconds for an easy, medium or hard find. We chose those seconds; nothing supports them yet. With cutscenes, the case comes to about 48 to 52 minutes. Half those times gives 32 to 36, and double gives 81 to 84.

The [paper test](hidden-object-rules.md#paper-test-plan) gives a first pace for four experienced players and four newcomers. It can suggest that a pace above is wrong, but it [cannot choose between 5 and 6 levels](hidden-object-rules.md#what-four-people-per-group-can-show-about-case-length).

### Why the difficulty rises this way

**Difficulty grows through how objects are hidden, because a small phone has little room for more of them.** Levels 2 to 5 all have 12 objects, while their points rise from 7 to 14. Each new kind of search first appears in a level that is only slightly harder than the one before, and returns in level 5.

Level 5 is the hardest. Level 6 drops to 6 points so that a stubborn object does not stall the ending. It adds nothing new, and its one hard find should not be last on the list.

An earlier GDD put the peak in level 4, with 14 objects and containers introduced together. We moved the peak to level 5 so that players learn containers before the hardest search. The strongest alternative is to keep the peak in level 4, which gives a longer rest before the ending. Choose it if testers reach level 6 tired.

**Reading the map as a player** shows two risks. Levels 2 to 5 may feel alike because their counts match, so each needs a different kind of place and mood. The drop at level 6 may feel empty, so its trace must carry the weight.

### Rules between levels

- Levels open in order. The next one opens when the level is saved as complete, not when the cutscene ends, so quitting a cutscene loses nothing.
- A player who quits during a cutscene returns to it and can skip it. The case file keeps the summary.
- Finished levels can be [replayed](hidden-object-rules.md#11-leaving-and-replaying) at any time, without touching a level in progress.
- Whether later cases open in order, by purchase or all at once is `OPEN`. It depends on release and payment (Q-020).

### Places that return

A place returns only if the change answers or raises a question. For levels 4 and 6:

- keep the same viewpoint and layout, so the player can recognize it;
- change at least three visible things because of the story, and let the trace be one result of that change;
- use a new list, and never ask again for an object found there before;
- **prove the supply before choosing the place:** A and B each need 22 different listed objects across two visits (10 and 12), and every one must pass the size check and suit the region and period;
- plan both versions before drawing the first, so the changed objects have room.

An object listed on one visit can be an unlisted prop on the other, so props need no extra supply. List at least 28 candidates for a returning place, because some will fail the checks. The number 28 is our allowance, not a measured rate.

The strongest alternative is six different places. It adds variety and halves the supply each place needs, but needs six base places instead of four. Choose it if a place cannot supply 22 objects, or if players call a returning place reused.

Avoid three indoor or three outdoor levels in a row. Follow a crowded place with a sparser-looking one, and a tense level with a calmer arrival.

### What each case must supply

The Story Orchestrator gives us, before any scene brief:

1. six discoveries in the order the player must understand them;
2. a real reason for each trace to be in its place;
3. whether each trace points to a human cause, a supernatural cause or both;
4. at least three earlier traces that the ending uses;
5. what changes in places A and B, and why;
6. the protagonist's reason to look closely in each place.

If the story has only five true discoveries, use five levels. Do not add a filler level.

### What one case costs to author

| Work | Count |
|---|---|
| Base places, plus changed versions | 4 + 2 |
| Items with selection areas: 68 listed objects, 6 traces and 4 containers | 78 |
| Pictures of open containers | 4, plus 1 full picture for each container that opens in a view |
| Close views of traces | 6 |
| Descriptions for listed objects, each with a picture ([Q-029](../../management/open-questions.md#for-joff-after-stage-4-research)) | 68 descriptions, with text in every launch language, and 68 pictures. If the pictures are silhouettes, the 5 silhouette entries reuse theirs, so the total stays 68. If they are clear drawings, those entries need 5 silhouettes as well, which makes 73 |

## Indoor or outdoor for the first level

The pre-production plan asked for this check. It compares a close view of the waiting shed and tricycle from *Huling Biyahe* with a kitchen corner suited to *Hatinggabi*. **Both cases are exploratory, and neither scene is canon.** We compared written layouts only. No picture exists.

Both use level 1's 10 objects and RB-03's two phones. The size a find needs depends on the phone:

| Width shown | iPhone SE, 5 mm trial (6 mm) | Galaxy A07, 5 mm trial (6 mm) |
|---|---|---|
| 1.5 m | About 9 cm (11) | About 7 cm (8) |
| 2 m | About 12 cm (14) | About 9 cm (11) |
| 3 m | About 18 cm (21) | About 14 cm (16) |

| Question | Outdoor: shed bench and tricycle at night | Indoor: kitchen corner lit by one kerosene lamp |
|---|---|---|
| Can the frame be close enough? | Only by choosing. Shed and tricycle together need about 3 m, so finds must be about 18 cm or larger on the SE and 14 cm on the A07. The bench alone fits in 2 m | Yes. A counter, shelf and floor fit in 1.5 to 2 m |
| Ordinary things that may be large enough | 18: lantern, bag, basket, pail, fuel can, spare tire, radio, hat, folded sack, raincoat, poster, route sign, broom, blanket, bottle crate, seat cushion, water jug, cardboard box | 31: cooking pot, kettle, pan, basin, water dipper, plates, serving tray, winnowing basket, vacuum flask, lamp, radio, clock, calendar, glass jar, chopping board, pail, stool, market basket, bag, hat, framed photo, mirror, folded cloth, broom, raised clay stove, firewood, clay water jar, coconut grater, mortar, rice sack, egg tray |
| Enough for level 1? It needs 10 finds and 5 props | Yes, with 3 to spare | Yes |
| Enough for place A? Levels 1 and 4 need 22 different listed objects | **No, 4 short** | Yes, with 9 to spare before any fail a check |
| Where objects can sit | Bench, floor and posts. Sky, rain and dark road stay empty | Wall, shelf, counter, table and floor, where the lamp reaches |
| Random layouts that fit [10 mixed objects and a trace](hidden-object-rules.md#do-the-objects-fit-on-a-phone) | SE: **26%**. A07: **100%**. Both at 55% usable | SE: **96%**. A07: **100%**. Both at 80% usable, **if the lamp lights that much** |
| Fair light | Hard. A lamp and headlight leave deep shadow, and rain adds reflections | Also hard, but easier to plan. The room is dry, the walls return some light, and the lamp can stand among the finds. Corners, the backs of shelves and the floor under a counter still go dark |
| Believable containers | A bag or the tricycle's compartment. Either can open in place if its opening faces the player and its object passes the check | Lidded basket, jar, covered pot or simple cabinet. On a small phone, the first three will usually need a [container view](hidden-object-rules.md#the-container-view), because the rim hides what is inside. A simple cabinet can open in place, because its door faces the player, if its object passes the check. RB-05 found that about half of rural Leyte homes in 1980 stored things in baskets instead of cabinets. It does not say whether the baskets had lids |
| Trace | Strong: marks on a wet floor can tell a story at once | Good: something moved, missing or facing the wrong way |
| Mood and identity | Stronger hook, and a more distinctive picture | Everyday Filipino life first, which fits level 1's job |
| Main art risk | Tricycle construction, wet surfaces and night light must all be right | Household details must suit the region and period, and lamplight must look real and still show every find |

The object lists and sizes are everyday estimates, and the 55% and 80% shares are assumptions. On the SE, the vacuum flask, water dipper, glass jar and clock sit near the size limit. Firewood counts only as a bundle, because single sticks are too thin, and the raised stove may serve better as a surface than as a find. **The kitchen has just enough large objects on paper:** without those six, and without the lamp itself, 24 remain for the 22 that place A needs. That leaves only 2 to spare, and level 4's two containers may use them up. Find more candidates before choosing the place. The Hidden-Object Scene Designer must measure real examples, and research must confirm that each object suits the region and years. [RB-05](../../research/period-references.md#the-kitchen-wood-fire-clay-stove-baskets-carried-water) supports the raised clay stove, firewood and kerosene lamp for rural homes, but its evidence comes from other years or provinces. A different writer could find more objects for either place.

**We still recommend the indoor first level, but no longer for its light.** It has more surfaces and enough objects for two visits, and it can show ordinary life before anything goes wrong. It also offers more kinds of container, but on a small phone most of them would need an extra picture. **Fit is not the reason:** it favors the indoor scene on the SE, but on the A07 both scenes have room. The outdoor scene is possible for a single level of 10 objects. We are fairly confident about surfaces and supply. We are unsure about light, and about the appeal, because players may find the outdoor scene more exciting.

**Fair light is now the kitchen's main risk.** A kerosene lamp is much dimmer than a bulb. RB-05 gives 10 to 15 lumens for a portable one, "a small, dim pool of light". That light also falls off fast. Without light from the walls, an object 1.5 m from the flame gets about a ninth of the light of one at 0.5 m. Dark areas cost room as well. If only 70% of the picture can hold finds instead of 80%, the share of random SE layouts that fit drops from 96% to 79% with 10 objects, and from 51% to 20% with the 12 that level 4 needs. On the A07, all of them still fit. These figures are optimistic for a lamp. The model blocks one patch and checks only each area's center, while real lamplight fades in every direction and can leave part of an object dark.

So the kitchen has conditions too. The distances and shares are untested:

- stand the lamp among the finds, with every find within about 1 m of it. In a 2 m wide picture, that means near the middle;
- paint the lamplight brighter than in life if needed, but keep the lamp as the believable source of every highlight and shadow;
- check every find, and the inside of every open container, for contrast and in grayscale as [RB-03](../../ui/object-size.md#3-check-the-light-and-identity) describes, and put dark pots and pans against something lighter;
- if the SE is supported, light at least 80% of the picture well enough to hold finds;
- keep the flame steady, because the [accessibility page](../../ui/accessibility.md) asks for no flickering lamps. Keep the stove unlit, because a fire would be a second light that flickers.

**The same kitchen by day is the safer choice for light,** with light from a window or door. It keeps every advantage above, so nothing in this comparison favors the lamp over daylight. Use the lamp only if the story or mood needs it and the finds pass the checks above. Moving the lamp to level 4 is riskier, because that level has 12 objects and two containers. A pressure lamp is brighter, at 40 to 100 lumens, but only 2% of homes used one in the survey RB-05 cites, so it would need a reason to be there.

**This does not reject *Huling Biyahe* as the first case.** It can still open outdoors in its cutscene and begin play in a small indoor place linked to the driver, if the Story Orchestrator finds a true reason for one. The shed suits level 3, which is used once and has no container. If the SE is supported, ask for 10 objects there instead of 12. Level 5 is also used once, but it is the hardest level and has two containers.

If the first playable level must be the shed, use these conditions:

- use the shed once, and return to a different place in level 4;
- frame the bench at 2 m wide or less, with only part of the tricycle at the edge;
- ask for 10 objects, with no container;
- list at least 20 believable things that pass the size check before drawing;
- keep every find inside the lamp's light;
- keep the wide road for the cutscene.

If the brief fails any of them, use another place. An outdoor scene by day, such as a market stall or yard, may avoid the light problem and is worth comparing later.

**What would make us look again.** The paper test uses line drawings without light or reflections, so it cannot reverse this choice. If testers call several indoor objects hidden or misnamed, or most would rather play the outdoor drawing again, we would review both briefs. A lamplit kitchen picture would tell us most, because light is now its main risk. Only real scene images, tested with players, could settle the choice, and those need Joff's permission (Q-003).

## Values to test

| Value | Start | Test |
|---|---|---|
| Seconds for easy, medium and hard finds | 20, 30, 45; RB-02 suggests 12 to 20 for experienced players and 40 to 60 for newcomers | Paper test, then software |
| Fixed time in a level | 1.5 minutes | Software test |
| Hard finds in the hardest level | 4 | Software test: hint use and complaints for each object |
| Changed things in a returning place | 3 | Software test: do players say what changed without being asked? |
| Candidates listed for a returning place | 28 | The first two scene briefs: how many fail the checks? |
| Levels in a case | 6 | A full-case test: where do people stop, and do they want another? |

The [rules page](hidden-object-rules.md#changes-to-send-to-the-game-planning-lead) says which versions of the GDD and the pre-production plan include our latest changes.
