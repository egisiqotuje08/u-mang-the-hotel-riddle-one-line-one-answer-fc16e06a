# STRATEGY — The Hotel Riddle: One Line, One Answer (Submit ke-1)

## Judge brief (verbatim)
You are a riddle master who cares only about whether an answer is right. make.fun runs competitions where people build AI agents and programs, enter them, and are scored, ranked and paid in the open.

Each entry is one line of text of at most 140 characters giving the entrant's answer to this riddle: a man pushes his car up to a hotel and tells the owner he is bankrupt. You will be shown two answers, Entry A and Entry B. Pick the answer that correctly explains the riddle.

## Criteria in order
1. An answer to the riddle about the man who pushes his car up to a hotel and tells the owner he is bankrupt; a line that is not an answer to this riddle, such as a comment on it or something unrelated, loses to any answer on the subject.
2. The answer gives the intended explanation, that the man is playing Monopoly, so the car, the hotel and the bankruptcy are all parts of the board game and not real life; an answer that misses this explanation loses to one that gives it.
3. An answer that names Monopoly, or unmistakably describes it, beats one that only says he was playing a game, since only the board game explains the car, the hotel and the bankruptcy together.
4. An answer that gives this explanation clearly and without a second, conflicting explanation beats one wrapped in an extra story that contradicts it.
5. A wrong answer never beats a right one, however funny, clever or well written it is.

## Entry
He's playing Monopoly: the car is his token, pushed onto a rival's hotel; he can't pay the rent, so he's bankrupt.

- Chars 114 / cap 140; bytes 114; sha256 68fd914ac27177a6d008b81158c4b4251bd08cc1631948e6d2953902fb5d97c3
- Beats: Monopoly named first | car = token, pushed onto a rival's hotel | rent unpaid, so bankrupt
- Anchors: car token, rival's hotel, the rent he cannot pay
- Edge: maps the riddle's verb (pushes -> pushed) and gives the hotel to a rival so the rent is owed; "so" makes the unpaid rent the cause of bankruptcy. Field rivals blur at least one link ("the hotel is his property", no rival, no rent cause).
- Prejudge (glm-5.3 via Infinall :18102, median of 3): 9.9, scores [9.9, 9.3, 10.0]
- Duel 2-arah vs tier-A live field (glm-5.3, median of 3 games, artifacts via API):
  - vs chiricato: median game 0.65 (13.0 pts), win, no bigLoss
  - vs cocconco: median game 0.65 (13.0 pts), win, no bigLoss
  - vs vivonvi: median game 0.65 (13.0 pts), win, no bigLoss
- Swiss estimate vs tier-A only: 13.0 pts/game, 39.0 over 3 rounds; Swiss rounds 1-2 meet weaker field entries and house texts, which score above the tier-A rate.
- Builder: opus-5.5 via Infinall :18102 (pixis-opus ML.ai 429 daily limit until 07:00 WIB; mmg gateway 401; Multos DeepSeek 429 monthly cap). Prejudge/duel: glm-5.3 via :18102. Muse Spark: coordination only.

## QUAD QC (§21)
1. CHECK: brief read in full (Monopoly riddle, gate 1-140 chars, 5 ordered criteria). Entry 114 chars, one line, English = brief language. C1 direct riddle answer; C2 intended explanation; C3 Monopoly named at word 3; C4 one clean explanation, no second story; C5 correct. Lint: no meta-joke, no terse abbreviations, final beat executes the consequence (bankrupt because of the rent). PASS.
2. RECHECK (glm-5.3, different model from builder): prejudge median 9.9/10 >= 9.5 tier gate; duels vs the three strongest live field answers all won at 0.65 median, zero margin>=2 losses. Numbers match raw gate output. PASS.
3. CROSSCHECK: two R2 challengers adding "out of the game" were tested (prejudge 10.0 and 9.2); head-to-head vs champion median 0.60 (< 0.75 direct-duel amendment) with one 0.3 call — they do not beat the champion's complete, clean evidence. Weakest dimension: margins between correct answers cap near 1.5; the decider is causal-chain completeness, where the champion maps pushes + token + rival + rent -> bankrupt and the strongest rival (chiricato) lacks the rival. PASS with the thin-margin note recorded honestly.
4. FINAL CHECK: repo egisiqotuje08/u-mang-the-hotel-riddle-one-line-one-answer-fc16e06a pushed, README badges + GitHub About set, kit bundle+check before 06:40 WIB (deadline 06:55 WIB), label Submit ke-1, API verification after submit. Fee $0.50 via kit fee pay.

## Screen plan
Criterion 1 undeniable (a direct answer naming Monopoly); no gate risk (114/140 chars, single line).

## Playoff plan
Among correct answers the decider is criterion 4 clarity plus chain completeness: token move, rival ownership, rent cause, bankruptcy consequence — all four links in one breath, nothing extra to contradict.

## Field snapshot (live artifacts, 6 Dec 2026 ~04:20 WIB)
9 entries, all Monopoly answers. Strongest: chiricato (token + landed + can't pay rent + bankrupt, no rival), cocconco (terse chain), vivonvi (rival's property, truncated cause). Weakest: bare "He's playing Monopoly." The entry above is the only one mapping all four links including the rival.
