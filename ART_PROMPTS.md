# Hollowstar — AI Art Prompt Pack (for ChatGPT)

This pack covers every image needed for **Act I** (Milestone 1 and 2). Work through it top to bottom. **Tier 1** is all that's needed for the first playable fight.

---

## How to work in ChatGPT

1. **Open a new ChatGPT chat** and paste the **Kickoff message** below as your first message. It teaches ChatGPT the style for the rest of the chat.
2. **Generate Sir Kaelen first.** Re-roll or ask for tweaks until you love him. **He is the style reference** for everything after.
3. **For every later image:** attach the approved Kaelen image and say *"Match the art style of this reference image exactly."* Then paste the prompt.
4. When a chat gets long (about 20+ images), start a new chat. Paste the kickoff message again and re-attach the Kaelen reference.
5. **Download the PNG** and save it using the **exact file name and folder** listed for that image (see "Where to save files").
6. Don't worry about perfect sizes. I'll crop, resize, and convert everything to WebP when I bring it into the game.

### Image settings
| Asset type | Ask ChatGPT for | Background |
|---|---|---|
| Hero and enemy sprites | **Portrait (1024×1536)** | **Transparent** |
| Card art | **Landscape (1536×1024)** | Full scene |
| Backdrops | **Landscape (1536×1024)** | Full scene |
| Relic and elixir icons | **Square (1024×1024)** | **Transparent** |

> **If the background isn't truly transparent** (you'll see a checkerboard pattern or a solid color), that's fine. Run it through a free background remover such as remove.bg, or just send me the file and I'll handle it.

---

## Kickoff message (paste this first in every new chat)

```
I'm making a fantasy video game called Hollowstar and need a consistent set of game art. Please keep this exact art style for every image in this chat:

STYLE: Painterly dark fantasy illustration with cosmic sci-fi elements. Rich chiaroscuro, gold-leaf highlights, violet nebula glow, visible brushwork, deep shadows, muted stone and moss tones. Cinematic lighting from the upper left. Highly detailed hand-painted game art, like an illuminated manuscript lit by starlight.

WORLD: A fallen star-god crashed beneath a fantasy kingdom. Its corpse became a dungeon: ancient stone crypts on top, glowing crystal caverns in the middle, and an alien derelict starship-heart at the bottom. Fantasy creatures here carry salvaged sci-fi tech (glowing cores, cables, goggles, scrap metal).

PALETTE: deep void black-violet (#0E0D14), crypt stone grey-violet, parchment, warm sun gold (#E8B04B), cold violet (#8F7CF0), ember red, and small accents of cyan crystal glow.

RULES:
- Never include text, letters, logos, watermarks, borders, frames or UI.
- Characters: one character only, full body, head to feet fully visible, not cropped.
- Characters on a transparent background unless I say otherwise.

Reply "Ready" and wait for my first prompt.
```

---

## Where to save files

Put the images in this folder on your computer:

```
C:\Users\mapal\Documents\card-game\assets\
├── heroes\
├── enemies\
├── cards\
├── backdrops\
├── relics\
└── elixirs\
```

Use the file name shown for each image, all lowercase with dashes (for example `crypt-goblin.png`). The game looks images up by these names.

---

## TIER 1 — Needed for the first playable fight

### Hero

**`heroes/kaelen.png`** (portrait, transparent)
```
Sir Kaelen, the Sunforged Knight. Full body paladin in ornate dark steel plate armor with gold trim. A glowing golden star-reactor core is set into the center of his chestplate, with faint light seeping through the armor seams. Tattered deep crimson cape. Holds a longsword in his right hand and a kite shield etched with sun runes in his left. Weathered, determined face under an open-faced helmet. Side three-quarter view facing RIGHT, a ready combat stance with his weight forward. Transparent background.
```
> ⭐ **Approve this one before moving on.** Everything else matches him.

### Enemies (all face LEFT, transparent background, portrait)

**`enemies/crypt-goblin.png`**
```
Crypt Goblin. A small hunched green-grey goblin scavenger wearing mismatched rusty scrap armor and oversized brass goggles with faint cyan glowing lenses. Holds a jagged dagger, with a satchel of glowing cyan crystal shards on its hip. A sneaky menacing grin. Side three-quarter view facing LEFT. Full body. Transparent background.
```

**`enemies/bone-archer.png`**
```
Bone Archer. A tall undead skeleton archer in a rotting hooded cloak, with a few pieces of ancient bronze armor. Faint violet starlight glows inside its ribcage and eye sockets. Draws a longbow made of dark bone with a glowing violet arrow. Side three-quarter view facing LEFT. Full body. Transparent background.
```

**`enemies/moss-slime.png`**
```
Moss Slime. A large wobbling blob of translucent green slime covered in patches of moss and tiny glowing mushrooms, with old bones and a rusted helmet floating inside it. Two beady glowing eyes. Facing LEFT. Full body. Transparent background.
```
> The game shrinks this same image for the small slimes it splits into, so no second image is needed.

**`enemies/starcult-acolyte.png`**
```
Starcult Acolyte. A gaunt robed cultist in tattered dark violet robes embroidered with gold star symbols. Their face is hidden behind a smooth cracked porcelain mask with a single glowing star-shaped eye hole. Raises a staff topped with a floating shard of a fallen star that crackles with violet energy. Side three-quarter view facing LEFT. Full body. Transparent background.
```

**`enemies/iron-warden.png`** (Elite)
```
Iron Warden. A massive hulking ancient guardian construct built from carved dungeon stone and dark iron plates, with glowing gold runes and an exposed alien machine core in its chest leaking light. Enormous stone fists, one raised to slam. Moss and chains hang from its shoulders. Side three-quarter view facing LEFT. Full body, imposing and heavy. Transparent background.
```

### Backdrop

**`backdrops/act1-halls.png`** (landscape, full scene)
```
Wide cinematic background of a vast underground castle crypt hall. Mossy ancient stone pillars, iron braziers with warm firelight, cobwebs and broken statues of forgotten knights. High above, a cracked vaulted ceiling reveals a faint starfield, and a glowing fallen meteor is embedded in the far wall, casting violet light. The lower third of the image is a clear, open, flat stone floor with nothing on it (characters will stand there). No characters. Landscape.
```

### Starter cards (landscape, full scene, no text)

For **every card prompt**, paste this line at the end:
```
Horizontal card illustration, dramatic close moment, no text, no border, no frame.
```

**`cards/strike.png`**
```
A gold-trimmed longsword slashing through the dark in a bright arc of golden light, sparks flying, inside a shadowy crypt.
```

**`cards/guard.png`**
```
A kite shield etched with glowing sun runes raised to block, an enemy blade shattering against it in a burst of light.
```

**`cards/sunbrand.png`**
```
A glowing golden sword pressing a burning sun sigil into a shadowy goblin's armor, golden embers and sparks, dramatic action.
```

---

## TIER 2 — Rest of Act I

### Remaining enemies

**`enemies/lunar-wraith.png`** (Elite, portrait, transparent)
```
Lunar Wraith. A floating spectral woman made of pale violet mist and moonlight, long ghostly hair drifting upward. Her lower body fades into wisps. A cracked silver crescent-moon crown, hollow glowing white eyes, long clawed fingers reaching forward. Side three-quarter view facing LEFT. Full body. Transparent background.
```

**`enemies/lantern-king.png`** (Boss, portrait, transparent)
```
The Lantern King. A towering undead skeletal king in rotting royal robes of deep crimson and gold, sitting tall with a regal menacing posture. His crown is an iron cage holding a small captured blazing star that lights his skull from above. He grips a long scepter with a lantern hanging from its tip. Gold rings on bony fingers, a tattered ermine mantle. Side three-quarter view facing LEFT. Full body, huge and imposing. Transparent background.
```

### Other backdrops (landscape, full scene)

**`backdrops/campfire.png`**
```
A small cozy campfire in a quiet alcove of an ancient crypt, warm golden firelight on mossy stone walls, a bedroll and a knight's shield leaning against a pillar, faint stars visible through a crack in the ceiling. Peaceful resting place. No characters. Landscape.
```

**`backdrops/merchant.png`**
```
A cluttered underground merchant stall built into a crypt alcove. Hanging lanterns, shelves of potions, scrolls, weapons and glowing sci-fi salvage, crystals in jars, a striped canvas awning. A mysterious hooded merchant with glowing goggles behind the counter. Warm inviting light. Landscape.
```

**`backdrops/map.png`**
```
Top-down view of an old dungeon map drawn on dark weathered parchment, with faint ink sketches of crypt corridors and stars, gold-leaf constellation lines, burned edges, mostly empty space in the middle (game icons will go on top). No text, no letters. Landscape.
```

**`backdrops/title.png`**
```
Epic title screen painting: a lone armored knight with a glowing chest core stands at the edge of a massive broken stone stairway descending into a dark abyss. Far below, a colossal fallen star glows violet and gold among ruins and crystal formations. A night sky full of stars above. Leave empty space at the top center for a game logo. Landscape.
```

### Remaining card art (landscape, full scene)
Remember to paste the card ending line after each prompt.

| File | What it shows (paste as the prompt) |
|---|---|
| `cards/twin-edge.png` | A knight's sword striking twice in a blur, two crossing golden slash trails in the air. |
| `cards/shield-bash.png` | An armored knight slamming a rune shield into a goblin's face, the impact sending it flying. |
| `cards/vigil.png` | A knight kneeling in prayer with his sword planted before him, under a violet moonbeam in a dark crypt. |
| `cards/moonguard.png` | A shield glowing with cold violet moonlight, deflecting a volley of arrows in the dark. |
| `cards/searing-cut.png` | A blade glowing white-hot, leaving a trail of fire as it slices through a skeleton. |
| `cards/kindle.png` | Armored gauntlets cupping a small floating sphere of golden sunlight, warm glow on the steel. |
| `cards/bulwark-stance.png` | A knight bracing behind a huge shield, feet planted, as a wave of dark energy crashes against it. |
| `cards/lantern-light.png` | An old brass lantern held high, its golden light pushing back thick shadows and revealing a hidden path. |
| `cards/hammer-of-dawn.png` | A massive golden warhammer smashing down onto stone, shockwave cracks spreading, rays of sunlight bursting. |
| `cards/dawnbreaker.png` | A knight unleashing a towering column of golden light from his sword that splits the darkness in two. |
| `cards/starforged-plate.png` | A glowing chestplate being hammered on an anvil, star-fire sparks, a reactor core pulsing in its center. |
| `cards/eclipse-oath.png` | A sun and a violet moon overlapping into an eclipse above a kneeling knight raising his sword. |
| `cards/halo-shield.png` | A ring of golden light forming a halo-shaped shield around an armored knight. |
| `cards/oathkeepers-vow.png` | A knight's hand on a glowing sword hilt, swearing an oath, golden runes rising around it. |
| `cards/rampart-charge.png` | A knight charging forward behind his shield like a battering ram, dust and sparks flying. |
| `cards/solar-flare.png` | A blinding explosion of solar fire radiating outward, silhouettes of monsters thrown back. |
| `cards/night-watch.png` | A lone knight standing guard on a crumbling crypt wall under a starry violet night sky. |
| `cards/reactor-surge.png` | A glowing star-reactor core in a chestplate overloading, golden lightning arcing out of the armor. |
| `cards/comet-charge.png` | An armored knight rocketing forward wreathed in fire, trailing a blazing comet tail. |
| `cards/sunforged-ascension.png` | A knight rising into the air, wings of pure golden light unfurling behind him, armor blazing. |
| `cards/judgment-of-the-fallen-star.png` | A giant blazing star falling from the sky onto a dungeon, the knight's sword pointing up to call it down. |
| `cards/total-eclipse.png` | A perfect total eclipse, a black sun ringed in gold and violet fire, over a dark battlefield. |

### Relic icons (square, transparent background)
Paste this line at the end of each relic or elixir prompt:
```
Single game item icon, centered, slight 3/4 angle, painterly, glowing accents, transparent background, no text.
```

| File | Prompt |
|---|---|
| `relics/cracked-sundial.png` | A small cracked bronze sundial with a glowing golden gnomon. |
| `relics/void-touched-lantern.png` | An iron lantern holding swirling violet void-fire. |
| `relics/goblin-jetpack.png` | A small rickety brass jetpack with patched leather straps and sputtering blue flames. |
| `relics/astral-compass.png` | An ornate gold compass whose needle points to a tiny glowing star. |
| `relics/knights-signet.png` | A heavy gold signet ring engraved with a sun. |
| `relics/star-shard.png` | A jagged fragment of a fallen star, glowing gold and violet. |
| `relics/moss-heart.png` | A beating heart made of moss and roots with tiny glowing mushrooms. |
| `relics/rusted-gear-crown.png` | A small crown made of rusted gears and wires, with a cyan glowing gem. |
| `relics/bone-dice.png` | A pair of carved bone dice with glowing violet pips. |
| `relics/ember-flask.png` | A sealed glass vial holding an everlasting ember. |
| `relics/wardens-rune.png` | A heavy stone tablet carved with one glowing gold protective rune. |
| `relics/lantern-kings-crown.png` | An iron cage crown with a tiny captured star blazing inside. |

### Elixir icons (square, transparent background)

| File | Prompt |
|---|---|
| `elixirs/flask-of-dawn.png` | A round glass flask filled with swirling golden sunlight. |
| `elixirs/flask-of-dusk.png` | A round glass flask filled with swirling violet starry night. |
| `elixirs/stim-vial.png` | A sci-fi injector vial with glowing cyan liquid and a brass cap. |
| `elixirs/liquid-ward.png` | A tall bottle of shimmering liquid silver-blue armor. |
| `elixirs/healing-draught.png` | A corked bottle of glowing crimson-red potion. |

---

## Checklist

**Tier 1 (first fight): 10 images**
- [ ] heroes/kaelen.png
- [ ] enemies/crypt-goblin.png
- [ ] enemies/bone-archer.png
- [ ] enemies/moss-slime.png
- [ ] enemies/starcult-acolyte.png
- [ ] enemies/iron-warden.png
- [ ] backdrops/act1-halls.png
- [ ] cards/strike.png
- [ ] cards/guard.png
- [ ] cards/sunbrand.png

**Tier 2 (rest of Act I): 45 images**
- [ ] 2 enemies (lunar-wraith, lantern-king)
- [ ] 4 backdrops (campfire, merchant, map, title)
- [ ] 22 card illustrations
- [ ] 12 relic icons
- [ ] 5 elixir icons

**Tips**
- If a result looks off-style, say: *"Closer to the reference image's style: more painterly, darker shadows, gold highlights."*
- If a character gets cropped, say: *"Zoom out so the full body, head to feet, fits with space around it."*
- If ChatGPT adds text or a frame, say: *"Same image with no text and no border."*
- You don't need everything before we start. I'll build with placeholder art and the game will use your images as soon as they appear in the folders.
