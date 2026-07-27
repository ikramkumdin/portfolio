"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  profile,
  asciiPortrait,
  computeUptime,
  about,
  projects,
  experience,
  education,
  certifications,
  socials,
  identity,
  codeRepos,
} from "@/lib/profile";
import { THEME_NAMES, applyTheme, toggleTheme, loadTheme, currentTheme } from "@/lib/themes";
import { ChatAnswer } from "@/components/Chat";
import type { ChatMsg } from "@/lib/chat";

type Entry = { cmd: string; output: ReactNode };

// commands offered by Tab-autocomplete
const COMMANDS = [
  "about", "projects", "experience", "education", "certificates",
  "skills", "socials", "email", "cv", "resume",
  "neofetch", "gui", "theme", "themes", "help", "clear",
];

function commonPrefix(arr: string[]): string {
  if (!arr.length) return "";
  let p = arr[0];
  for (const s of arr) {
    while (!s.startsWith(p)) p = p.slice(0, -1);
  }
  return p;
}

// Levenshtein edit distance — for "did you mean" typo tolerance.
function editDistance(a: string, b: string): number {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
  return d[m][n];
}
// content commands people might mistype
const FUZZY_TARGETS = [
  "about", "projects", "experience", "education", "certifications",
  "skills", "socials", "resume", "email", "gui", "theme", "help", "whoami", "neofetch",
];
function closestCommand(word: string): string | null {
  let best: string | null = null;
  let bestD = 99;
  for (const t of FUZZY_TARGETS) {
    const dd = editDistance(word, t);
    if (dd < bestD) { bestD = dd; best = t; }
  }
  return bestD <= 2 ? best : null;
}

// pick a random item — keeps responses fresh so not everyone sees the same line
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const MKDIR: ((n: string) => string)[] = [
  (n) => `mkdir: '${n}/' created ✅ — rule #1 of good infra: always leave room to scale. 📈`,
  (n) => `mkdir: spun up '${n}/'. Now go fill it with something worth deploying. 🚀`,
  (n) => `mkdir: '${n}/' provisioned. (Somewhere, a Terraform state file just smiled.)`,
  (n) => `mkdir: created '${n}/' with 0 bytes and infinite potential. ✨`,
  (n) => `mkdir: '${n}/' is live. I'd add a README, but you already found the best docs — me. 😏`,
  (n) => `mkdir: '${n}/' ready. Reminder: name things like future-you has to grep them. 🔍`,
  (n) => `mkdir: '${n}/' created. Committing to main without a branch? Bold. I respect it. 🌿`,
  (n) => `mkdir: '${n}/' made. That's one folder for you, one small step toward a monorepo. 🌚`,
  (n) => `mkdir: '${n}/'? Done. Idempotent, of course — run it again, nothing breaks. ♻️`,
  (n) => `mkdir: '${n}/' created in prod. Just kidding — we test in staging first. 🧪`,
  (n) => `mkdir: '${n}/' ✅. Directories are cheap; good architecture is not. Choose wisely.`,
  (n) => `mkdir: '${n}/' up. Want it in the cloud? That's a Terraform module away. ☁️`,
];

const SUDO: string[] = [
  "Nice try 😏 — Ekram already has root on every cluster she manages.",
  "sudo: permission granted only to people who write their own CI/CD. Are you one? 🤔",
  "sudo: with great power comes great `terraform destroy`. Denied, for your safety. 🛡️",
  "sudo: this incident will be reported… to nobody, because I own the logs too. 📓",
  "sudo: you're not in the sudoers file. But hey, DM me — maybe we can fix that. 😉",
  "sudo: elevating privileges… ❌ elevated ego detected instead. Try humility. 😌",
  "sudo make me a sandwich? I'm an Infrastructure Manager, not a line cook. 🥪",
  "sudo: access is IAM-scoped and least-privilege. You get read-only on my charm. ✨",
  "sudo: root is a state of mind. Yours is currently `guest`. 🧘",
  "sudo: authentication failed 3 times. Locking you out… into exploring projects. 😄",
];

const RM: string[] = [
  "rm: denied 🛡️ — nothing gets deleted without a `terraform plan` and a coffee first. ☕",
  "rm -rf? In this house we have backups, snapshots, AND version control. Try again. 😌",
  "rm: request queued for the year 3000. We don't do destructive ops on a Friday. 📅",
  "rm: I automated myself out of ever needing that command. Blast radius: zero. 💥🚫",
  "rm: careful — that's how junior-you learned what `--dry-run` is for. 😅",
  "rm: rollback plan not found. Aborting, like a responsible engineer would. ✋",
  "rm: nice, a live-fire drill. Denied. Chaos engineering happens in staging. 🔥",
  "rm: the only thing I delete is technical debt. Point me at some. 🧹",
];

const WHOAMI: string[] = [
  "ekram — she automates the boring stuff so teams ship faster. ⚙️",
  "ekram — multi-cloud infra manager, front-end tinkerer, professional yak-shaver. 🐃",
  "ekram — the reason your cohort launched with one click. 🖱️",
  "ekram — turns 3 a.m. incidents into next-morning post-mortems and better runbooks. 📕",
  "ekram — AWS Solutions Architect who also makes React look good. 🎨",
  "ekram — builds the pipes so everyone else can move fast without breaking prod. 🚰",
  "ekram — you (still figuring out what to type). Try about. 🙂",
];

const CD_UNKNOWN: ((t: string) => string)[] = [
  (t) => `cd: '${t}': no such directory. Run 'ls' to see what's actually here. 😉`,
  (t) => `cd: '${t}' not found — but curiosity noted. Maybe there's a command for that. 🤫`,
  (t) => `cd: can't cd into '${t}'. Try typing the section name on its own instead. 🚪`,
  (t) => `cd: '${t}'? Nope. Pro engineers read the manual… or at least try help. 📖`,
];

// known "shell-ish" things people try — creative, on-brand replies
const SCENARIOS: Record<string, string> = {
  git: "git: working tree clean, as always. I commit early, often, and with real messages. 🌳",
  "git status": "On branch main. Nothing to commit — I ship, I don't hoard diffs. ✅",
  npm: "npm: installing dependencies… 1 moderate vuln (my caffeine habit). Everything else is patched. ☕",
  node: "node: v20 and thriving. Async, non-blocking — kind of like my career. ⚡",
  python: "python: 🐍 my go-to for data + automation. import ekram as e; e.solve(problem).",
  docker: "docker: 🐳 everything I build runs the same on my laptop and in prod. That's the point.",
  kubectl: "kubectl get pods → all Running, 0 restarts. I like my clusters like my code: healthy. 🎛️",
  k8s: "k8s: orchestrating containers is basically my love language. 🚢",
  terraform: "terraform apply → 42 added, 0 changed, 0 destroyed. Infrastructure as poetry. 🪄",
  aws: "aws: Solutions Architect – Associate ✅. Ask me about VPCs at your own risk. ☁️",
  vim: "vim: entered. Don't worry — I know the way out (:wq). Do you? 😏",
  nano: "nano: a respectable choice. No judgment here. 🫶",
  hello: "hey there! 👋 I'm Ekram. Type about to meet me, or poke around.",
  hi: "hi! 👋 glad you dropped by. projects is a good place to start.",
  hey: "hey! 👋 try about, or keep experimenting — the shell bites back. 😉",
  exit: "exit: there's no escape — this terminal is the whole vibe. Try contact instead. 🚪",
  quit: "quit: quitters don't get hired. Kidding! Try resume before you go. 📄",
  logout: "logout: you can check out any time you like… but you can always contact me. 🎸",
  clear: "",
  man: "man: the best manual here is help. The rest you discover by being brave. 🧭",
  coffee: "☕ brewing… done. Fun fact: my uptime is powered by this exact command.",
  ping: "ping: pong! 🏓 latency ~0ms — I'm always around. contact to reach me for real.",
  ssh: "ssh: connection refused (key-based auth only). But contact opens a real channel. 🔑",
  hire: "hire: excellent instinct. 🤝 Start with resume, then contact. Let's build.",
  love: "aww 🥺 the feeling's mutual. Now go run projects and fall for the work too.",
  ls: "", // handled elsewhere but kept so it isn't 'not found' if reached
};

const UNKNOWN: ((c: string) => string)[] = [
  (c) => `command not found: ${c}. This shell is picky — try help for the real menu. 🧭`,
  (c) => `${c}: not a command, but I admire the confidence. help has what you need. 💪`,
  (c) => `zsh: '${c}'? Never heard of her. Maybe you meant an actual command — try help. 🤷‍♀️`,
  (c) => `${c}: 404. That command wandered off into /dev/null. Try help. 🕳️`,
  (c) => `${c}: syntax looks fine, semantics look adventurous. help to get back on track. 🗺️`,
  (c) => `hmm, '${c}' isn't wired up. But I like your curiosity — keep poking. 🔦`,
  (c) => `${c}: no binary here, only vibes. about, projects, contact are real though. ✨`,
  (c) => `${c}: unrecognized. If it were a service, I'd have monitoring on it. It isn't. 📉`,
  (c) => `${c}: I looked in $PATH, my notes, and my heart. Nothing. help? ❤️`,
  (c) => `error: '${c}' failed the linter of good taste. Try help. 😌`,
];

export default function Terminal() {
  const {
    user,
    host,
    command,
    name,
    role,
    info,
    contact,
    avatar,
    avatarMode,
    birthDate,
  } = profile;

  const [typed, setTyped] = useState("");
  const [booted, setBooted] = useState(false);
  const [imgOk, setImgOk] = useState(Boolean(avatar));
  const [uptime, setUptime] = useState("");

  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [cmdLog, setCmdLog] = useState<string[]>([]);
  const [logIdx, setLogIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const asciiRef = useRef<HTMLPreElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const chatHistory = useRef<ChatMsg[]>([]); // running conversation for follow-ups

  useEffect(() => setUptime(computeUptime(birthDate)), [birthDate]);

  // Restore a previously chosen color theme.
  useEffect(() => loadTheme(), []);

  // Auto-fit the ASCII portrait so its height always equals the info column's
  // height — keeps the two sides matched on any screen without manual tuning.
  useEffect(() => {
    if (!booted) return;
    const fit = () => {
      const a = asciiRef.current;
      const info = infoRef.current;
      if (!a || !info) return;
      a.style.fontSize = ""; // measure at the CSS default first
      const infoH = info.offsetHeight;
      const asciiH = a.scrollHeight;
      if (!asciiH || !infoH) return;
      const cur = parseFloat(getComputedStyle(a).fontSize);
      const next = Math.max(6, Math.min(cur * (infoH / asciiH), 22));
      a.style.fontSize = `${next}px`;
    };
    fit();
    // re-fit after layout settles and on resize
    const t = setTimeout(fit, 60);
    window.addEventListener("resize", fit);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", fit);
    };
  }, [booted, uptime]);

  // Boot: type the neofetch command, then reveal output.
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(command.slice(0, i));
      if (i >= command.length) {
        clearInterval(id);
        setTimeout(() => setBooted(true), 250);
      }
    }, 55);
    return () => clearInterval(id);
  }, [command]);

  // Focus the input once booted (without yanking the page down to it).
  useEffect(() => {
    if (booted) inputRef.current?.focus({ preventScroll: true });
  }, [booted]);

  // When a new command runs, bring the input line into view.
  useEffect(() => {
    if (entries.length) inputRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [entries]);

  const prompt = (
    <>
      <span className="user">
        {user}@{host}
      </span>
      <span className="cmd">:</span>
      <span className="path">~</span>
      <span className="cmd">$ </span>
    </>
  );

  // ── the neofetch profile card ─────────────────────────────────────────────
  const neofetchCard = (
    <div className="fetch">
      {avatarMode === "photo" && avatar && imgOk ? (
        <figure className="avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatar} alt={`${name}, ${role}`} onError={() => setImgOk(false)} />
          <figcaption>
            {user}@{host}
          </figcaption>
        </figure>
      ) : (
        <pre className="ascii" ref={asciiRef} aria-label={`${name}, ASCII-art portrait`}>
          {asciiPortrait}
        </pre>
      )}

      <div className="info" ref={infoRef}>
        <div className="header">
          {user}
          <span className="at">@</span>
          {host}
        </div>
        <div className="rule">{"-".repeat(user.length + host.length + 1)}</div>

        {info.map((r, i) => {
          if (!r.key) return <div className="section-gap" key={`gap-${i}`} />;
          const value =
            "dynamic" in r && r.dynamic === "uptime"
              ? uptime || "…"
              : "value" in r
                ? r.value
                : "";
          return (
            <div className="row" key={r.key}>
              <span className={`k ${r.accent}`}>{r.key}</span>
              <span className="dots" aria-hidden />
              <span className="v">{value}</span>
            </div>
          );
        })}

        <div className="section-gap" />

        {contact.map((c) => {
          const href: string = c.href;
          return (
            <div className="row" key={c.key}>
              <span className={`k ${c.accent}`}>{c.key}</span>
              <span className="dots" aria-hidden />
              <span className="v">
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {c.value}
                  </a>
                ) : (
                  c.value
                )}
              </span>
            </div>
          );
        })}

      </div>
    </div>
  );

  // ── command interpreter ───────────────────────────────────────────────────
  function execute(raw: string): ReactNode | "CLEAR" {
    const line = raw.trim();
    const [cmd, ...rest] = line.split(/\s+/);
    const arg = rest.join(" ");
    const c = cmd.toLowerCase().replace(/^--/, "");

    switch (c) {
      case "help":
        return (
          <div className="out">
            <div className="sec">Available commands</div>
            {[
              ["about", "Who I am & what I do"],
              ["projects", "Featured work (projects go 1)"],
              ["experience", "Where I've worked"],
              ["education", "Degrees"],
              ["certificates", "Certifications & credentials"],
              ["skills", "My tech stack"],
              ["socials", "My links — reach me (try: socials go 1)"],
              ["email", "Open my email"],
              ["cv", "View my CV in the browser"],
              ["resume", "View / download my CV"],
              ["gui", "Open the graphical portfolio"],
              ["theme", "Switch theme — try: theme go 1"],
              ["neofetch", "Re-print the profile card"],
              ["clear", "Clear the screen"],
            ].map(([k, d]) => (
              <div className="row cmd-help" key={k}>
                <span className="k green">{k}</span>
                <span className="dots" aria-hidden />
                <span className="v">{d}</span>
              </div>
            ))}
            <div className="muted" style={{ marginTop: "0.5rem" }}>
              …and this is a real shell — poke around, it just might poke back. 😉
            </div>
          </div>
        );

      case "about":
        return (
          <div className="out">
            <div className="sec magenta">{about.headline}</div>
            <p className="para">{about.intro}</p>
            <p className="para">{about.summary}</p>
            <div className="about-highlights">
              {about.highlights.map((h) => (
                <div className="para hl" key={h}>
                  {h}
                </div>
              ))}
            </div>
            <p className="para closing">{about.closing}</p>
          </div>
        );

      case "projects":
      case "project": {
        // `projects go <n>` (or `projects <n>`) opens that project's live app
        const m = arg.toLowerCase().match(/^(?:go\s+)?(\d+)$/);
        if (m) {
          const n = parseInt(m[1], 10);
          const proj = projects[n - 1];
          if (!proj)
            return <div className="out para muted">No project #{n}. Run <b>projects</b> to see the list.</div>;
          const url = proj.demo || proj.repo;
          if (!url)
            return <div className="out para muted"><b>{proj.name}</b> doesn&apos;t have a public link yet. Run <b>projects</b> for details.</div>;
          if (typeof window !== "undefined") window.open(url, "_blank", "noopener");
          return <div className="out para">Opening <b>{proj.name}</b> → {url} ↗</div>;
        }
        return (
          <div className="out">
            <div className="sec magenta">Projects</div>
            {projects.map((p, i) => (
              <div className="proj" key={p.name}>
                <div>
                  <span className="k green"><span className="muted">[{i + 1}]</span> {p.name}</span>{" "}
                  <span className="muted">
                    @{" "}
                    {p.orgUrl ? (
                      <a href={p.orgUrl} target="_blank" rel="noreferrer">{p.org} ↗</a>
                    ) : (
                      p.org
                    )}
                  </span>
                </div>
                <div className="pstack">{p.stack}</div>
                <div className="para">{p.desc}</div>
                <div className="para">
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">live app ↗</a>}
                  {p.demo && p.repo && <span className="muted"> · </span>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">code on GitHub ↗</a>}
                  {!p.demo && !p.repo && <span className="muted">private — details on request</span>}
                </div>
              </div>
            ))}
            <div className="para muted" style={{ marginTop: "0.5rem" }}>
              tip: <b>projects go 1</b> opens the live app. More code:{" "}
              {codeRepos.map((r, i) => (
                <span key={r.name}>
                  {i > 0 && " · "}
                  <a href={r.url} target="_blank" rel="noreferrer">{r.name} ↗</a>
                </span>
              ))}
            </div>
          </div>
        );
      }

      case "experience":
      case "work":
        return (
          <div className="out">
            <div className="sec magenta">Experience</div>
            {experience.map((e) => (
              <div className="proj" key={e.role + e.org}>
                <div>
                  <span className="pn">{e.role}</span> <span className="muted">@ {e.org}</span>
                  <span className="period"> — {e.period}</span>
                </div>
                <div className="para">{e.desc}</div>
              </div>
            ))}
          </div>
        );

      case "education":
      case "edu":
        return (
          <div className="out">
            <div className="sec magenta">Education</div>
            {education.map((e) => (
              <div className="proj" key={e.degree}>
                <div>
                  <span className="pn">{e.degree}</span>
                  <span className="period"> — {e.period}</span>
                </div>
                <div className="muted">{e.org}</div>
              </div>
            ))}
          </div>
        );

      case "certificates":
      case "certs":
      case "certificate":
        return (
          <div className="out">
            <div className="sec magenta">Certifications</div>
            {certifications.map((cert) => (
              <div className="para" key={cert}>
                <span className="green">✓</span> {cert}
              </div>
            ))}
          </div>
        );

      case "skills":
        return (
          <div className="out">
            <div className="sec magenta">Tech stack</div>
            {info
              .filter((r) => "value" in r && "accent" in r && r.accent === "yellow")
              .map((r) => (
                <div className="row" key={r.key}>
                  <span className="k yellow">{r.key}</span>
                  <span className="dots" aria-hidden />
                  <span className="v">{"value" in r ? r.value : ""}</span>
                </div>
              ))}
          </div>
        );

      case "socials":
      case "social": {
        // `socials go <n>` or `socials <n>` opens the nth social
        const m = arg.match(/^(?:go\s+)?(\d+)$/);
        if (m) {
          const n = parseInt(m[1], 10);
          const s = socials[n - 1];
          if (!s)
            return <div className="out para muted">No social #{n}. Run <b>socials</b> to see the list.</div>;
          if (typeof window !== "undefined") window.open(s.url, "_blank", "noopener");
          return <div className="out para">Opening <b>{s.name}</b> → {s.handle} ↗</div>;
        }
        if (arg && arg !== "list")
          return <div className="out para muted">Usage: <b>socials go &lt;number&gt;</b> — e.g. <b>socials go 1</b>.</div>;
        return (
          <div className="out">
            <div className="sec magenta">Socials</div>
            {socials.map((s, i) => (
              <div className="row" key={s.name}>
                <span className="k green">
                  <span className="muted">[{i + 1}]</span> {s.name}
                </span>
                <span className="dots" aria-hidden />
                <span className="v">
                  <a href={s.url} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {s.handle}
                  </a>
                </span>
              </div>
            ))}
            <div className="muted" style={{ marginTop: "0.5rem" }}>
              tip: type <b>socials go 1</b> to open the first one.
            </div>
          </div>
        );
      }

      case "email":
      case "mail": {
        if (typeof window !== "undefined") window.location.href = `mailto:${identity.email}`;
        return (
          <div className="out para">
            ✉️ Opening your mail app… or copy it: <a href={`mailto:${identity.email}`}>{identity.email}</a>
          </div>
        );
      }

      case "name":
      case "whoareyou":
        return <div className="out para"><b>{identity.name}</b> — {profile.role}.</div>;

      case "cv": {
        if (typeof window !== "undefined") window.location.href = "/cv";
        return (
          <div className="out para">
            📄 Opening my CV… if it doesn&apos;t load, <a href="/cv">view it here →</a>
          </div>
        );
      }

      case "resume":
        return (
          <div className="out para">
            📄 <a href="/cv">view my CV ↗</a>
            <span className="muted"> · </span>
            <a href="/resume.pdf" download>download PDF ↓</a>
          </div>
        );

      case "neofetch":
      case "profile":
        return neofetchCard;

      case "gui":
      case "portfolio": {
        if (typeof window !== "undefined") window.location.href = "/gui";
        return (
          <div className="out para">
            Opening the graphical portfolio… if it doesn&apos;t load,{" "}
            <a href="/gui">click here →</a>
          </div>
        );
      }

      case "theme":
      case "themes": {
        const desc: Record<string, string> = {
          dark: "green DevOps · default",
          light: "classic GitHub-dark · cyan",
        };
        const a = arg.toLowerCase().replace(/^set\s+/, "").trim();
        // `theme go <n>` or `theme <n>` picks the nth theme (like socials)
        const m = a.match(/^(?:go\s+)?(\d+)$/);
        if (m) {
          const t = THEME_NAMES[parseInt(m[1], 10) - 1];
          if (!t) return <div className="out para muted">No theme #{m[1]}. Run <b>theme</b> to see the list.</div>;
          applyTheme(t);
          return <div className="out para">🎨 theme set to <b>{t}</b>.</div>;
        }
        if (a === "toggle") {
          const x = toggleTheme();
          return <div className="out para">🎨 theme set to <b>{x}</b>.</div>;
        }
        if (!a || a === "list") {
          return (
            <div className="out">
              <div className="sec magenta">Themes</div>
              {THEME_NAMES.map((t, i) => (
                <div className="row" key={t}>
                  <span className="k green">
                    <span className="muted">[{i + 1}]</span> {t}
                    {t === currentTheme() ? " ✓" : ""}
                  </span>
                  <span className="dots" aria-hidden />
                  <span className="v muted">{desc[t]}</span>
                </div>
              ))}
              <div className="muted" style={{ marginTop: "0.5rem" }}>
                tip: type <b>theme go 1</b> to switch — dark &amp; light sync with the GUI.
              </div>
            </div>
          );
        }
        if (!(THEME_NAMES as string[]).includes(a))
          return <div className="out para muted">theme: &apos;{a}&apos; not found. Try <b>theme</b> to list, or <b>theme go 1</b>.</div>;
        applyTheme(a);
        return <div className="out para">🎨 theme set to <b>{a}</b>.</div>;
      }

      // ── creative shell commands ──────────────────────────────────────────
      case "ls":
        return (
          <div className="out ls">
            <span className="ls-dir">about.md</span>
            <span className="ls-dir">projects/</span>
            <span className="ls-dir">certificates/</span>
            <span className="ls-dir">experience/</span>
            <span className="ls-file">skills.json</span>
            <span className="ls-file">contact.txt</span>
            <span className="ls-file">resume.pdf</span>
          </div>
        );

      case "cd": {
        const known: Record<string, string> = {
          projects: "projects",
          about: "about",
          certificates: "certificates",
          experience: "experience",
          "..": "..",
          "~": "~",
        };
        const target = arg.replace(/\/$/, "");
        if (target === ".." || target === "~" || target === "")
          return <div className="out para muted">You&apos;re home. Good infrastructure has no place it&apos;d rather be. 🏡</div>;
        if (known[target])
          return (
            <div className="out para muted">
              cd: hopping into <b>{target}/</b> … pro tip: just run <b>--{target}</b> to see it. 🚀
            </div>
          );
        return <div className="out para muted">{pick(CD_UNKNOWN)(target)}</div>;
      }

      case "mkdir":
        return <div className="out para muted">{pick(MKDIR)(arg || "new-idea")}</div>;

      case "sudo":
        return <div className="out para muted">{pick(SUDO)}</div>;

      case "rm":
        return <div className="out para muted">{pick(RM)}</div>;

      case "pwd":
        return <div className="out para">/home/ekram/portfolio</div>;

      case "whoami":
        return <div className="out para">{pick(WHOAMI)}</div>;

      case "echo":
        return <div className="out para">{arg}</div>;

      case "date":
        return <div className="out para">{new Date().toString()}</div>;

      case "history":
        return (
          <div className="out">
            {cmdLog.map((h, i) => (
              <div className="para" key={i}>
                <span className="muted">{i + 1}</span>&nbsp;&nbsp;{h}
              </div>
            ))}
          </div>
        );

      case "clear":
        return "CLEAR";

      case "":
        return null;

      default: {
        // tolerate trailing slashes etc. — "projects/" → "projects"
        const norm = c.replace(/[\/.]+$/, "");
        if (norm && norm !== c && (FUZZY_TARGETS.includes(norm) || norm === "cd"))
          return <>{execute(norm + (arg ? " " + arg : ""))}</>;

        // known playful one-liners (git, npm, vim, hello…)
        const scenario = SCENARIOS[line.toLowerCase()] ?? SCENARIOS[c];
        if (scenario) return <div className="out para muted">{scenario}</div>;

        const words = line.trim().split(/\s+/);
        // single mistyped word → "did you mean …" and show it
        if (words.length === 1 && /^[a-z]{2,}$/.test(norm)) {
          const near = closestCommand(norm);
          if (near) {
            const out = execute(near);
            return (
              <div className="out">
                <div className="para muted">
                  🤔 i think you meant <b>{near}</b> — here you go:
                </div>
                {out !== "CLEAR" ? out : null}
              </div>
            );
          }
        }

        // natural-language question about Ekram → let the assistant answer,
        // carrying the running conversation so follow-ups have context
        if (words.length >= 2 || line.trim().endsWith("?")) {
          const msgs: ChatMsg[] = [
            ...chatHistory.current,
            { role: "user", content: line },
          ];
          return (
            <ChatAnswer
              messages={msgs}
              onReply={(r) => {
                chatHistory.current = [
                  ...msgs,
                  { role: "assistant" as const, content: r },
                ].slice(-12); // keep the last few turns
              }}
            />
          );
        }

        return <div className="out para muted">{pick(UNKNOWN)(cmd)}</div>;
      }
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const raw = input;
    setInput("");
    if (raw.trim()) {
      setCmdLog((l) => [...l, raw.trim()]);
      setLogIdx(-1);
    }
    const out = execute(raw);
    if (out === "CLEAR") {
      setEntries([]);
      chatHistory.current = []; // start a fresh conversation
      return;
    }
    setEntries((prev) => [...prev, { cmd: raw, output: out }]);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim();
      if (!val) return;
      const matches = COMMANDS.filter((c) => c.startsWith(val));
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        const cp = commonPrefix(matches);
        if (cp.length > val.length) {
          setInput(cp);
        } else {
          setEntries((prev) => [
            ...prev,
            {
              cmd: val,
              output: (
                <div className="out ls">
                  {matches.map((m) => (
                    <span className="ls-dir" key={m}>{m}</span>
                  ))}
                </div>
              ),
            },
          ]);
        }
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!cmdLog.length) return;
      const idx = logIdx < 0 ? cmdLog.length - 1 : Math.max(0, logIdx - 1);
      setLogIdx(idx);
      setInput(cmdLog[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (logIdx < 0) return;
      const idx = logIdx + 1;
      if (idx >= cmdLog.length) {
        setLogIdx(-1);
        setInput("");
      } else {
        setLogIdx(idx);
        setInput(cmdLog[idx]);
      }
    }
  }

  return (
    <div className="window" onClick={() => booted && inputRef.current?.focus()}>
      <div className="titlebar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="title">
          {user}@{host}: ~
        </span>
      </div>

      <div className="terminal" ref={scrollRef}>
        <div className="promptline">
          {prompt}
          <span className="cmd">{typed}</span>
          {!booted && <span className="cursor" aria-hidden />}
        </div>

        {booted && (
          <>
            {neofetchCard}

            <div className="hint">
              Type <b>help</b> for the commands — or just play around, it&apos;s a real shell. 😉
            </div>

            {entries.map((e, i) => (
              <div className="entry" key={i}>
                <div className="promptline">
                  {prompt}
                  <span className="cmd">{e.cmd}</span>
                </div>
                {e.output && <div className="entry-out">{e.output}</div>}
              </div>
            ))}

            <form className="promptline inputline" onSubmit={submit}>
              {prompt}
              <input
                ref={inputRef}
                className="cmdinput"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                aria-label="terminal input"
              />
            </form>
          </>
        )}
      </div>
    </div>
  );
}
