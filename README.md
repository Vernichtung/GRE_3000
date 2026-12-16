# 词序 · GRE 词汇工坊

A Chinese-language GRE vocabulary app with 600 illustrated mnemonics, 1,800 bilingual examples, 120 sequential levels, and a word-building alchemy lab.

## Start the app

Open the standalone **词序_GRE词汇工坊.html** directly. The drawings, vocabulary, icons and interface are embedded in that file. To run the editable source, open `dist/index.html` (or `index.html` in the flat Desktop source folder). You can also start a local server from the source folder:

```powershell
node scripts/serve.cjs
```

Open the localhost address printed by the server. On the Desktop edition the app files sit alongside this README, so its entry point is `index.html`. Both editions use the same application files. Progress belongs to the current browser and site address.

## Learn

| Screen | What you can do |
| --- | --- |
| 今日学习 | Complete five questions and advance through their feedback to unlock the next level immediately. All 600 words appear in the numbered course. Revisit a completed level or practice its missed words separately. Unlocked levels, choices, hints, and feedback survive a reload. |
| 动画词表 | Browse twelve groups of 50, replay an animated mnemonic and use 测测词义 to check your recall with optional sentence cues. A link such as `#study/485` opens that entry directly. |
| 首页 | Resume the current course level or vocabulary word, see due reviews, or open any of the six learning modes. |
| 自由练习 | Practice multiple choice or spelling, choose due words, reveal clues and retry missed questions. |
| 互动工坊 | Match words to meanings, or assemble words from glossed parts. Assembly uses formulas whose parts reproduce the headword exactly. First attempts update the review schedule. |
| 词源炼金 | Open a furnace, read the meaning, then drag or select ingredients in any order. All 371 eligible mnemonic recipes from the reference lab are included across twelve furnaces. A wrong mix returns incompatible ingredients with an explanation. A successful mix unlocks a memory card and animation. |
| 例句检索 | Search across 1,800 bilingual examples and filter by register. Use 语境自测 to infer the meaning in a selected sentence, compare the answer, or jump to its animation. |

Correct answers schedule reviews at intervals of 1, 3, 7, 14 and 30 days. An incorrect answer makes the word due today. The app tracks dated streaks, XP, and separately marked mastery.

## Save a copy of your progress

In **学习记录**, choose **导出备份** to download a JSON file. On another device or the hosted app, choose **导入备份**, check the displayed counts and confirm replacement. To bring existing progress from the updated Desktop project, export from its original browser and file path first.

## Offline use

On HTTPS or localhost, open the app online once to cache the interface and vocabulary. Animation units are saved as you visit them. Use **学习记录 → 下载全部离线动画** while online to make all 600 animations available for an offline session. A supported browser may also offer to install the app through its menu. Dictionary links need connectivity. Pronunciation depends on the voices provided by the browser or operating system.

## Development and hosting

The package uses plain HTML, CSS, JavaScript and Canvas. All application assets are local. There are no package dependencies or build tools.

- `words.js` contains the vocabulary. `scenes.js` loads the twelve animation units in `scenes/`.
- `acting.js` directs the 600 记忆动画 stories. The three numbered files supply individual scripts with timed positions, gestures, captions and effects. The landscape and prop illustrations live in `acting-worlds.js` and `acting-objects.js`. Learners can pause at each beat or switch to the original diagram.
- `core.js` and `app.js` handle progress, drawing, navigation, free practice and search.
- `lesson.js`, `activity.js`, `alchemy.js`, and `recall.js` implement the course, interactive games, synthesis recipes and contextual recall.
- `studio-art.js`, the CSS files and `icons/` provide the visual design.
- `progress.js` handles backups. `pwa.js`, `sw.js`, `sw-assets.js` and `manifest.webmanifest` handle installed and offline use.

After editing app assets, regenerate the offline inventory and run the checks from the source folder with a recent Node.js version.

```powershell
node scripts/update-offline.cjs
node --test tests/*.test.cjs
node scripts/build-single.cjs "../词序_GRE词汇工坊.html"
```

For static hosting, upload the complete contents of `dist/`, including its subdirectories, with HTTPS enabled. Use the directory containing `index.html` as the site root. User progress is stored on each device.
