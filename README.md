# Poker Research Platform

A browser-based card-dealing simulator built with HTML and JavaScript. It shuffles a standard 52-card deck, deals 13 cards to each of four players, and calculates hand power using customizable card values and combination bonuses.

The project lets you explore how different scoring rules affect hand-power distributions across repeated deals. Scoring follows the custom rules below rather than standard poker hand rankings.

## Features

- **Single deal:** Display all four hands as card images, along with each hand’s total power.
- **Multiple deals:** Run repeated simulations and view the mean, minimum, maximum, and standard deviation of hand power across all generated hands.
- **Custom card values:** Change the power assigned to each rank.
- **Custom combinations:** Add and remove rank groups such as `AA`, `AAA`, or `AKQ`, with a bonus for each group.
- **Input validation:** Check deal counts, card values, group notation, and bonus values.

## Technology

- HTML
- Vanilla JavaScript
- PNG playing-card images

No package installation or build step is required.

## Getting Started

1. Clone or download the repository.
2. Keep `index.html` and `deck.js` in the same directory.
3. Ensure the `blackjack_images/` directory contains the playing-card PNG files.
4. Open `index.html` in a web browser.

Card images must follow the naming convention `<rank><suit>.png`:

- Ranks: `1` through `13`, where `1` is Ace, `11` is Jack, `12` is Queen, and `13` is King.
- Suits: `s` (spades), `h` (hearts), `d` (diamonds), and `c` (clubs).
- Examples: `1s.png`, `10h.png`, and `13c.png`.

The image directory is required to display cards and must be included when publishing the project.

## Usage

### Single Deal

Click **Single Deal** to shuffle a fresh deck and deal 13 cards to each player. Each hand is displayed with its total power.

### Multiple Deals

Enter a positive whole number under **Number of deals**, then click **Run Multi Deal**. Each deal generates four hands, so 100 deals produce statistics for 400 hands.

Statistics are pooled across all players. Standard deviation uses the population formula, dividing the sum of squared deviations by the total number of hands.

### Customize Card Power

Enter a numeric value for every rank and click **Save Power Values**. Run another deal or simulation to see the updated scoring.

Default values:

| Rank | Power |
| --- | ---: |
| Ace | 20 |
| 2 | 1 |
| 3 | 2 |
| 4 | 3 |
| 5 | 4 |
| 6 | 5 |
| 7 | 6 |
| 8 | 7 |
| 9 | 8 |
| 10 | 10 |
| Jack | 12 |
| Queen | 14 |
| King | 16 |

### Customize Card Group Bonuses

Enter a group and a non-negative bonus, then click **Add Group**. Use **Remove** beside an existing group to delete it.

| Input | Meaning |
| --- | --- |
| `AA` | Two Aces |
| `AAA` | Three Aces |
| `AKQ` | An Ace, King, and Queen |
| `TT` | Two tens |

Use `A`, `K`, `Q`, `J`, `T`, or digits `2`–`9`. Input is converted to uppercase. Groups require at least two cards and cannot contain more than four cards of one rank. Rank order does not matter, so `AKQ` and `QKA` represent the same group.

## How Scoring Works

**Hand power = sum of individual card powers + combination bonuses.**

Combination matching uses ranks regardless of suit. When several groups can be formed, the algorithm selects the group containing the most cards. For groups of equal length, it selects the one with the larger bonus. Cards used for a bonus cannot be reused for another bonus, but their individual power still counts. The process repeats until no further groups can be formed.

This greedy selection rule does not guarantee the highest possible total bonus.

## Implementation

| Function | Purpose |
| --- | --- |
| `createDeck()` | Generate the 52 card filenames. |
| `shuffleDeck()` | Shuffle cards using Fisher–Yates and `Math.random()`. |
| `dealCards()` | Distribute cards among four players in rotation. |
| `calculateHandPower()` | Add card values and combination bonuses. |
| `calculateCombinationBonus()` | Match custom groups without reusing cards for bonuses. |
| `calculateStatistics()` | Calculate summary statistics for simulated hands. |

## Current Limitations

- Custom values and groups are stored in memory and reset when the page reloads.
- Changing scoring settings does not automatically recalculate displayed results; run a new deal or simulation.
- Large simulations run synchronously in the browser and may temporarily make the page unresponsive.
- The platform evaluates custom hand power; it does not implement betting, turns, or a complete poker game.
