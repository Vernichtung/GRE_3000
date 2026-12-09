# GRE Vocabulary Memory Workshop

A browser-based GRE vocabulary teaching tool with a Chinese interface. This source tree is a faithful extraction of `vocab3000_duo.html`. Despite the 3000 name, the supplied edition covers entries 1–600: 600 words, three bilingual contexts per word, and 600 canvas scenes.

## Run locally

Open `index.html` in a modern browser. No package installation, build step, server, or API key is required. Keep the files together and retain the script order in `index.html`.

The interface and vocabulary work without downloading application assets. Google Fonts are requested when available, with system font fallbacks. Dictionary links open Merriam-Webster, and pronunciation uses the browser's speech synthesis when available. Audio, voice availability, and local file storage behavior vary by browser.

## Source map

- `index.html` — page structure, controls, and script loading order.
- `styles.css` — themes, layout, responsive styling, and visual effects.
- `words.js` — the 600 vocabulary records, definitions, memory cues, and examples.
- `core.js` — initial state, local storage, sound, animation utilities, and shared drawing functions.
- `scenes.js` — the 600 word-specific Canvas animations.
- `app.js` — rendering, study navigation, context explorer, quizzes, event handlers, and initialization.

The scripts are classic scripts, not JavaScript modules: their shared top-level bindings and execution order reproduce the original page. Vocabulary and scenes are deliberately kept as JavaScript so the app can still be opened directly from disk.

## How it works

The study view filters words by unit, mastery, and search and plays a canvas mnemonic. The context explorer shows examples; the quiz supports selection and spelling exercises. The app uses browser speech synthesis, generated sound effects, a mascot, XP, and light/dark themes. Mastery, XP and theme are stored in `localStorage` under `vocab3000_mastered_600_v1`, `vocab3000_duo_stats_v1`, and `vocab3000_theme_v1`. Progress is local to the browser and origin; moving between file paths, a local server, or a deployed site may make previous progress unavailable. The extraction retains the original keys but does not migrate data.

## Existing behavior and limitations

This extraction preserves the original logic, including these limitations:

- The displayed streak starts at 1; the supplied code does not calculate a daily streak.
- Marking a word mastered again after unmarking it awards XP again.
- When no unmastered words remain, the unmastered quiz falls back to all words.
- The sound setting does not mute the `pop` sound effect.
- Definitions, examples, mnemonic claims, and pronunciations are supplied content and have not been independently verified.

## Git

From this directory, create a repository and make the first commit:

```sh
git init
git add .
git commit -m "Add GRE vocabulary teaching tool source"
```

Then add your own remote and push according to your hosting provider's instructions. No remote or repository has been configured by this extraction. Before publishing, confirm you have the rights to the word list, examples, branding, and other supplied content. No license is asserted here because the original file did not identify one.
