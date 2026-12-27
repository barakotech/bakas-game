# What other hidden-object games teach us (RB-02)

**Owner:** Research Lead · Pre-production, 27 Dec 2026 · Revised after independent review; independently reviewed 27 Dec 2026

**The draft rules match what works in calm hidden-object games: a clear list, no timer, no penalty for wrong taps and hints that refill.** The weak point is length, because we found no measured pace. Our times assume about 36 seconds for each find, while other games run from under 12 seconds to over a minute. By our rough calculation, a case could take an experienced player 22 to 36 minutes and a newcomer 58 to 87. The newcomer figure rests on one game maker's guess, not a measurement. **Do not set a budget around a length until it is tested.** **These case totals use an older count of 76 finds. Use the 28 to 80 minutes in the [level progression](../design/gameplay/level-progression.md#case-length) instead. It assumes 10 listed objects in every level on desktop, and is also untested.**

This report informs Q-012 (rules) and Q-013 (case length) in [Open Questions](../management/open-questions.md), and tests the numbers in the [Game Design Document](../design/game-design-document.md). It draws on developer interviews, reviews and search studies. We did not play the games. `SRC-` links open the source; the [source registry](source-registry.md) records its date and reliability. Recommendations are **PROPOSED**.

## How the draft rules hold up

| Draft rule | Result | Strongest alternative |
|---|---|---|
| 10–14 listed objects | Supported as a range players accept | 8–10 for the mobile version, if phones make scenes crowded. The desktop plan is 10 in every level (`PROPOSED`) |
| No timer | Supported for this mood, although popular rivals use time pressure | Optional timed replay |
| No wrong-tap penalty | Supported, with one open risk | Short pause after many rapid wrong taps |
| Unlimited hints, about 30 seconds apart | Common, and fits players who want to relax | No wait at all |
| Every listed object is required | Contested | Let players leave after most of the list |
| One "trace" after the list | Promising, but we found no direct test | Put story evidence on the list |
| Level of 6–9 minutes | **Untested** | 3–5 minutes |
| Case of 45–65 minutes | **Untested.** Short for a full paid game, even if it is right | Longer case, or several cases sold together |

## Findings

### Lists: ten or so objects works, if every name is exact

- The maker of the mobile game *Hidden Objects* raised its list from 5 to 8, then 10. Players stayed longer and came back slightly more often. Going to 12 helped "slightly", but the studio could not make scenes fast enough. It says rivals usually ask for 15 (Azur Games, Jan 2026, [SRC-046](https://azurgames.com/blog/how-content-experiments-boosted-rewarded-ad-views-by-40-and-iaps-by-20-in-a-six-year-old-hyper-casual-puzzle-game)). *June's Journey* uses about 10 ([SRC-002](https://naavik.co/deep-dives/junes-journey-hidden-object-game)). Both are free games with short rounds, so this supports the number, not the story format.
- **Vague names are a repeated complaint.** One reviewer could not tell which "bottle", "vase" or "jar" a game wanted ([SRC-047](https://gamecritics.com/daniel-weissenberger/voodoo-chronicles-the-first-sign-review)). Another found a sandal called a "shoe" (June 2008, [SRC-048](https://www.gamezebo.com/reviews/mystery-stories-island-of-hope-review)). A long-time player lists wrong translations and objects that fit the name but do not count ([SRC-049](http://www.gameboomers.com/Editorial/HOI/HOI.htm)).
- *Hidden Folks* gives every target a written clue tied to a small story. More than 150 volunteers helped translate the text and improve the clues in over 14 languages (Apr 2017, [SRC-050](https://stefan-lesser.com/2017/04/20/behind-the-game-hidden-folks)).

**For BAKAS:** the draft rule that a name fits one object only is right. Filipino and English need separate checks, because a name can be exact in one language and vague in the other.

### Objects that belong in the story beat random clutter

- Reviewers mock scenes full of unrelated things. One asked why someone escaping an underground prison needs "a pillow, basket, and monkey" (SRC-047).
- A reviewer called scenes where the objects "have a logical context" the most thrilling part of *Island of Hope* (SRC-048).
- In *Enigmatis*, scenes yield items or information for an evidence board. The reviewer said this larger role in the story made them more enjoyable ([SRC-051](https://cogconnected.com/review/enigmatis-the-ghosts-of-maple-creek-review)).
- Removing the list completely has a cost. *Drawn: The Painted Tower* dropped traditional hidden-object scenes. Players found it too hard to get into, both for that reason and because it had so many abstract puzzles (Nov 2010, [SRC-052](https://www.gamedeveloper.com/design/casual-meets-core-for-a-drink-developing-i-drawn-i-)).

**For BAKAS:** this supports the trace as a way to give each search a story purpose. It does not show that asking for it *after* the list is better than putting it on the list. The paper comparison in the draft design is the right test.

### No timer and no penalty suit a calm game

- *Hidden Folks* cut its timed areas because replaying them was "too frustrating for most players". Its designer wants players "to tap everything with no penalty" (Mar 2017, [SRC-053](https://www.gamedeveloper.com/design/building-thousands-of-tiny-interactions-into-i-hidden-folks-i-)).
- *June's Journey* has no time limit in its main scenes. One later event that pushed players hard was poorly received (SRC-002).
- **The case for timers:** popular rivals are built on time pressure. *Seekers Notes* and *Secret Society* shorten the time limit as players advance. *June's Journey* itself has a combo bar, which Naavik calls a "soft nudge towards timed performance", and timed club rounds about twice a week (SRC-002). We infer that a clock also gives players a reason to replay a scene. BAKAS is built around a story instead, so we still recommend no timer.
- **The case for penalties:** other successful games do punish mistakes. *Hidden Objects 2* dropped its timer but takes a life for a wrong tap ([SRC-054](https://www.pocketgamer.biz/how-azur-games-increased-retention-and-doubled-revenue-with-hidden-objects-2)). *June's Journey* takes points when a streak breaks. *Enigmatis* penalizes wrong clicks only in expert mode (SRC-051). These rules discourage tapping everywhere, a risk our draft already names.

### Hints should be easy to accept

- A 30-second refill has precedent in *June's Journey* (SRC-002) and in the normal mode of *Enigmatis*, where expert mode waits 60 (SRC-051). A player's list of dislikes includes limited hints and slow refills (SRC-049).
- **Players may avoid hints because asking feels like failing.** The *Drawn* team saw this in testing. It renamed "hint" to "advice" and reported the problem solved (SRC-052). *Hidden Folks* testers were ashamed when they could not find something (SRC-050).
- Gentle first steps can misfire. The first *Drawn* gave hints in stages but guessed wrongly where players were stuck, which frustrated them (SRC-052). In our draft the player chooses the object, which avoids that error.
- One large study argues for care. In a fractions game for children, all four hint designs led to slightly *worse* results than no hints, and direct hints did better than vague ones (50,000 players, 2012 data, [SRC-055](http://eleanorourke.com/papers/hints_las.pdf)). It tests learning in a logic puzzle, not enjoyment of a search, so it is a caution only.

### Crowded scenes are harder, and more so for older players

- In photographs of real places, more visual clutter meant slower searches and more misses. The effect was real but modest (16 students, 2009, [SRC-056](http://jov.arvojournals.org/Article.aspx?doi=10.1167/9.1.32)).
- In a virtual-reality search, moving from the simplest to the busiest scene added 8 seconds for young adults and 17 for older adults, whose average age was 72 (15 young and 13 older adults analyzed, US, 2025, [SRC-057](https://royalsocietypublishing.org/rsos/article/12/11/251421/234217/Ageing-modulates-the-effects-of-scene-complexity)). RB-01 shows that older women are the best-known audience for this genre.
- Small screens make this worse. A review of *Ravenhearst* on a handheld console describes objects lost to low resolution and matching colors, even when zoomed in (Aug 2013, [SRC-058](https://www.nintendolife.com/reviews/3ds/mystery_case_files_ravenhearst)).
- A *June's Journey* designer aims for varied sizes, colors and shapes spread evenly across the picture (Oct 2018, [SRC-059](https://blog.wooga.com/hidden-in-plain-sight-making-hidden-object-scenes-fun-to-play-8d3483f43f6c)). Azur's players disliked later scenes that became too dark (SRC-046). This matters for any night scene in BAKAS.

**Difficulty must be tested with people.** The makers of *Hidden Folks* and *Lost and Found Co.* both say that scene makers cannot judge their own difficulty, or can only learn it by watching players. One watched 200 to 300 hours of play (Mar 2026, [SRC-060](https://www.theverge.com/entertainment/889978/hidden-object-games-indie)).

### Must players find everything?

*Hidden Folks* deliberately lets players move on after finding enough, such as 6 of 12, because one missing object can cause hours of frustration (SRC-050). It has clues but no automatic answer. Our draft requires every object and prevents dead ends with unlimited hints. Both approaches solve the problem. Ours is simpler to explain and guarantees that story objects are seen.

### Nobody knows how long a BAKAS case takes

The draft gives a level 6 to 9 minutes for 11 to 15 finds, or about 36 seconds each on average. The evidence is thin and points both ways, **from under 12 seconds to over a minute**:

| Evidence | Pace | A level of 10–14 listed objects |
|---|---|---|
| Azur: 5 objects took under a minute, in a timed game whose list shows pictures of the items. Players said it went too fast; the studio judged the levels too easy (SRC-046) | Under 12 seconds | 2–3 minutes |
| A browser game's maker, supposing an experienced player ([SRC-061](https://hiddenobjects.org/guides/every-hidden-object-scene-by-the-numbers)) | About 20 seconds | 3–5 minutes |
| Our draft | About 36 seconds | 6–9 minutes |
| **One game maker's guess, not a measurement:** the same maker says newcomers take two or three times as long (SRC-061) | 40–60 seconds | 7–14 minutes |
| *Hidden Folks*: median of 7 hours 9 minutes for players who finish everything ([SRC-099](https://howlongtobeat.com/game/43852)), over more than 300 targets ([SRC-100](https://store.steampowered.com/app/435400/Hidden_Folks/)) | Roughly 86 seconds | Not comparable |

*Hidden Folks* is a caution, not a match. The 86 seconds is rough, because the median may include people who played the early version, with about 120 targets. Its scenes are large and full of things to open and move, and players who skip some targets finish in a median of 3 hours 30 minutes. A reviewer of the early version estimated 4 to 7 hours to find all of its roughly 120 targets (Feb 2017, [SRC-101](https://www.geekyhobbies.com/hidden-folks-indie-game-review)).

We multiplied these paces by the draft's 76 finds and added its 7 to 10.5 minutes of cutscenes. Time for arrivals and looking around would come on top.

| Player | Pace | Whole case |
|---|---|---|
| Experienced | 12–20 seconds | **About 22–36 minutes** |
| Newcomer | 40–60 seconds (one game maker's guess) | **About 58–87 minutes** |
| Draft | | 45–65 minutes |

**These case totals use an older count of 76 finds. Use the 28 to 80 minutes in the [level progression](../design/gameplay/level-progression.md#case-length) instead. It assumes 10 listed objects in every level on desktop, and is also untested.**

The draft sits mostly between the two groups, so it may promise too much to one and too little to the other. Only timing both in a finished level can settle this, on desktop first and later on a phone for the mobile version.

### How long should a case be?

- **We found no session length for desktop players of this genre.** Filipino players of online games report long sittings: 44% usually play for 1 to 2 hours and 26% for under an hour (Rakuten Insight, Apr 2025, [SRC-006](https://insight.rakuten.com/wordpress/wp-content/uploads/RI-Online-gaming.pdf), p. 18). That survey covers all devices and types of game, and people estimated their own time.
- **For the mobile version, plan for short sessions.** The median puzzle session on phones was about 5.6 minutes in 2024 (GameAnalytics, [SRC-062](https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks)). Levels of 6 to 9 minutes would run past it, so saving in the middle of a level, already in the draft, is essential there. Keep it on desktop and web too.
- **One case is short for a paid game.** *Enigmatis: The Ghosts of Maple Creek* takes a median of 4 hours 20 minutes ([SRC-063](https://howlongtobeat.com/game/18240)). *The Case of the Golden Idol* takes 6 hours for 12 deaths, or about 30 minutes each ([SRC-064](https://howlongtobeat.com/game/108252)). Both are player reports.
- **Short works only if the story lands.** Sources disagree on the length of *Wind Peaks*: one review counts 10 scenes in under an hour, another 15 levels in about 90 minutes (Mar 2021, [SRC-103](https://www.thumbculture.co.uk/wind-peaks-review)), and nine players report a median of 1 hour 26 minutes ([SRC-102](https://howlongtobeat.com/game/83483)). The first review said it "ends right before it really gets going" and felt like a first episode (Aug 2020, [SRC-065](https://goldplatedgames.com/2020/08/20/review-wind-peaks)). The most common complaint about the first *Drawn* was its abrupt ending, which was designed eight days before launch (SRC-052).

### How often should the story interrupt the search?

**We found no study of how often, or for how long, story scenes should interrupt a search.** The nearest example is *June's Journey*. By late 2022 it had 275 weekly chapters, with more than 1,375 scenes and 6,050 dialogues (SRC-002). That averages about 5 scenes and 22 dialogues for each chapter, by our calculation. It suggests that a story can keep going in short pieces between searches. It does not show how long each piece should last, or whether players read them.

In our draft a cutscene of 60 to 90 seconds follows every level. By our calculation, story would fill 8% to 17% of a newcomer's case and 22% to 41% of an experienced player's, because fast players reach the next cutscene sooner. The newcomer share rests on the same game maker's guess.

## What this means for BAKAS

**PROPOSED rules (Q-012):** Keep the list, no timer, no wrong-tap penalty and the 30-second hints with a No wait option. Add three checks:

1. Test every object name in both languages for one clear match.
2. Try a friendlier word than "hint", in Filipino and English.
3. Set a limit on darkness and clutter for each scene, and test it on the smallest desktop screen we choose to support. For the mobile version, test it again on a 720-pixel-wide phone.

**Strongest alternative:** let players leave a level after finding most of the list and the trace. Choose it if tests show that the last one or two objects are where people quit.

**PROPOSED case length (Q-013):** Keep 6 levels. Do not promise a length, or plan a budget around 45 to 65 minutes. A paper test may show that our estimates are wrong, but cannot show that they are right. Planning the length of a whole case needs both kinds of player timed in a finished level on desktop, and again on a phone before the mobile version. Both tests need Joff's agreement, and a new test picture may also need his answer to Q-003. Give each case its own complete ending. If tests come in short, add story and changed scenes rather than more objects, because longer lists make scenes more crowded, and phones suffer most. If newcomers need well over an hour, shorten the lists first.

**Strongest alternative:** a longer case of 8 to 10 levels. It gives a paid game more value, but costs more environments and cutscenes before we know that one case works.

## What we could not answer

1. How long do real players take per object in a detailed painted scene? A paper test with a stopwatch gives a first answer. Timing newcomers means asking people outside the team, so this test needs Joff's agreement. A new test picture may also need his answer to Q-003. Timed play in software also needs his permission (Q-004).
2. Is a trace after the list more satisfying than evidence on the list? We found no game or study that compares them.
3. How often do players quit on the last object?
4. How do Filipino object names work for players who know only one of the two languages?
5. How often should a cutscene interrupt the search, and how long can it run before players skip it? The paper test could note when attention drops.

**A Filipino game to watch:** *Lost & Found*, a mystery about returning lost objects in a Laguna town in 2007, may be released in 2027 (Apr 2026, [SRC-066](https://technology.inquirer.net/145841/lost-and-found-game)). BAKAS needs its own premise and look.

**Limits:** most design evidence is developers describing their own work, or single reviews. Company figures come from free games that earn from ads. We studied principles only and copied no scenes, clues or interface layouts.
