# Embarrassing Tab

A page whose **tab title and favicon** look like something you'd want to hide.
The page itself is completely harmless: a melon-picking guide, a drum lesson, a schnitzel recipe.

Three tiers, picked with `?tier=`:

| Tier | URL | Vibe |
|---|---|---|
| Kid-friendly | `?tier=kid` | Embarrassing at the dinner table |
| Safe for work | `?tier=sfw` (default) | Embarrassing if your boss walks past |
| Porn (not really) | `?tier=nsfw` | Innuendo on top, tea recipe underneath |

A random title is chosen on every load. Titles live in `titles.js`, so you can add more there.
Static files only, no build step.
