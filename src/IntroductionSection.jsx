import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronDown,
  Globe,
  Server,
  Monitor,
  Cpu,
  Zap,
  ShieldAlert,
  Clock,
  Code2,
  MousePointerClick,
  Puzzle,
  ArrowRight,
  ArrowDown,
  Sparkles,
  Swords,
  Wrench,
  X,
  Check,
} from "lucide-react";

/**
 * Introduction — "Why JavaScript Exists: A Ten-Day Language That Ate The Web"
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * A scroll-driven documentary built from the Lecture 01 notes. Self-contained:
 * fonts, theme tokens and helper classes inject via a scoped <style> tag.
 */

/* --------------------------------- data ---------------------------------- */

const EVOLUTION = [
  { year: "1991", label: "Static document", note: "Text only. A page you could read — and nothing else.", live: false },
  { year: "1993", label: "Images arrive", note: "Prettier, but still a poster on a wall. It can't respond to you.", live: false },
  { year: "1994", label: "Forms", note: "You can type — but a typo travels to a distant server and back just to say “wrong.”", live: false },
  { year: "1995", label: "JavaScript", note: "The page comes alive. It reacts the instant you click, right there.", live: true },
];

const TEN_DAYS = [
  { day: "Brief", title: "Netscape needs glue", text: "The web feels dead. Netscape wants a small, friendly language web designers can use to make pages react — and they want it fast." },
  { day: "Day 1", title: "Enter Brendan Eich", text: "Eich is hired. The original plan: drop the elegant language Scheme into the browser." },
  { day: "Pivot", title: "Build something new", text: "Plans change. Instead of borrowing Scheme, he's told to invent a brand-new language from scratch." },
  { day: "~10 days", title: "The prototype", text: "Working in a frantic sprint, Eich writes the first prototype in roughly ten days, in May 1995." },
  { day: "Disguise", title: "Make it look like Java", text: "Marketing demands the newcomer resemble Java to ride its fame — Eich's orders: build Java's “silly little brother.”" },
  { day: "Name", title: "“JavaScript”", text: "It's named JavaScript purely for marketing. The two languages are about as related as “car” and “carpet.”" },
];

const COMPARE = [
  { dim: "Nature", java: "Powerful, fast, full-featured", js: "Light, simple, forgiving" },
  { dim: "Author", java: "Professional programmers", js: "Web designers" },
  { dim: "Home", java: "A sealed box (the applet)", js: "Woven into the page itself" },
  { dim: "The page", java: "Couldn't easily touch it", js: "Touches any button or element" },
  { dim: "Startup", java: "A plugin + slow boot", js: "Built in, runs instantly" },
  { dim: "Today", java: "Removed ~2015–2017", js: "The language of the web" },
];

const WON = [
  { icon: Zap, title: "No plugin, no waiting", text: "JavaScript was already inside every browser and ran instantly. Java needed a plugin that booted slowly on every page." },
  { icon: ShieldAlert, title: "Security", text: "The Java plugin became a notorious source of holes, and browser makers fenced it off harder and harder." },
  { icon: Cpu, title: "It caught up", text: "From around 2011, fast JS engines and native graphics erased Java's speed and visual advantages." },
  { icon: Code2, title: "It lived in the page", text: "Java sat in a box; JavaScript was woven into the document — exactly the right shape for fluid, modern pages." },
];

/* ------------------------------- primitives ------------------------------- */

function Reveal({ children, delay = 0, y = 26, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Kicker({ act, children }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="kicker">ACT {act}</span>
      <span className="h-px flex-1 max-w-[60px] bg-[var(--js)]/40" />
      <span className="mono text-[11px] uppercase tracking-[0.25em] text-[var(--muted)]">{children}</span>
    </div>
  );
}

/* ---------------------------------- hero ---------------------------------- */

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <header ref={ref} className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <motion.div style={{ y, opacity }} className="relative z-10 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="kicker mb-6"
        >
          A documentary in code · est. May 1995
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="display text-[3rem] font-light leading-[0.98] tracking-tight sm:text-7xl md:text-[5.5rem]"
        >
          Why JavaScript
          <br />
          <span className="italic text-[var(--js)]">exists.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
        >
          A language built in ten days, dismissed as a “silly little brother” — that quietly went on to
          eat the entire web. This is that story.
        </motion.p>
      </motion.div>

      <motion.div
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-[var(--muted)]"
      >
        <span className="mono text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown size={18} />
      </motion.div>
    </header>
  );
}

/* ----------------------------- act i — born dead -------------------------- */

function BornDead() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-28">
      <Kicker act="I">The web was born dead</Kicker>
      <Reveal>
        <h2 className="display text-3xl font-light leading-tight sm:text-5xl">
          In the early 90s, a web page was a <span className="text-[var(--steel)]">document</span> —
          and documents don't talk back.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-[var(--muted)] leading-relaxed">
          It could show text and images. That was essentially all. If you mistyped in a form, the page
          couldn't tell you on the spot. Your data had to travel all the way to a distant server and wait
          for a reply just to say “that's wrong, try again.”
        </p>
      </Reveal>

      <Reveal delay={0.15} className="mt-12">
        <div className="panel p-6">
          <p className="mono mb-5 text-xs uppercase tracking-widest text-[var(--steel)]">The old way · a round trip to say “no”</p>
          <div className="relative h-10 rounded-full bg-white/5">
            <div className="absolute inset-y-0 left-3 flex items-center mono text-xs text-[var(--muted)]">You</div>
            <div className="absolute inset-y-0 right-3 flex items-center mono text-xs text-[var(--muted)]">Server</div>
            <motion.div
              className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[var(--steel)]"
              initial={{ left: "8%" }}
              whileInView={{ left: ["8%", "88%", "8%"] }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 3.2, times: [0, 0.5, 1], ease: "easeInOut" }}
            />
          </div>
          <p className="mono mt-3 text-xs text-[var(--danger)]">✗ seconds later: “invalid input.”</p>

          <p className="mono mb-3 mt-8 text-xs uppercase tracking-widest text-[var(--js)]">The JavaScript way · instant, in the page</p>
          <div className="relative h-10 rounded-full bg-white/5">
            <div className="absolute inset-y-0 left-3 flex items-center mono text-xs text-[var(--muted)]">You</div>
            <motion.div
              className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[var(--js)]"
              initial={{ left: "8%", scale: 1 }}
              whileInView={{ left: "8%", scale: [1, 1.8, 1] }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            />
          </div>
          <p className="mono mt-3 text-xs text-[var(--js)]">✓ checked the moment you typed.</p>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------- act ii — browser evolution -------------------- */

function BrowserEvolution() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-28">
      <Kicker act="II">The browser, evolving</Kicker>
      <Reveal>
        <h2 className="display mb-12 text-3xl font-light leading-tight sm:text-5xl">
          From a page you <span className="text-[var(--steel)]">read</span> to a page you{" "}
          <span className="text-[var(--js)]">use.</span>
        </h2>
      </Reveal>

      <div className="relative">
        <div className="absolute left-0 right-0 top-[26px] hidden h-px bg-gradient-to-r from-[var(--steel)]/30 via-[var(--js)]/40 to-[var(--js)] md:block" />
        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {EVOLUTION.map((s) => (
            <motion.div
              key={s.year}
              variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={`browser-frame ${s.live ? "is-live" : ""}`}>
                <div className="browser-bar">
                  <span /><span /><span />
                </div>
                <div className="browser-body mono">
                  {s.live ? (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="rounded-md bg-[var(--js)] px-3 py-1.5 text-xs font-bold text-black"
                    >
                      Click me ✓
                    </motion.div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-20 rounded bg-white/15" />
                      <div className="h-1.5 w-14 rounded bg-white/10" />
                      {s.label === "Images arrive" && <div className="mt-1 h-6 w-12 rounded bg-[var(--steel)]/30" />}
                    </div>
                  )}
                </div>
              </div>
              <p className={`mono mt-4 text-xs ${s.live ? "text-[var(--js)]" : "text-[var(--steel)]"}`}>{s.year}</p>
              <h3 className="mt-1 text-base font-semibold">{s.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{s.note}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------- act iii — enter sun ------------------------ */

function EnterSun() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-28">
      <Kicker act="III">Enter Sun &amp; Java</Kicker>
      <Reveal>
        <h2 className="display text-3xl font-light leading-tight sm:text-5xl">
          A giant called Sun had a language with a <span className="text-[var(--steel)]">superpower.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 text-[var(--muted)] leading-relaxed">
          Java's promise was “write once, run anywhere” — the same program running on Windows, Mac, or Linux
          inside the Java Virtual Machine. For a web full of every kind of computer, it sounded perfect. So in
          1995, Sun — the internet's primary “arms dealer” — and Netscape joined forces to put Java in the browser.
        </p>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { icon: Globe, t: "Write once, run anywhere", d: "One program, every operating system, via the JVM." },
          { icon: Server, t: "The arms dealer", d: "Sun sold the powerful machines that ran the early internet." },
          { icon: Swords, t: "An alliance", d: "1995: the biggest browser + the biggest server company team up." },
        ].map((c) => (
          <div key={c.t} className="card p-5">
            <c.icon size={20} className="mb-3 text-[var(--steel)]" />
            <h3 className="text-sm font-semibold">{c.t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{c.d}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/* ------------------- act iv — battle: browser vs operating system --------- */

function BrowserVsOS() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [play, setPlay] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (inView && play === 0) setPlay(1);
  }, [inView, play]);

  const apps = ["📊", "🎮", "📝", "✉️", "🎵"];

  return (
    <section ref={ref} className="mx-auto max-w-4xl px-6 py-28">
      <Kicker act="IV">The secret war</Kicker>
      <Reveal>
        <h2 className="display text-3xl font-light leading-tight sm:text-5xl">
          Browser <span className="text-[var(--muted)]">vs</span> Operating System.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-[var(--muted)] leading-relaxed">
          Both Sun and Netscape had one enemy: Microsoft. If all software ran inside the browser, the operating
          system wouldn't matter — Windows would become, as one history put it, “a particularly expensive way to
          switch the computer on.” Watch the territory shift.
        </p>
      </Reveal>

      <Reveal delay={0.15} className="mt-12">
        <div className="panel overflow-hidden p-6">
          <div className="mb-4 flex items-center justify-between mono text-xs">
            <span className="flex items-center gap-2 text-[var(--js)]"><Globe size={15} /> The Browser</span>
            <span className="flex items-center gap-2 text-[var(--steel)]">The OS (Windows) <Monitor size={15} /></span>
          </div>

          <div className="relative h-16 overflow-hidden rounded-xl bg-[var(--steel)]/15">
            <motion.div
              key={play}
              className="absolute inset-y-0 left-0 flex items-center justify-start rounded-xl bg-gradient-to-r from-[var(--js)] to-[var(--js)]/70 pl-4"
              initial={{ width: "50%" }}
              animate={{ width: play > 0 ? "84%" : "40%" }}
              transition={{ duration: reduce ? 0 : 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <span className="mono text-xs font-bold text-black/70">software lives here →</span>
            </motion.div>

            {/* apps migrating from OS to browser */}
            {apps.map((a, i) => (
              <motion.span
                key={`${a}-${play}`}
                className="absolute top-1/2 -translate-y-1/2 text-lg"
                initial={{ left: "72%", opacity: 0.4 }}
                animate={{ left: play > 0 ? `${25 + i * 12}%` : "72%", opacity: play > 0 ? 1 : 0.4 }}
                transition={{ duration: reduce ? 0 : 1.4, delay: 0.4 + i * 0.12, ease: "easeInOut" }}
              >
                {a}
              </motion.span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="mono text-xs text-[var(--muted)]">
              {play > 0 ? "If the browser is the new ground, who pays extra for Windows?" : "An even standoff… for now."}
            </p>
            <button onClick={() => setPlay((p) => p + 1)} className="replay-btn mono">
              ↻ Replay
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------- act v — why a second language -------------------- */

function SecondLanguage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28">
      <Kicker act="V">Why a second language?</Kicker>
      <Reveal>
        <h2 className="display text-3xl font-light leading-tight sm:text-5xl">
          Java could do the heavy lifting. It was hopeless at the <span className="text-[var(--js)]">glue.</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="card h-full p-6">
            <div className="mb-3 flex items-center gap-2 text-[var(--steel)]"><Cpu size={18} /><span className="mono text-xs uppercase tracking-widest">The heavy lifting</span></div>
            <p className="text-[var(--muted)] leading-relaxed">
              Big, self-contained programs in a box on the page — a chart tool, a small game. Java's territory,
              written by professional programmers.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card h-full p-6" style={{ borderColor: "rgba(247,223,30,.35)" }}>
            <div className="mb-3 flex items-center gap-2 text-[var(--js)]"><Wrench size={18} /><span className="mono text-xs uppercase tracking-widest">The glue</span></div>
            <p className="text-[var(--muted)] leading-relaxed">
              Small touches that tie a page together: react to a click, check a form field, change some text.
              Simple enough for web designers to write.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="mt-8">
        <p className="mono mb-4 text-xs uppercase tracking-widest text-[var(--muted)]">Why Java couldn't be the glue</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { t: "Sealed box", d: "It ran in an applet and couldn't easily touch the page around it." },
            { t: "Too heavyweight", d: "Booting the whole Java engine to check a phone number was like starting a truck to open a garage door." },
            { t: "Too hard", d: "It was built for programmers, not the web designers who were the intended authors." },
          ].map((r, i) => (
            <div key={r.t} className="rounded-xl border border-[var(--line)] bg-white/[0.02] p-4">
              <span className="mono text-xs text-[var(--steel)]">0{i + 1}</span>
              <h4 className="mt-1 text-sm font-semibold">{r.t}</h4>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{r.d}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------- act vi — the ten-day timeline -------------------- */

function TenDays() {
  const [active, setActive] = useState(0);
  const beat = TEN_DAYS[active];

  return (
    <section className="mx-auto max-w-4xl px-6 py-28">
      <Kicker act="VI">Ten days in May</Kicker>
      <Reveal>
        <h2 className="display text-3xl font-light leading-tight sm:text-5xl">
          The <span className="text-[var(--js)]">ten-day</span> sprint that made a language.
        </h2>
        <p className="mt-3 mono text-xs text-[var(--muted)]">// a dramatized walk through the ~10-day prototype</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <div className="relative mb-10">
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-[var(--line)]" />
          <div className="relative flex justify-between gap-2 overflow-x-auto pb-2">
            {TEN_DAYS.map((b, i) => (
              <button key={b.day} onClick={() => setActive(i)} className="flex shrink-0 flex-col items-center gap-2">
                <motion.span
                  className={`grid h-4 w-4 place-items-center rounded-full border-2 transition-colors ${
                    i === active ? "border-[var(--js)] bg-[var(--js)]" : "border-[var(--muted)] bg-[var(--bg)]"
                  }`}
                  animate={i === active ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                />
                <span className={`mono text-[10px] uppercase tracking-wider ${i === active ? "text-[var(--js)]" : "text-[var(--muted)]"}`}>
                  {b.day}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="panel min-h-[150px] p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mono text-xs uppercase tracking-widest text-[var(--js)]">{beat.day}</span>
              <h3 className="display mt-2 text-2xl font-light sm:text-3xl">{beat.title}</h3>
              <p className="mt-3 max-w-2xl text-[var(--muted)] leading-relaxed">{beat.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex justify-between">
          <button onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0} className="replay-btn mono disabled:opacity-30">
            ← Prev
          </button>
          <button onClick={() => setActive((a) => Math.min(TEN_DAYS.length - 1, a + 1))} disabled={active === TEN_DAYS.length - 1} className="replay-btn mono disabled:opacity-30">
            Next →
          </button>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------- act vii — java vs javascript comparison ---------------- */

function Comparison() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28">
      <Kicker act="VII">Two languages, side by side</Kicker>
      <Reveal>
        <h2 className="display mb-3 text-3xl font-light leading-tight sm:text-5xl">
          As related as <span className="text-[var(--steel)]">“car”</span> and{" "}
          <span className="text-[var(--js)]">“carpet.”</span>
        </h2>
        <p className="mb-10 text-[var(--muted)]">Same name, borrowed for fame. Almost nothing else in common.</p>
      </Reveal>

      <div className="grid grid-cols-[1fr] gap-3">
        {/* header */}
        <div className="grid grid-cols-3 gap-3 px-1">
          <span className="mono text-xs uppercase tracking-widest text-[var(--muted)]" />
          <span className="mono text-center text-xs uppercase tracking-widest text-[var(--steel)]">Java</span>
          <span className="mono text-center text-xs uppercase tracking-widest text-[var(--js)]">JavaScript</span>
        </div>

        <motion.div
          className="grid gap-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {COMPARE.map((row) => (
            <motion.div
              key={row.dim}
              variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-3 items-stretch gap-3"
            >
              <div className="flex items-center mono text-xs text-[var(--muted)]">{row.dim}</div>
              <div className="compare-cell steel">{row.java}</div>
              <div className="compare-cell js">{row.js}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------- act viii — how the little brother won -------------- */

function HowItWon() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28">
      <Kicker act="VIII">How the little brother won</Kicker>
      <Reveal>
        <h2 className="display mb-12 text-3xl font-light leading-tight sm:text-5xl">
          Not by being better. By being <span className="text-[var(--js)]">in the right place.</span>
        </h2>
      </Reveal>

      <motion.div
        className="grid gap-4 sm:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        {WON.map((w, i) => (
          <motion.div
            key={w.title}
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="card flex gap-4 p-6"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--js)]/10 text-[var(--js)] ring-1 ring-[var(--js)]/20">
              <w.icon size={18} />
            </div>
            <div>
              <span className="mono text-xs text-[var(--muted)]">0{i + 1}</span>
              <h3 className="text-base font-semibold">{w.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{w.text}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.1} className="mt-8">
        <p className="border-l-2 border-[var(--steel)] pl-5 text-[var(--muted)]">
          Browsers dropped Java applets entirely around <span className="text-[var(--steel)]">2015–2017</span>. The
          powerful component language was evicted from the browser. The silly little glue language became the
          foundation of the modern web.
        </p>
      </Reveal>
    </section>
  );
}

/* --------------------- act ix — the modern webassembly echo --------------- */

function WasmConnection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  const node = (active, delay) => ({
    initial: { opacity: 0.25, scale: 0.96 },
    animate: inView ? { opacity: active ? 1 : 0.25, scale: active ? 1 : 0.96 } : {},
    transition: { duration: 0.5, delay },
  });

  return (
    <section ref={ref} className="mx-auto max-w-4xl px-6 py-28">
      <Kicker act="IX">The same story, today</Kicker>
      <Reveal>
        <h2 className="display text-3xl font-light leading-tight sm:text-5xl">
          The heavyweight keeps changing. The <span className="text-[var(--js)]">glue</span> never does.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-[var(--muted)] leading-relaxed">
          WebAssembly now lets C++ and Rust run in the browser at near-native speed — Java all over again. Yet for
          all its power, it still cannot touch the page. To change a button or react to a click, it must call out
          to JavaScript.
        </p>
      </Reveal>

      <Reveal delay={0.15} className="mt-12">
        <div className="panel flex flex-col items-stretch gap-3 p-6 md:flex-row md:items-center">
          <motion.div {...node(true, 0.1)} className="wasm-node">
            <Cpu size={18} className="text-[var(--steel)]" />
            <span>C++ / Rust → WebAssembly</span>
            <span className="mono text-[10px] text-[var(--muted)]">near-native speed</span>
          </motion.div>

          <div className="flex flex-col items-center px-2">
            <ArrowRight className="hidden text-[var(--danger)] md:block" size={20} />
            <ArrowDown className="text-[var(--danger)] md:hidden" size={20} />
            <span className="mono text-[10px] text-[var(--danger)]">can't touch the page</span>
          </div>

          <motion.div {...node(true, 0.5)} className="wasm-node" style={{ borderColor: "rgba(247,223,30,.4)" }}>
            <Puzzle size={18} className="text-[var(--js)]" />
            <span>JavaScript</span>
            <span className="mono text-[10px] text-[var(--js)]">the glue</span>
          </motion.div>

          <div className="flex flex-col items-center px-2">
            <ArrowRight className="hidden text-[var(--js)] md:block" size={20} />
            <ArrowDown className="text-[var(--js)] md:hidden" size={20} />
          </div>

          <motion.div
            {...node(true, 0.9)}
            className="wasm-node"
            animate={inView ? { opacity: 1, scale: 1, boxShadow: ["0 0 0 1px rgba(247,223,30,.3)", "0 0 24px 2px rgba(247,223,30,.5)", "0 0 0 1px rgba(247,223,30,.3)"] } : {}}
            transition={{ duration: 1.2, delay: 1.1, repeat: Infinity, repeatDelay: 1 }}
          >
            <MousePointerClick size={18} className="text-[var(--js)]" />
            <span>The page (DOM)</span>
            <span className="mono text-[10px] text-[var(--muted)]">a button lights up</span>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------ act x — takeaway -------------------------- */

function Takeaway() {
  return (
    <section className="relative overflow-hidden px-6 py-36 text-center">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(247,223,30,.1), transparent 70%)" }} />
      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <Sparkles className="mx-auto mb-6 text-[var(--js)]" size={26} />
          <h2 className="display text-3xl font-light leading-[1.15] sm:text-5xl">
            Those other languages own the computer.
            <br />
            <span className="text-[var(--js)] italic">JavaScript owns the browser tab</span> — and the browser
            turned out to be a very big room.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-xl text-[var(--muted)] leading-relaxed">
            It didn't win by being the most powerful. It won by being woven into the page, already there, ready to
            run. And that's the language you start learning now.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <Link to="/variables" className="cta-btn mono mt-10 inline-flex items-center gap-2">
            Next: Variables <ArrowRight size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- shell ---------------------------------- */

export default function IntroductionSection() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div className="intro relative w-full">
      <style>{STYLES}</style>

      {/* scroll progress */}
      <motion.div className="intro-progress" style={{ scaleX }} />

      {/* atmosphere */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 intro-grain" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(247,223,30,.08), transparent 65%)", filter: "blur(30px)" }} />
      </div>

      <div className="relative z-10">
        <Hero />
        <BornDead />
        <BrowserEvolution />
        <EnterSun />
        <BrowserVsOS />
        <SecondLanguage />
        <TenDays />
        <Comparison />
        <HowItWon />
        <WasmConnection />
        <Takeaway />
      </div>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

.intro {
  --bg: #08080a; --bg2: #0e0e12; --ink: #f4f1ea; --muted: #8d8b83;
  --js: #f7df1e; --steel: #8aa6cc; --danger: #ff6b6b; --line: rgba(244,241,234,.1);
  background: var(--bg);
  color: var(--ink);
  font-family: 'Outfit', sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
.intro .display { font-family: 'Fraunces', serif; letter-spacing: -0.015em; }
.intro .mono { font-family: 'JetBrains Mono', monospace; }

.intro .kicker {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase;
  color: var(--js);
}

// .intro .intro-progress {
//   position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 60;
//   background: linear-gradient(90deg, var(--steel), var(--js));
//   transform-origin: 0%;
// }

.intro .intro-grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: soft-light; opacity: 0.05;
}

.intro .panel {
  background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012));
  border: 1px solid var(--line);
  border-radius: 18px;
}
.intro .card {
  background: linear-gradient(165deg, rgba(255,255,255,.045), rgba(255,255,255,.01));
  border: 1px solid var(--line);
  border-radius: 16px;
  transition: border-color .25s ease, transform .25s ease;
}
.intro .card:hover { transform: translateY(-3px); border-color: rgba(247,223,30,.3); }

.intro .browser-frame {
  border: 1px solid var(--line); border-radius: 12px; overflow: hidden;
  background: var(--bg2); transition: box-shadow .3s ease, border-color .3s ease;
}
.intro .browser-frame.is-live { border-color: rgba(247,223,30,.5); box-shadow: 0 16px 40px -20px rgba(247,223,30,.4); }
.intro .browser-bar { display: flex; gap: 5px; padding: 9px 11px; background: rgba(255,255,255,.03); border-bottom: 1px solid var(--line); }
.intro .browser-bar span { width: 7px; height: 7px; border-radius: 999px; background: rgba(244,241,234,.2); }
.intro .browser-body { display: grid; place-items: center; height: 78px; }

.intro .compare-cell {
  display: flex; align-items: center; justify-content: center; text-align: center;
  border-radius: 12px; padding: 14px 12px; font-size: 13px; line-height: 1.35;
}
.intro .compare-cell.steel { background: rgba(138,166,204,.08); border: 1px solid rgba(138,166,204,.2); color: #c4d2e6; }
.intro .compare-cell.js { background: rgba(247,223,30,.08); border: 1px solid rgba(247,223,30,.3); color: #f6efc4; }

.intro .wasm-node {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center;
  border: 1px solid var(--line); border-radius: 14px; padding: 16px 12px;
  background: rgba(255,255,255,.02); font-size: 13px; font-weight: 500;
}

.intro .replay-btn {
  font-size: 12px; color: var(--muted);
  border: 1px solid var(--line); background: rgba(255,255,255,.02);
  padding: 6px 12px; border-radius: 8px; transition: all .15s ease;
}
.intro .replay-btn:hover:not(:disabled) { border-color: rgba(247,223,30,.5); color: var(--ink); }

.intro .cta-btn {
  background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 14px;
  padding: 13px 24px; border-radius: 12px;
  box-shadow: 0 14px 40px -14px rgba(247,223,30,.7);
  transition: transform .2s ease, box-shadow .2s ease;
}
.intro .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 22px 50px -14px rgba(247,223,30,.85); }
`;
