# Shohan · Portfolio

Portfolio for **Md Jahan Ali Shohan**, Software Engineer, written as if he were an electronic component.
Built with **React + Vite**, plain CSS and `react-icons`. No UI framework.

## ✨ Features

- **Datasheet design**: warm paper and ink, one signal-orange accent, in light and dark mode (follows the OS until toggled).
- **Hero terminal**: a working mini shell that "boots" `Shohan.java` like a Spring Boot app on load (ASCII banner and live-timestamped logs). `cat Shohan.java` / `application.yml` / `README.md` print syntax-highlighted source (`src/data/terminalFiles.js`). Also `neofetch`, `skills`, `git log`, `contact`, `open <section>`, `theme`, `lang de`, plus hidden extras. Output streams line by line, Ctrl+C interrupts, commands in the output are clickable, ↑/↓ history and Tab completion work, and there are tap-to-run shortcuts for phones. The older chip-datasheet hero is still in `Datasheet.jsx`.
- **Datasheet vocabulary throughout**: Specifications (skills), Revision history (jobs), Qualification (education), Application notes (GitHub repos), Reference designs (thesis work), Evaluation kits (the tutorials in `public/`), Ordering information (contact).
- **Live GitHub sync**: public repos from the GitHub API, plus a build-time snapshot of private ones.
- **English and German**: `/` and `/de`, with every joke translated.
- **Easter egg**: open DevTools.

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

## 📸 Adding your avatar

Drop a square photo (recommended **400×400 or larger**) into the `public/` folder and name it `avatar.jpg`. Point `avatar` in `src/data/personal.js` at it.

## ✏️ Editing your content

All copy lives in plain JS files under `src/data/` so you don't have to touch components:

| File | What it controls |
| --- | --- |
| `personal.js` | Name, title, contact, **About-me intro**, GitHub username, languages |
| `experience.js` | Work timeline cards |
| `education.js` | Education cards |
| `thesisProjects.js` | Thesis / research project writeups |
| `activities.js` | Extra-curricular activities |
| `skills.js` | Specifications table (1–5 rating; the joke labels live in `src/i18n/ui.js`) |
| `src/i18n/ui.js` | All UI copy and humour, English and German |

The **homepage about-me** placeholder is in `src/data/personal.js` under the `about` field — search for the `TODO` comment and write your version when you're ready.

## 🔁 GitHub repo sync — how it works

`src/hooks/useGithubRepos.js` calls `https://api.github.com/users/mjashohan/repos` on first load, caches the result for **30 minutes** in `sessionStorage`, and exposes a `sync()` function the *Sync* button uses to force a refresh.

- Repos are sorted by `pushed_at` descending — most recent at the front.
- Forks and the `mjashohan.github.io` repo are excluded by default.
- Anonymous calls to the GitHub API are limited to **60 per hour per IP**. The cache avoids burning through that.

If you ever want to exclude more repos, edit the `EXCLUDED` set at the top of `useGithubRepos.js`.

## 🌐 Deploying to GitHub Pages

Two options.

### Option A — User site at `mjashohan.github.io`

1. Create a public repo named exactly **`mjashohan.github.io`**.
2. Push this project's contents to the `main` branch.
3. Run:
   ```bash
   npm run deploy
   ```
   This builds the site and pushes the `dist/` folder to a `gh-pages` branch.
4. In the GitHub repo settings → **Pages**, set the source to the `gh-pages` branch.

### Option B — Project page at `mjashohan.github.io/portfolio`

1. Edit `vite.config.js` and change `base: '/'` to `base: '/portfolio/'` (use whatever your repo name is).
2. Edit `package.json` and change `"homepage"` to match.
3. Push to GitHub and run `npm run deploy`.

## 🎨 Design notes

- Display font: **Bricolage Grotesque** — characterful, variable, distinctive.
- Body font: **Manrope** — clean and modern.
- Mono font: **JetBrains Mono** — used for section tags, paths, and the `$ whoami` flavor.
- Primary accent: `#64ffda` (mint-cyan) with a coral `#ff7e5f` secondary for tasteful contrast.
- Motion is provided by Framer Motion — kept subtle so the content stays the focus.

## 📦 Tech

- React 18, Vite 5
- Material UI 5 (`@mui/material`, `@mui/icons-material`, `@emotion/*`)
- Framer Motion 11
- React Icons 5

## License

MIT — make it your own.
