import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Zap,
  Repeat,
  Boxes,
  Binary,
  Search,
  Trophy,
  ArrowRight,
  Code2,
  Sparkles,
  Play,
} from "lucide-react";

/**
 * JS Visual Lab — Landing Page
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * Self-contained: fonts, theme tokens, keyframes and helper classes are
 * injected via a <style> tag so you can drop this straight into your app.
 */

const FEATURES = [
  {
    icon: Zap,
    tag: "Gauntlet",
    title: "Predict the Output",
    desc: "Race through JavaScript's most infamous gotchas — typeof null, 0.1 + 0.2, == vs ===. Guess first, then watch the real answer animate in.",
  },
  {
    icon: Repeat,
    tag: "Step-through",
    title: "Loop Visualizer",
    desc: "Watch i tick up, the condition flash green or red, and output stream line by line. Scrub, pause, and dial the speed up or down.",
  },
  {
    icon: Boxes,
    tag: "Value vs Reference",
    title: "Memory & References",
    desc: "Variables become living boxes. Copy a primitive and they split apart; copy an object and watch both mutate at once.",
  },
  {
    icon: Binary,
    tag: "IEEE 754",
    title: "The 0.1 + 0.2 Lab",
    desc: "Convert decimals to binary in real time and uncover exactly why 0.1 + 0.2 stubbornly refuses to equal 0.3.",
  },
  {
    icon: Search,
    tag: "Type Inspector",
    title: "typeof X-ray",
    desc: "Drop any value into the scanner and reveal its true type — bugs and all, including the legendary typeof null.",
  },
  {
    icon: Trophy,
    tag: "XP · Badges · Streaks",
    title: "Gamified Progress",
    desc: "Bank XP, unlock badges, and keep your streak alive as you climb from your first console.log to total mastery.",
  },
];

const PATH = [
  { n: "01", title: "Introduction", blurb: "Why JavaScript exists — a ten-day language that ate the web.", to: "/introduction" },
  { n: "02", title: "Variables", blurb: "let, const, var, scope, hoisting and the Temporal Dead Zone.", to: "/variables" },
  { n: "03", title: "Data Types", blurb: "Seven primitives, objects, and the value-vs-reference divide.", to: "/data-types" },
  { n: "04", title: "Operators", blurb: "Coercion, short-circuits, precedence and floating-point truth.", to: "/operators" },
  { n: "05", title: "Conditionals", blurb: "if / else if / else, ternaries, and what really counts as truthy.", to: "/conditional-statements" },
  { n: "06", title: "Loops", blurb: "for, while, do…while — and how to escape the infinite ones.", to: "/loops" },
  { n: "07", title: "Memory Lab", blurb: "Declare values and watch primitives copy while objects share references.", to: "/memory" },
];

const TOKENS = [
  { t: "const", x: "6%", y: "18%", s: 1 },
  { t: "0.1 + 0.2", x: "78%", y: "12%", s: 1.15 },
  { t: "=>", x: "44%", y: "8%", s: 1.4 },
  { t: "typeof", x: "12%", y: "62%", s: 1 },
  { t: "{ }", x: "88%", y: "54%", s: 1.3 },
  { t: "===", x: "30%", y: "82%", s: 1.1 },
  { t: "NaN", x: "66%", y: "78%", s: 1 },
  { t: "let", x: "92%", y: "30%", s: 0.95 },
  { t: "[ ]", x: "20%", y: "36%", s: 1.2 },
  { t: "i++", x: "56%", y: "44%", s: 0.9 },
];

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

html { scroll-behavior: smooth; }

.jvl {
  --bg: #0a0a0b;
  --bg-2: #101012;
  --ink: #f6f6f1;
  --muted: #97978d;
  --js: #f7df1e;
  --line: rgba(247, 223, 30, 0.14);
  background: var(--bg);
  color: var(--ink);
  font-family: 'Outfit', sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
.jvl .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }
.jvl .mono { font-family: 'JetBrains Mono', monospace; }

.jvl .gridlines {
  background-image:
    linear-gradient(var(--line) 1px, transparent 1px),
    linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 46px 46px;
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 78%);
  mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 78%);
}
.jvl .grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: soft-light;
  opacity: 0.045;
}

.jvl .text-js { color: var(--js); }
.jvl .grad-text {
  background: linear-gradient(180deg, #fffdf0 0%, var(--js) 95%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.jvl .btn-primary {
  background: var(--js);
  color: #0a0a0b;
  font-weight: 600;
  box-shadow: 0 0 0 1px rgba(247,223,30,.6), 0 14px 40px -14px rgba(247,223,30,.7);
  transition: transform .2s ease, box-shadow .2s ease;
}
.jvl .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 0 0 1px rgba(247,223,30,.9), 0 20px 50px -14px rgba(247,223,30,.85); }

.jvl .btn-ghost {
  border: 1px solid rgba(246,246,241,.18);
  background: rgba(246,246,241,.02);
  color: var(--ink);
  transition: border-color .2s ease, background .2s ease;
}
.jvl .btn-ghost:hover { border-color: rgba(247,223,30,.55); background: rgba(247,223,30,.05); }

.jvl .card {
  background: linear-gradient(165deg, rgba(255,255,255,.04), rgba(255,255,255,.012));
  border: 1px solid rgba(246,246,241,.08);
  border-radius: 18px;
  transition: border-color .25s ease, transform .25s ease, box-shadow .25s ease;
}
.jvl .card:hover {
  border-color: rgba(247,223,30,.45);
  box-shadow: 0 24px 60px -30px rgba(247,223,30,.4);
}

.jvl .pill {
  border: 1px solid rgba(247,223,30,.3);
  background: rgba(247,223,30,.06);
}
.jvl .terminal {
  background: linear-gradient(180deg, #121214, #0d0d0f);
  border: 1px solid rgba(246,246,241,.1);
  box-shadow: 0 40px 90px -40px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.04);
}
.jvl .node-ring {
  border: 1px solid rgba(247,223,30,.4);
  background: radial-gradient(circle at 50% 30%, rgba(247,223,30,.14), rgba(247,223,30,0) 70%), #0c0c0e;
}
`;

export default function LandingPage() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const rise = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div className="jvl relative min-h-screen w-full">
      <style>{STYLES}</style>

      {/* ===== ANIMATED BACKGROUND ===== */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 gridlines" />
        <div
          className="absolute -top-40 left-1/2 h-[620px] w-[620px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(247,223,30,.16), transparent 62%)", filter: "blur(20px)" }}
        />
        <div
          className="absolute bottom-[-180px] right-[-120px] h-[520px] w-[520px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(247,223,30,.09), transparent 65%)", filter: "blur(30px)" }}
        />
        {TOKENS.map((tok, i) => (
          <motion.span
            key={i}
            className="mono absolute select-none text-[#f7df1e]/[0.13]"
            style={{ left: tok.x, top: tok.y, fontSize: `${tok.s * 1.4}rem` }}
            animate={reduce ? {} : { y: [0, -22, 0], opacity: [0.4, 0.25, 0.5] }}
            transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          >
            {tok.t}
          </motion.span>
        ))}
        <div className="absolute inset-0 grain" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, transparent 60%, var(--bg) 98%)" }}
        />
      </div>

      {/* ===== CONTENT ===== */}
      <div className="relative z-10">
        {/* NAV */}
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#f7df1e] text-[#0a0a0b]">
              <Code2 size={20} strokeWidth={2.5} />
            </div>
            <span className="display text-lg font-bold">
              JS Visual<span className="text-js"> Lab</span>
            </span>
          </div>
          <div className="hidden items-center gap-8 text-sm text-[#97978d] md:flex">
            <a href="#features" className="transition-colors hover:text-[#f6f6f1]">Features</a>
            <a href="#path" className="transition-colors hover:text-[#f6f6f1]">Curriculum</a>
            <a href="#start" className="transition-colors hover:text-[#f6f6f1]">Get started</a>
          </div>
          <Link to="/introduction" className="btn-primary rounded-lg px-4 py-2 text-sm">Launch the Lab</Link>
        </nav>

        {/* HERO */}
        <header className="mx-auto max-w-6xl px-6 pb-10 pt-14 md:pt-24">
          <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-3xl text-center">
            <motion.div variants={rise} className="mb-7 inline-flex items-center gap-2 rounded-full pill px-3.5 py-1.5">
              <Sparkles size={14} className="text-js" />
              <span className="mono text-xs tracking-wide text-[#f6f6f1]/80">Interactive JavaScript, visualized</span>
            </motion.div>

            <motion.h1 variants={rise} className="display text-[2.7rem] font-extrabold leading-[1.02] sm:text-6xl md:text-7xl">
              Stop reading JavaScript.
              <br />
              <span className="grad-text">Watch it run.</span>
            </motion.h1>

            <motion.p variants={rise} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#97978d] sm:text-lg">
              A hands-on lab where variables become boxes, loops play frame by frame, and the language's
              strangest gotchas finally make sense — because you can see them happen.
            </motion.p>

            <motion.div variants={rise} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#path" className="btn-primary flex items-center gap-2 rounded-xl px-6 py-3.5 text-[15px]">
                Start learning <ArrowRight size={18} />
              </a>
              <a href="#features" className="btn-ghost flex items-center gap-2 rounded-xl px-6 py-3.5 text-[15px]">
                <Play size={16} className="text-js" /> See the gauntlet
              </a>
            </motion.div>

            <motion.div variants={rise} className="mono mt-8 flex items-center justify-center gap-x-6 gap-y-2 text-xs text-[#97978d] flex-wrap">
              <span>7 modules</span>
              <span className="text-[#f7df1e]/40">/</span>
              <span>15+ live gotchas</span>
              <span className="text-[#f7df1e]/40">/</span>
              <span>100% in-browser</span>
            </motion.div>
          </motion.div>

          {/* Hero terminal — the 0.1 + 0.2 gotcha */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="terminal mx-auto mt-14 max-w-2xl rounded-2xl p-1.5"
          >
            <div className="flex items-center gap-2 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="mono ml-3 text-xs text-[#97978d]">console — js-visual-lab</span>
            </div>
            <div className="mono space-y-2.5 rounded-xl bg-[#0a0a0b]/60 p-5 text-sm leading-relaxed">
              <p><span className="text-js">&gt;</span> <span className="text-[#f6f6f1]">0.1 + 0.2</span></p>
              <p className="text-[#97978d]">
                <span className="text-[#28c840]">&lt;</span>{" "}
                <span className="rounded bg-[#f7df1e]/12 px-1.5 py-0.5 text-js">0.30000000000000004</span>
              </p>
              <p><span className="text-js">&gt;</span> <span className="text-[#f6f6f1]">0.1 + 0.2 === 0.3</span></p>
              <p className="text-[#97978d]"><span className="text-[#28c840]">&lt;</span> <span className="text-[#ff7a7a]">false</span> <span className="text-[#5a5a52]">// wait, what?</span></p>
            </div>
          </motion.div>
        </header>

        {/* FEATURES */}
        <section id="features" className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 max-w-2xl">
            <p className="mono mb-3 text-xs uppercase tracking-[0.2em] text-js">// what's inside</p>
            <h2 className="display text-3xl font-bold sm:text-4xl md:text-5xl">
              Concepts you can <span className="text-js">poke at.</span>
            </h2>
            <p className="mt-4 text-[#97978d]">
              Every topic ships with one signature simulation. No videos, no walls of text — just
              interactive labs you drive yourself.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.title} variants={rise} className="card group p-6">
                  <div className="mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-[#f7df1e]/10 text-js ring-1 ring-[#f7df1e]/20 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <p className="mono mb-1.5 text-[11px] uppercase tracking-widest text-[#f7df1e]/70">{f.tag}</p>
                  <h3 className="display mb-2 text-xl font-semibold">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-[#97978d]">{f.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* LEARNING PATH */}
        <section id="path" className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-16 text-center">
            <p className="mono mb-3 text-xs uppercase tracking-[0.2em] text-js">// the path</p>
            <h2 className="display text-3xl font-bold sm:text-4xl md:text-5xl">
              Seven steps, zero to fluent.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#97978d]">
              A guided route through the language — each stop unlocks the next.
            </p>
          </div>

          <div className="relative">
            {/* connector line */}
            <div className="absolute left-[27px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-[#f7df1e]/50 via-[#f7df1e]/20 to-transparent md:block" />
            <motion.ol
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="space-y-4"
            >
              {PATH.map((step) => {
                const content = (
                  <>
                    <div className="node-ring mono grid h-14 w-14 shrink-0 place-items-center rounded-full text-sm font-bold text-js">
                      {step.n}
                    </div>
                    <div className="flex-1">
                      <h3 className="display text-lg font-semibold sm:text-xl">{step.title}</h3>
                      <p className="mt-0.5 text-sm text-[#97978d]">{step.blurb}</p>
                    </div>
                    <ArrowRight size={18} className="hidden shrink-0 text-[#f7df1e]/50 sm:block" />
                  </>
                );

                return (
                  <motion.li key={step.n} variants={rise}>
                    {step.to ? (
                      <Link to={step.to} className="card flex items-center gap-5 p-5 md:p-6">
                        {content}
                      </Link>
                    ) : (
                      <div className="card flex items-center gap-5 p-5 opacity-60 md:p-6">
                        {content}
                      </div>
                    )}
                  </motion.li>
                );
              })}
            </motion.ol>
          </div>
        </section>

        {/* FINAL CTA */}
        <section id="start" className="mx-auto max-w-6xl px-6 pb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-[#f7df1e]/25 px-8 py-16 text-center"
            style={{ background: "radial-gradient(ellipse at 50% -20%, rgba(247,223,30,.16), transparent 60%), #0d0d0f" }}
          >
            <div className="absolute inset-0 gridlines opacity-60" />
            <div className="relative">
              <h2 className="display mx-auto max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">
                Ready to <span className="grad-text">see the code think?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[#97978d]">
                Open the lab and run your first visualization in seconds. No setup, no sign-up.
              </p>
              <Link to="/introduction" className="btn-primary mt-9 inline-flex items-center gap-2 rounded-xl px-7 py-4 text-base">
                Launch JS Visual Lab <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#f6f6f1]/8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#97978d] sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 place-items-center rounded-md bg-[#f7df1e] text-[#0a0a0b]">
                <Code2 size={15} strokeWidth={2.5} />
              </div>
              <span className="display font-semibold text-[#f6f6f1]">JS Visual Lab</span>
            </div>
            <p className="mono text-xs">Built for the love of <span className="text-js">console.log</span></p>
          </div>
        </footer>
      </div>
    </div>
  );
}
