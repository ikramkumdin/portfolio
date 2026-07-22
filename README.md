# portfolio

Ekram Kumdin — DevOps & Cloud Engineer. An interactive **terminal** portfolio (`/`) plus a
**graphical** site (`/gui`), with light/dark theming, a command interpreter, and an AI assistant
that answers questions about my work.

Built with **Next.js** + **TypeScript**, deployed on **Vercel**.

## Develop

```bash
npm install
cp .env.local.example .env.local   # add your CHAT_API_KEY (Groq) for the assistant
npm run dev                        # http://localhost:3000
```

## Structure

- `app/` — Next.js routes, incl. `api/chat` (LLM proxy)
- `components/Neofetch.tsx` — the terminal + command interpreter
- `public/gui.html` — the graphical portfolio
- `lib/profile.ts` — **edit this** to change all content (about, projects, skills, socials, …)
