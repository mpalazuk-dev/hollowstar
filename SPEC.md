# Hollowstar — Game Design Spec (Draft v0.1)

> Working title. A browser deck-builder roguelike: high fantasy meets deep space, played as a dungeon crawl.

---

## 1. Pitch

Long ago a dying star-god fell from the sky and buried itself beneath the kingdom of Elderveil. Its corpse became a dungeon: ancient stone halls at the top, crystal caverns in the middle, and at the bottom, the god's own derelict starship-heart, still humming.

You are a **Delver**, one of the few who go down. Each run you fight your way through the dungeon, grow a deck of cards, collect relics, and try to reach the Core.

**Design pillars**
1. **Learn in 2 minutes.** One energy pool, cards with plain text, enemies that show what they will do next.
2. **Depth from choices, not rules.** The depth comes from which cards you take, which path you pick, and how you sequence a turn. It does not come from piling on systems.
3. **Every card play feels good.** Each card triggers a short fight animation with impact, numbers, and screen feedback.
4. **Made for friends.** Open a link, play in the browser, share a seed and compare runs.

---

## 2. Core Loop

```
Pick Hero → Enter Dungeon → [Map → Node → Reward] x N → Boss → next Act → Win / Die
                                                                         ↓
                                                         Unlocks + run summary to share
```

- **Run length:** **15–20 min** for a full run. There are 3 short acts, each with 5 floors plus a boss. That is about 12 fights, and each one takes about a minute.
- **Permadeath:** dying ends the run. Meta-progression stays light (see §10).

---

## 3. Combat Rules (the whole rulebook)

| Rule | Detail |
|---|---|
| **Energy** | You get 3 ⚡ per turn. Unspent energy is lost. |
| **Draw** | Draw 5 cards per turn. Discard your hand at end of turn. Reshuffle the discard when the draw pile is empty. |
| **HP** | Your HP carries between fights. Healing is scarce. |
| **Ward** (block) | Absorbs damage. Clears at the start of your next turn. |
| **Intents** | Every enemy shows its next action above its head (⚔ 12, 🛡, ☠ debuff, ✨ buff). |
| **Win** | Reduce all enemies to 0 HP. |

### 3.1 The signature twist: **The Eclipse Cycle** ☀️🌑

The fallen god's heart pulses, and the dungeon swings between **Sol** and **Umbra** every turn.

- Turns alternate automatically between Sol and Umbra, beginning with Sol. The phase panel explains the active bonus; there is no hidden or uncertain upcoming phase.
- Many cards carry a **phase bonus**, shown as a highlighted line:
  > **Starlance** — 1⚡ — Deal 6 damage. **☀ Sol:** Deal 10 instead.
- Some cards **Hold** (stay in your hand at end of turn), so you can save a card for the right phase.
- Enemies follow the cycle too. A Lunar Wraith is untargetable in Sol, and a Sun Choir buffs allies in Sol.
- A few cards and relics **shift the phase** ("Eclipse: switch the phase now"). These are powerful and rare.

**Why it works:** it adds one bit of state to plan around, so you are always thinking "should I play this now or Hold it?" A new player can ignore it and still win early fights. A good player builds around it.

### 3.2 Keywords (small, fixed list)

| Keyword | Effect |
|---|---|
| **Ward X** | Gain X block. |
| **Might X** | +X damage on attacks (lasts the whole combat). |
| **Burn X** | Takes X damage at end of turn, then Burn drops by 1. |
| **Corrode X** | Ward gained is reduced by X; drops by 1 each turn. |
| **Exposed** | Takes 50% more damage (lasts N turns). |
| **Weak** | Deals 25% less damage (lasts N turns). |
| **Hold** | This card stays in your hand at end of turn. |
| **Fade** | Removed from the deck for the rest of this combat after you play it. |
| **Echo** | Plays a second time for free in the next phase. |

Nine keywords in total, and every card's text is built from them plus plain numbers.

### 3.3 Card types
- **Attack** (red frame): deals damage.
- **Skill** (blue frame): Ward, draw, utility.
- **Power** (gold frame): a persistent effect for the rest of the combat.
- **Curse / Wound** (grey frame): junk cards that enemies and events add to your deck.

---

## 4. Heroes

MVP ships with **one hero**. Two more come later. Each hero has a small personal mechanic on top of the shared rules.

### 4.1 Sir Kaelen, the Sunforged Knight (MVP)
*A paladin in plate armor with a reactor heart.*
- **HP 80.** Starting deck: 3× Strike, 3× Guard, 1× Sunbrand, 1× Oathkeeper’s Vow, 1× Starward Counter, and 1× Eclipse Feint.
- **Mechanic: Radiance.** Some cards build Radiance stacks. Others spend them for big effects. Radiance gained from cards is doubled in Sol. In Umbra, cards with a ☾ line use their Umbra effect; other cards work normally.
- **Archetypes:**
  - *Bulwark*: high Ward, then deal damage equal to your Ward.
  - *Solar Burst*: store Radiance during Umbra and spend it all in Sol.
  - *Crusader*: Might scaling and multi-hit attacks.

### 4.2 Vexa, the Void Astromancer (v2)
*A star-witch who stores spells in orbit around her.*
- **Mechanic: Orbit.** Some cards put **Stars** into 3 orbit slots. A Star triggers its effect at the start of each turn, and a 4th Star pushes out the oldest one.
- **Archetypes:** Burn engine, Orbit control, Eclipse-shifting.

### 4.3 Rook, the Scrap Delver (v2)
*A dwarf scavenger with a jetpack and a sack of salvaged gadgets.*
- **Mechanic: Gadgets.** Some cards create single-use Gadget cards (Grapple, Flashbang, Mini-turret) in your hand.
- **Archetypes:** cheap card spam, Corrode and poison, turret army.

---

## 5. Dungeon Structure

| Act | Theme | Floors | Boss |
|---|---|---|---|
| **I — The Sunken Halls** | Mossy castle crypts, torch light, goblins, skeletons, cultists | 5 + boss | **The Lantern King**: an undead monarch whose crown is a captured star |
| **II — The Crystal Deep** | Glowing caves, fungal forests, crystalline aliens | 5 + boss | **Mother of Shards**: a hive-queen made of living crystal |
| **III — The Hollow Core** | Derelict star-ship, metal corridors, cosmic horror | 5 + boss | **The Fallen Star**: the god itself, half angel and half machine, with multiple phases |

### 5.1 Map
- Branching node map (bottom to top), with 3–4 paths that cross over each other.
- **Node types:**

| Icon | Node | What happens |
|---|---|---|
| ⚔ | Fight | A normal combat. Reward: pick 1 of 3 cards, plus Shards (gold). |
| 💀 | Elite | A hard fight. Reward: a Relic and a better card pick. |
| ❓ | Mystery | A text event with choices (risk vs. reward). It can also be a fight or a shop. |
| 🔥 | Campfire | Rest (heal 30%) **or** Forge (upgrade a card). |
| 🛒 | Merchant | Buy cards, relics, and elixirs, or pay to remove a card. |
| 📦 | Vault | A free relic. |
| 👑 | Boss | End of the act. Reward: pick 1 of 3 rare relics, and heal fully. |

---

## 6. Progression Within a Run

- **Cards:** after each fight, pick 1 of 3 or skip. Rarity: Common, Uncommon, Rare.
- **Upgrades:** at the Forge. A card gets better numbers or loses its cost (shown as `Strike+`).
- **Relics:** passive items that change the rules, for example:
  - *Cracked Sundial*: the first card you play each Sol turn costs 0.
  - *Void-Touched Lantern*: start each combat with 1 Echo.
  - *Goblin Jetpack*: on each map, you may move sideways once.
  - *Astral Compass*: see the type of every ❓ node.
- **Elixirs:** single-use potions you can drink in combat. You carry up to 3. Examples: *Flask of Dawn* (switch to Sol), *Stim Vial* (+2⚡ this turn), *Liquid Ward* (gain 12 Ward).
- **Shards:** the currency, spent at the Merchant.

---

## 7. Sample Content (Sir Kaelen)

| Card | Cost | Type | Text |
|---|---|---|---|
| Strike | 1 | Attack | Deal 6 damage. |
| Guard | 1 | Skill | Ward 5. |
| Sunbrand | 2 | Attack | Deal 8 damage. Apply 2 Exposed. **☀ Sol:** Gain 2 Radiance. |
| Shield Bash | 1 | Attack | Deal damage equal to your Ward. |
| Dawnbreaker | 2 | Attack | Spend all Radiance. Deal 5 damage per Radiance spent. |
| Vigil | 1 | Skill | **Hold.** Ward 7. **🌑 Umbra:** Gain 1 Radiance. |
| Starforged Plate | 2 | Power | At the end of each turn, Ward 3. |
| Comet Charge | 3 | Attack | Deal 22 damage. **Echo.** |
| Eclipse Oath | 1 | Skill | **Fade.** Switch the phase. Draw 2. |
| Twin Edge | 1 | Attack | Deal 4 damage twice. **☀ Sol:** three times. |
| Oathkeeper’s Vow | 1 | Power | Gain 2 Might for this fight. **🌑 Umbra:** Gain 1 Radiance. |
| Starward Counter | 1 | Skill | Gain 4 Ward. The next foe to hit you takes 6 damage. |
| Eclipse Feint | 1 | Attack | Deal 4 damage. **☀ Sol:** Deal 7. **🌑 Umbra:** Gain 1 Radiance. |
| Crescent Arc | 2 | Attack | Deal 3 damage to all enemies. **☀ Sol:** Deal 5 to all. |
| Radiant Lance | 1 | Attack | Deal 5 damage, plus 2 per Radiance. |
| Eclipse Engine | 2 | Power | Whenever the cycle enters Umbra, gain 2 Radiance. |

**Act I enemies**

| Enemy | HP | Behavior |
|---|---|---|
| Crypt Goblin | 14 | Attacks for 6, sometimes steals Shards and runs away. |
| Bone Archer | 22 | Attacks for 10 in Sol and applies Weak in Umbra. |
| Moss Slime | 30 | Splits into 2 small slimes at 50% HP. |
| Starcult Acolyte | 28 | Buffs allies' Might, and shuffles a Wound into your deck. |
| **Elite:** Iron Warden | 75 | A construct that alternates Ward 20 with a 25-damage slam. |
| **Elite:** Lunar Wraith | 50 | Untargetable in Sol. Hits hard in Umbra. |
| **Boss:** The Lantern King | 180 | Phase 1 summons skeletons. Phase 2 (below 50%): "Star-Crown" fires a beam that charges for 2 turns. |

---

## 8. Fight Animations & Presentation

**Layout:** the battlefield fills roughly the top two-thirds of the screen (hero on the left, up to 3 enemies on the right, dungeon backdrop with parallax). Large, framed playing cards occupy the bottom hand. Energy, draw and discard piles, the combat message, and a prominent End Turn button share a control strip directly below the hand. The Eclipse dial stays in the battlefield.

**Per card play:**
1. The card lifts, glows, and flies toward its target (or to the center for Skills).
2. The hero plays an action pose: a lunge for melee, a cast for spells, a shield raise for Ward.
3. The effect plays: a slash arc, a projectile, beams, or a shield shimmer.
4. On hit: the enemy flashes white, gets knocked back, a damage number pops out, the screen shakes on big hits (15 damage or more), and sparks fly.
5. On death: the enemy dissolves into particles and its loot shards fly to the HUD.

**Enemy turn:** each enemy steps forward, plays its attack animation, and you see the hit on your hero (or Ward absorbing it with a "clang" effect).

**The Eclipse transition:** at the end of each turn, the background lighting sweeps from warm gold to cold violet and back, and a dial on screen rotates. This is the game's signature visual beat.

**Feel:** all animations are fast (each card resolves in 300–600 ms), with a speed toggle (1×/2×/instant). Clicking skips the current animation.

**Audio (v2):** hit sounds, a card whoosh, and an ambient track for each act. Muted by default.

---

## 9. Tech Plan

| Concern | Choice | Why |
|---|---|---|
| Language | JavaScript (ES modules); TypeScript optional | Matches your request; easy to host. |
| Build | **Vite** | Fast dev server, single command to build a static site. |
| Rendering | **DOM + CSS** for cards, hand, and UI. **PixiJS** (2D WebGL) for the battle stage and effects. | Cards are easiest to lay out in HTML. Pixi gives smooth particles, shake, and sprite animation. |
| Architecture | Pure **game-logic engine** (state + actions, no DOM) → emits **events** → renderer animates them | Logic is testable and deterministic. Animations can never desync the rules. |
| Content | Cards, enemies, relics, and events defined as **data files** (JS objects) | Easy to add and balance content without touching the engine. |
| RNG | **Seeded** random number generator | Enables shareable seeds and daily runs, and makes bugs reproducible. |
| Saves | `localStorage`, auto-save after each node | Close the tab and resume later. |
| Hosting | **GitHub Pages** or Netlify (free, static) | Friends just open a link. |
| Input | Mouse + keyboard (drag a card onto a target, or click the card then click the target; number keys 1–0 select cards, E ends the turn) | Desktop only for now. |
| Art | AI-generated PNG/WebP illustrations, with transparent backgrounds for sprites | Pixi animates the flat images (squash, lunge, flash, particles), so no frame-by-frame animation is needed. |

---

## 10. Social & Meta

- **Seeded runs:** each run has a short seed code (e.g. `MOON-4821`). A friend can enter the same seed and get the same map, rewards, and events.
- **Daily Delve:** everyone gets the same seed each day. Your score is shown on the end screen so you can screenshot it and compare.
- **Run summary card:** at the end of a run, a shareable image or text of your deck, relics, floor reached, and score.
- **Unlocks (light):** win with Kaelen to unlock Vexa; reaching Act 3 adds new cards to the reward pool. No grinding.
- **Ascension (v2):** after winning, unlock harder difficulty tiers, each adding one modifier.
- **Online leaderboard:** out of scope for now, since it needs a backend. It could be added later with a tiny serverless function.

---

## 11. Scope & Milestones

### Milestone 1 — Playable combat (vertical slice)
- Engine: energy, draw/discard, Ward, intents, Eclipse cycle, all 9 keywords
- Sir Kaelen with about 25 cards
- 4 normal enemies, 1 elite
- Battle-stage animations for attack, cast, hit, death, and the Eclipse transition
- A single fight you can win or lose

### Milestone 2 — Act I run
- Map generation and all node types
- Card rewards, Forge, Merchant, about 12 relics, 5 elixirs, 6 events
- The Lantern King boss
- Save/resume, seeded runs
- Deploy to GitHub Pages so friends can play

### Milestone 3 — Full game
- Acts II and III and their bosses
- Heroes 2 and 3
- Daily Delve, run summary sharing, unlocks
- Sound

### Later
- Ascension levels, more cards and events, an online leaderboard

---

## 12. Decisions (locked 2026-12-04)

1. **Art style:** AI-generated illustrations, used for character portraits, enemies, card art, and backdrops. The look is still to be approved from the visual preview.
2. **Run length:** 15–20 minutes (3 short acts).
3. **Eclipse Cycle:** kept as the signature twist.
4. **Device:** desktop browser only for now. Mouse and keyboard, with a 16:9 layout.
5. **Name:** Hollowstar.
