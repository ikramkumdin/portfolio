<h1 align="center">ekram@devops — portfolio</h1>

<p align="center">
  A portfolio with two faces: an interactive <b>terminal</b> and a polished <b>graphical</b> site —
  themeable, and backed by an AI assistant that answers questions about my work.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000?style=for-the-badge&logo=next.js&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000?style=for-the-badge&logo=vercel&logoColor=white">
</p>

<p align="center">
  <b><a href="https://portfolio-six-iota-meypqlbclb.vercel.app">▸ Terminal</a></b> &nbsp;·&nbsp;
  <b><a href="https://portfolio-six-iota-meypqlbclb.vercel.app/gui">▸ Graphical site</a></b>
</p>

---

## 🖥️ The terminal (`/`)

A real, interactive shell — type commands, and it answers. Neofetch-style profile card, a command
interpreter with typo-tolerance, and an AI assistant for free-text questions.

![Terminal — dark](docs/terminal-dark.png)

<details>
<summary>Light theme (classic GitHub-dark / cyan)</summary>

![Terminal — light](docs/terminal-light.png)
</details>

## 🎨 The graphical site (`/gui`)

The same content as a designed, animated page — hero, metrics, experience timeline, projects, skills
matrix, certifications, and an AI chat widget.

| Dark | Light |
|------|-------|
| ![GUI dark](docs/gui-dark.png) | ![GUI light](docs/gui-light.png) |

---

## ✨ Features

- **Interactive terminal** — a command interpreter with history (↑/↓), `Tab` autocomplete, and typo
  tolerance (`project` → *"i think you meant `projects`"*).
- **AI assistant** — ask anything about my work in plain English (or type `who is ekram?`). Grounded
  in real facts, with a guardrail so it won't do off-topic tasks (no free code generation).
- **Numbered menus** — `socials`, `projects`, and `theme` all support `go N` (e.g. `projects go 1`
  opens the live app; `socials go 1` opens a link).
- **Light / dark themes** — synced between the terminal and the GUI (`data-theme` + `localStorage`).
- **Single source of truth** — all content lives in [`lib/profile.ts`](lib/profile.ts).

### Terminal commands

| Command | What it does |
|---|---|
| `help` | List commands |
| `about` | Who I am & what I do |
| `projects` · `projects go N` | Featured work → open the live app |
| `experience` · `education` | Work history & degrees |
| `certificates` · `skills` | Credentials & tech stack |
| `socials` · `socials go N` | My links → open one |
| `email` · `resume` | Reach me · download CV |
| `gui` | Open the graphical site |
| `theme` · `theme go N` | Switch dark / light |
| `neofetch` · `clear` | Reprint the card · clear |

…plus playful extras (`ls`, `cd`, `mkdir`, `sudo`, `whoami`, …) — it's a real shell, poke around.

---

## 🧰 Tech stack

**Next.js** (App Router) · **TypeScript** · **React** · a serverless `api/chat` route proxying an
OpenAI-compatible LLM (Groq by default) · deployed on **Vercel**.

## 🚀 Run locally

```bash
npm install
cp .env.local.example .env.local     # add your CHAT_API_KEY (free Groq key) for the assistant
npm run dev                          # http://localhost:3000
```

Get a free key at [console.groq.com/keys](https://console.groq.com/keys). Without a key everything
works except the AI chat (it shows a friendly fallback).

## ☁️ Deploy (Vercel)

1. Import the repo at [vercel.com](https://vercel.com) (or `npx vercel`).
2. Add the env vars in **Settings → Environment Variables**: `CHAT_API_KEY`, `CHAT_BASE_URL`, `CHAT_MODEL`.
3. Deploy — the `api/chat` function and the AI assistant go live.

## 🗂️ Structure

```
app/
  page.tsx            terminal entry
  api/chat/route.ts   LLM proxy (key stays server-side)
components/
  Neofetch.tsx        terminal UI + command interpreter
lib/
  profile.ts          ← EDIT THIS: about, projects, skills, socials, …
  themes.ts           light/dark theme state
public/
  gui.html            the graphical site
  image.png           avatar · resume.pdf · aws.svg
```

## ✏️ Customize

Change anything in [`lib/profile.ts`](lib/profile.ts) — name, bio, skills, projects (with `repo`/`demo`
links), socials — and both the terminal and GUI update.

---

<p align="center"><i>Built with too much uptime · Addis Ababa, Ethiopia</i></p>
