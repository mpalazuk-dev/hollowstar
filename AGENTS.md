# Hollowstar — instructions for coding agents

Hollowstar is a browser deck-builder game. The design is in `SPEC.md`. The full list of art, with a prompt for each image, is in `ART_PROMPTS.md`.

## Your job here: generate game art

- Only create or change files inside `assets/`. Do not touch code or the `.md` files unless asked.
- Look up each image's prompt in `ART_PROMPTS.md` by its file name. Save the image to that exact path, for example `assets/enemies/crypt-goblin.png`.
- Every prompt starts with the style below.
- Once `assets/heroes/kaelen.png` exists, use it as the **style reference** for every other image.
- After each batch, list the files you saved, and stop for review.

## Style (prefix for every prompt)

Painterly dark fantasy illustration with cosmic sci-fi elements. Rich chiaroscuro, gold-leaf highlights, violet nebula glow, visible brushwork, deep shadows, muted stone and moss tones. Cinematic lighting from the upper left. Highly detailed hand-painted game art. The world is a fallen star-god's corpse turned into a dungeon, and fantasy creatures carry salvaged sci-fi tech. Palette: void black-violet #0E0D14, sun gold #E8B04B, cold violet #8F7CF0, ember red, accents of cyan crystal glow.

## Rules

- No text, letters, logos, watermarks, borders, frames or UI in any image.
- **Characters** (`heroes/`, `enemies/`): one character, full body head to feet, not cropped, portrait 1024×1536, transparent PNG background. The hero faces RIGHT and enemies face LEFT.
- **Card art** (`cards/`): landscape 1536×1024, a full scene showing a dramatic close moment.
- **Backdrops** (`backdrops/`): landscape 1536×1024, a full scene. The fight backdrop keeps its lower third as an empty floor.
- **Icons** (`relics/`, `elixirs/`): square 1024×1024, a single centered item, transparent PNG background.
- File names are lowercase with dashes, saved as `.png`.
