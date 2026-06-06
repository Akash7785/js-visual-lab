import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitBranch,
  ArrowRight,
  Check,
  X,
  StepForward,
  RotateCcw,
  Sparkles,
  ChevronDown,
  Zap,
  ShieldCheck,
  Tag,
  LogIn,
} from "lucide-react";

/**
 * Conditional Statements — interactive lesson section
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * Matches the exact architecture, design language, and educational
 * philosophy of the DataTypes section (Lesson 03).
 */

/* ----------------------------- code highlighter --------------------------- */

function renderLine(line) {
  const re =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|if|else|for|while|function|return|typeof|new)\b|\b(true|false|null|undefined|NaN|Infinity)\b|\b(\d+\.?\d*n?)\b/g;
  const out = [];
  let last = 0, m, k = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    let cls = "";
    if (m[1]) cls = "c-com";
    else if (m[2]) cls = "c-str";
    else if (m[3]) cls = "c-kw";
    else if (m[4]) cls = "c-lit";
    else if (m[5]) cls = "c-num";
    out.push(<span key={k++} className={cls}>{m[0]}</span>);
    last = re.lastIndex;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

function Code({ code, activeLine, numbered = true }) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <pre className="cs code mono">
      <code>
        {lines.map((ln, i) => (
          <div key={i} className={`code-line ${activeLine === i + 1 ? "is-active" : ""}`}>
            {numbered && <span className="ln">{String(i + 1).padStart(2, " ")}</span>}
            <span className="lc">{renderLine(ln)}</span>
          </div>
        ))}
      </code>
    </pre>
  );
}

/* ------------------------------- primitives ------------------------------- */

function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Step({ n, kicker, title, lead, children }) {
  return (
    <section className="cs mx-auto max-w-4xl px-6 py-16">
      <Reveal>
        <div className="mb-3 flex items-center gap-3">
          <span className="step-num mono">{n}</span>
          <span className="mono text-[11px] uppercase tracking-[0.25em] text-[var(--muted)]">{kicker}</span>
        </div>
        <h2 className="display text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
        {lead && <p className="mt-3 max-w-2xl text-[var(--muted)] leading-relaxed">{lead}</p>}
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/* --------------------------------- hero ----------------------------------- */

function Hero() {
  return (
    <header className="relative mx-auto max-w-4xl px-6 pb-6 pt-24 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <span className="mono mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--js)]/30 bg-[var(--js)]/5 px-3.5 py-1.5 text-xs text-[var(--ink)]/80">
          <GitBranch size={14} className="text-[var(--js)]" /> Lesson 04 · Conditional Statements
        </span>
        <h1 className="display text-5xl font-extrabold leading-[1.02] sm:text-6xl">
          How JavaScript <span className="text-[var(--js)]">makes decisions.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[var(--muted)] leading-relaxed sm:text-lg">
          Every program eventually reaches a fork in the road. Conditional statements are
          how JavaScript chooses which path to take — and understanding them unlocks the
          logic behind every app ever written.
        </p>
      </motion.div>
    </header>
  );
}

/* ----------------------- step 1 — why decisions exist --------------------- */

const SCENARIOS = [
  {
    id: "login",
    icon: LogIn,
    label: "Login gate",
    condition: "isPasswordCorrect === true",
    yes: "Grant access to dashboard",
    no: "Show error message",
    color: "#9cff8b",
  },
  {
    id: "rating",
    icon: ShieldCheck,
    label: "Age rating",
    condition: "age >= 18",
    yes: "Show adult content",
    no: "Show age-restricted page",
    color: "#c79bff",
  },
  {
    id: "discount",
    icon: Tag,
    label: "Promo code",
    condition: 'couponCode === "SAVE20"',
    yes: "Apply 20% discount",
    no: "Charge full price",
    color: "#5ad1ff",
  },
];

function WhyDecisions() {
  const [active, setActive] = useState("login");
  const cur = SCENARIOS.find((s) => s.id === active);

  return (
    <div className="panel p-6">
      <p className="mono mb-5 text-xs text-[var(--muted)]">every program has moments where it must choose — tap a scenario</p>
      <div className="mb-6 flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`chip mono ${active === s.id ? "active" : ""}`}
            style={active === s.id ? { borderColor: s.color, color: s.color } : {}}
          >
            {s.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <div className="rounded-xl border border-[var(--line)] bg-black/30 p-5">
            <div className="flex flex-col items-center gap-4 text-center">
              <div
                className="rounded-xl border p-3"
                style={{ borderColor: `${cur.color}40`, background: `${cur.color}10` }}
              >
                <cur.icon size={22} style={{ color: cur.color }} />
              </div>
              <div className="rounded-lg border border-[var(--js)]/30 bg-[var(--js)]/5 px-5 py-3">
                <span className="mono text-sm" style={{ color: cur.color }}>if ( {cur.condition} )</span>
              </div>
              <ChevronDown size={18} className="text-[var(--muted)]" />
              <div className="grid w-full gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--ok)]/30 bg-[var(--ok)]/5 px-4 py-3">
                  <p className="mono text-[10px] uppercase tracking-widest text-[var(--ok)] mb-1">TRUE</p>
                  <p className="text-sm text-[var(--ink)]">{cur.yes}</p>
                </div>
                <div className="rounded-lg border border-[var(--err)]/30 bg-[var(--err)]/5 px-4 py-3">
                  <p className="mono text-[10px] uppercase tracking-widest text-[var(--err)] mb-1">FALSE</p>
                  <p className="text-sm text-[var(--ink)]">{cur.no}</p>
                </div>
              </div>
            </div>
          </div>
          <p className="mono mt-4 text-xs text-[var(--muted)]">
            Without conditionals, every user gets the same result regardless of their data. Decisions make programs personal.
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ----------------------- step 2 — fork in the road ------------------------ */

function ForkInTheRoad() {
  const [state, setState] = useState("idle"); // idle | true | false

  return (
    <div className="panel p-6">
      <p className="mono mb-5 text-xs text-[var(--muted)]">tap a path to see how execution flows</p>

      <div className="flex flex-col items-center gap-0">
        {/* condition box */}
        <motion.div
          className="relative z-10 rounded-xl border px-8 py-4 text-center"
          style={{
            borderColor: state === "idle" ? "rgba(247,223,30,0.4)" : state === "true" ? "rgba(156,255,139,0.6)" : "rgba(255,122,122,0.6)",
            background: state === "idle" ? "rgba(247,223,30,0.06)" : state === "true" ? "rgba(156,255,139,0.06)" : "rgba(255,122,122,0.06)",
          }}
          animate={state !== "idle" ? { scale: [1, 1.04, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <p className="mono text-[10px] uppercase tracking-widest text-[var(--muted)] mb-1">Condition</p>
          <p className="mono text-lg font-bold text-[var(--js)]">age &gt;= 18</p>
        </motion.div>

        {/* connector line */}
        <div className="relative flex h-10 w-full items-center justify-center">
          <motion.div
            className="absolute w-0.5 bg-[var(--line)] h-full"
            animate={state !== "idle" ? { backgroundColor: state === "true" ? "rgba(156,255,139,0.5)" : "rgba(255,122,122,0.5)" } : {}}
          />
          <motion.div
            className="absolute bottom-0 h-0.5 bg-[var(--line)]"
            style={{ width: "60%" }}
          />
        </div>

        {/* two branches */}
        <div className="grid w-full grid-cols-2 gap-4 relative">
          {/* horizontal connector */}
          <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-[var(--line)]" />

          {/* TRUE branch */}
          <div className="flex flex-col items-center gap-0">
            <div className="h-8 w-0.5 bg-[var(--line)]" />
            <motion.button
              onClick={() => setState(state === "true" ? "idle" : "true")}
              className="rounded-xl border px-6 py-3 text-center w-full transition-all"
              style={{
                borderColor: state === "true" ? "rgba(156,255,139,0.7)" : "rgba(156,255,139,0.25)",
                background: state === "true" ? "rgba(156,255,139,0.1)" : "rgba(156,255,139,0.03)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <p className="mono text-[10px] uppercase tracking-widest mb-1" style={{ color: "#9cff8b" }}>TRUE</p>
              <p className="mono text-sm text-[var(--ink)]">execute the block</p>
            </motion.button>
            <AnimatePresence>
              {state === "true" && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden w-full mt-3"
                >
                  <div className="rounded-xl border border-[var(--ok)]/30 bg-[var(--ok)]/5 px-4 py-3 text-center">
                    <Zap size={16} className="mx-auto mb-1" style={{ color: "#9cff8b" }} />
                    <p className="mono text-xs" style={{ color: "#9cff8b" }}>console.log("Adult")</p>
                  </div>
                  <div className="mt-2 rounded-lg border border-[var(--ok)]/20 px-3 py-2">
                    <p className="mono text-[11px] text-[var(--muted)]">✓ Code inside <span className="text-[var(--ink)]">&#123; &#125;</span> runs. The else block is skipped entirely.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* FALSE branch */}
          <div className="flex flex-col items-center gap-0">
            <div className="h-8 w-0.5 bg-[var(--line)]" />
            <motion.button
              onClick={() => setState(state === "false" ? "idle" : "false")}
              className="rounded-xl border px-6 py-3 text-center w-full transition-all"
              style={{
                borderColor: state === "false" ? "rgba(255,122,122,0.7)" : "rgba(255,122,122,0.25)",
                background: state === "false" ? "rgba(255,122,122,0.1)" : "rgba(255,122,122,0.03)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <p className="mono text-[10px] uppercase tracking-widest mb-1 text-[var(--err)]">FALSE</p>
              <p className="mono text-sm text-[var(--ink)]">skip the block</p>
            </motion.button>
            <AnimatePresence>
              {state === "false" && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden w-full mt-3"
                >
                  <div className="rounded-xl border border-[var(--err)]/30 bg-[var(--err)]/5 px-4 py-3 text-center">
                    <X size={16} className="mx-auto mb-1 text-[var(--err)]" />
                    <p className="mono text-xs text-[var(--err)]">block skipped</p>
                  </div>
                  <div className="mt-2 rounded-lg border border-[var(--err)]/20 px-3 py-2">
                    <p className="mono text-[11px] text-[var(--muted)]">→ Execution jumps past the <span className="text-[var(--ink)]">&#123; &#125;</span> block. Nothing inside runs.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------- step 3 — if statement simulator ------------------ */

function IfSimulator() {
  const [age, setAge] = useState(20);
  const result = age >= 18;

  const code = `let age = ${age};\n\nif (age >= 18) {\n  console.log("Access granted");\n}`;

  return (
    <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div className="panel p-6 flex flex-col gap-5">
        <div>
          <label className="mono text-xs uppercase tracking-widest text-[var(--muted)] mb-2 block">age = {age}</label>
          <input
            type="range" min={0} max={40} value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="cs-slider w-full"
          />
          <div className="mono mt-1 flex justify-between text-[10px] text-[var(--muted)]">
            <span>0</span><span>40</span>
          </div>
        </div>
        <Code code={code} activeLine={result ? 4 : 3} />
      </div>

      <div className="panel p-6 flex flex-col gap-4">
        <p className="mono text-xs text-[var(--muted)] uppercase tracking-widest">Execution flow</p>

        {/* step 1: evaluate */}
        <div className="rounded-xl border border-[var(--line)] bg-black/20 p-4">
          <p className="mono text-[10px] text-[var(--muted)] mb-2">① evaluate condition</p>
          <p className="mono text-sm">
            <span className="text-[var(--js)]">{age}</span>
            <span className="text-[var(--muted)]"> &gt;= </span>
            <span className="text-[var(--js)]">18</span>
            <span className="text-[var(--muted)]"> → </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={String(result)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="font-bold"
                style={{ color: result ? "#9cff8b" : "#ff7a7a" }}
              >
                {String(result)}
              </motion.span>
            </AnimatePresence>
          </p>
        </div>

        {/* animated flow line */}
        <div className="flex flex-col items-center">
          <motion.div
            className="w-0.5 h-6 rounded-full"
            animate={{ background: result ? "rgba(156,255,139,0.6)" : "rgba(255,122,122,0.3)" }}
          />
          <motion.div
            className="rounded-full px-2 py-0.5 mono text-[10px]"
            animate={{
              background: result ? "rgba(156,255,139,0.1)" : "rgba(255,122,122,0.1)",
              borderColor: result ? "rgba(156,255,139,0.4)" : "rgba(255,122,122,0.4)",
              color: result ? "#9cff8b" : "#ff7a7a",
            }}
            style={{ border: "1px solid" }}
          >
            {result ? "ENTER BLOCK" : "SKIP BLOCK"}
          </motion.div>
          <motion.div
            className="w-0.5 h-6 rounded-full"
            animate={{ background: result ? "rgba(156,255,139,0.6)" : "rgba(255,122,122,0.3)" }}
          />
        </div>

        {/* result */}
        <AnimatePresence mode="wait">
          <motion.div
            key={String(result)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl border p-4"
            style={{
              borderColor: result ? "rgba(156,255,139,0.35)" : "rgba(255,122,122,0.35)",
              background: result ? "rgba(156,255,139,0.05)" : "rgba(255,122,122,0.05)",
            }}
          >
            {result ? (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <Check size={15} style={{ color: "#9cff8b" }} />
                  <span className="mono text-[11px] uppercase tracking-widest" style={{ color: "#9cff8b" }}>Block executes</span>
                </div>
                <p className="mono text-sm text-[var(--ink)]">&gt; "Access granted"</p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <X size={15} className="text-[var(--err)]" />
                  <span className="mono text-[11px] uppercase tracking-widest text-[var(--err)]">Block skipped</span>
                </div>
                <p className="mono text-xs text-[var(--muted)]">Nothing is logged. The program continues after the closing &#125;.</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ----------------------- step 4 — if/else simulator ----------------------- */

function IfElseSimulator() {
  const [temp, setTemp] = useState(35);
  const hot = temp > 30;

  const code = `let temperature = ${temp};\n\nif (temperature > 30) {\n  console.log("It's hot outside!");\n} else {\n  console.log("Comfortable weather.");\n}`;

  return (
    <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div className="panel p-6 flex flex-col gap-5">
        <div>
          <label className="mono text-xs uppercase tracking-widest text-[var(--muted)] mb-2 block">temperature = {temp}°C</label>
          <input
            type="range" min={10} max={45} value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="cs-slider w-full"
          />
          <div className="mono mt-1 flex justify-between text-[10px] text-[var(--muted)]">
            <span>10°C</span><span>45°C</span>
          </div>
        </div>
        <Code code={code} activeLine={hot ? 4 : 6} />
      </div>

      <div className="panel p-6 flex flex-col gap-3">
        <p className="mono text-xs text-[var(--muted)] uppercase tracking-widest mb-1">Both paths exist — exactly one runs</p>

        {/* if branch */}
        <motion.div
          className="rounded-xl border p-4 transition-all duration-300"
          animate={{
            borderColor: hot ? "rgba(156,255,139,0.5)" : "rgba(255,255,255,0.08)",
            background: hot ? "rgba(156,255,139,0.06)" : "rgba(255,255,255,0.01)",
            scale: hot ? 1.01 : 1,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <motion.div
              className="h-2 w-2 rounded-full"
              animate={{ background: hot ? "#9cff8b" : "#3a3a36" }}
            />
            <span className="mono text-xs" style={{ color: hot ? "#9cff8b" : "var(--muted)" }}>if (temperature &gt; 30)</span>
          </div>
          <p className="mono text-sm pl-4 text-[var(--ink)]">"It's hot outside!"</p>
          {hot && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mono text-[10px] mt-2 text-[var(--ok)]">
              ← executing this branch
            </motion.p>
          )}
        </motion.div>

        {/* else branch */}
        <motion.div
          className="rounded-xl border p-4 transition-all duration-300"
          animate={{
            borderColor: !hot ? "rgba(90,209,255,0.5)" : "rgba(255,255,255,0.08)",
            background: !hot ? "rgba(90,209,255,0.06)" : "rgba(255,255,255,0.01)",
            scale: !hot ? 1.01 : 1,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <motion.div
              className="h-2 w-2 rounded-full"
              animate={{ background: !hot ? "#5ad1ff" : "#3a3a36" }}
            />
            <span className="mono text-xs" style={{ color: !hot ? "#5ad1ff" : "var(--muted)" }}>else</span>
          </div>
          <p className="mono text-sm pl-4 text-[var(--ink)]">"Comfortable weather."</p>
          {!hot && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mono text-[10px] mt-2" style={{ color: "#5ad1ff" }}>
              ← executing this branch
            </motion.p>
          )}
        </motion.div>

        <div className="rounded-lg border border-[var(--line)] px-3 py-2 mt-1">
          <p className="mono text-[11px] text-[var(--muted)]">
            else catches everything the if condition missed. The two blocks are mutually exclusive — one always runs, never both.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ----------------------- step 5 — else if chain visualizer ---------------- */

const GRADE_THRESHOLDS = [
  { min: 90, label: "A", color: "#9cff8b", msg: "Excellent work!" },
  { min: 80, label: "B", color: "#f7df1e", msg: "Great job!" },
  { min: 70, label: "C", color: "#ffb86b", msg: "Good effort." },
  { min: 60, label: "D", color: "#ff8bd1", msg: "Needs improvement." },
  { label: "F", color: "#ff7a7a", msg: "Please review the material." },
];

function ElseIfVisualizer() {
  const [score, setScore] = useState(85);
  const [animKey, setAnimKey] = useState(0);

  const getGrade = (s) => {
    if (s >= 90) return 0;
    if (s >= 80) return 1;
    if (s >= 70) return 2;
    if (s >= 60) return 3;
    return 4;
  };

  const matchIdx = getGrade(score);

  const handleScore = (v) => {
    setScore(v);
    setAnimKey((k) => k + 1);
  };

  const code = `let score = ${score};

if (score >= 90) {
  // Grade A
} else if (score >= 80) {
  // Grade B
} else if (score >= 70) {
  // Grade C
} else if (score >= 60) {
  // Grade D
} else {
  // Grade F
}`;

  return (
    <div className="panel p-6">
      <p className="mono mb-5 text-xs text-[var(--muted)]">drag the score — watch javascript stop at the first true condition</p>

      <div className="mb-6">
        <label className="mono text-xs uppercase tracking-widest text-[var(--muted)] mb-2 block">score = {score}</label>
        <input
          type="range" min={0} max={100} value={score}
          onChange={(e) => handleScore(Number(e.target.value))}
          className="cs-slider w-full"
        />
        <div className="mono mt-1 flex justify-between text-[10px] text-[var(--muted)]">
          <span>0</span><span>100</span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
        <div>
          <Code code={code} activeLine={matchIdx === 0 ? 4 : matchIdx === 1 ? 6 : matchIdx === 2 ? 8 : matchIdx === 3 ? 10 : 12} />
        </div>

        <div className="flex flex-col gap-2">
          <p className="mono text-[10px] uppercase tracking-widest text-[var(--muted)] mb-2">Condition chain — each checked in order</p>
          {GRADE_THRESHOLDS.map((g, i) => {
            const checked = i <= matchIdx;
            const matched = i === matchIdx;
            const failed = checked && !matched;
            return (
              <motion.div
                key={`${animKey}-${i}`}
                initial={{ opacity: 0.4 }}
                animate={{
                  opacity: checked ? 1 : 0.3,
                  scale: matched ? 1.02 : 1,
                }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="rounded-xl border p-3 flex items-center gap-3"
                style={{
                  borderColor: matched ? `${g.color}60` : failed ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.06)",
                  background: matched ? `${g.color}08` : "rgba(0,0,0,0.2)",
                }}
              >
                <motion.div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                  animate={{
                    background: matched ? `${g.color}20` : failed ? "rgba(255,122,122,0.1)" : "rgba(255,255,255,0.03)",
                  }}
                >
                  {matched ? (
                    <Check size={13} style={{ color: g.color }} />
                  ) : failed ? (
                    <X size={13} className="text-[var(--err)]" />
                  ) : (
                    <span className="mono text-[10px] text-[var(--muted)]">{i + 1}</span>
                  )}
                </motion.div>
                <div className="flex-1 min-w-0">
                  <p className="mono text-xs" style={{ color: checked ? (matched ? g.color : "var(--muted)") : "var(--muted)" }}>
                    {i < GRADE_THRESHOLDS.length - 1
                      ? `${i === 0 ? "if" : "else if"} (score >= ${g.min})`
                      : "else"}
                  </p>
                  {matched && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mono text-[10px] mt-0.5"
                      style={{ color: g.color }}
                    >
                      Grade {g.label} — {g.msg}
                    </motion.p>
                  )}
                  {failed && (
                    <p className="mono text-[10px] mt-0.5 text-[var(--muted)]">condition false — continue</p>
                  )}
                </div>
                {matched && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mono rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0"
                    style={{ background: `${g.color}20`, color: g.color }}
                  >
                    STOP
                  </motion.span>
                )}
              </motion.div>
            );
          })}
          <p className="mono mt-2 text-[11px] text-[var(--muted)] border border-[var(--line)] rounded-lg px-3 py-2">
            JavaScript exits the entire chain the moment a condition matches. Conditions below it are never evaluated.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ----------------------- step 6 — nested conditions lab ------------------- */

function NestedConditionsLab() {
  const [loggedIn, setLoggedIn] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const code = `let userLoggedIn = ${loggedIn};\nlet isAdmin = ${isAdmin};\n\nif (userLoggedIn) {\n  if (isAdmin) {\n    console.log("Admin dashboard");\n  } else {\n    console.log("User dashboard");\n  }\n} else {\n  console.log("Please log in");\n}`;

  const activeLine = !loggedIn ? 11 : isAdmin ? 6 : 8;

  const output = !loggedIn ? "Please log in" : isAdmin ? "Admin dashboard" : "User dashboard";
  const outputColor = !loggedIn ? "var(--err)" : isAdmin ? "#f7df1e" : "#9cff8b";

  return (
    <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div className="panel p-6">
        <Code code={code} activeLine={activeLine} />
      </div>

      <div className="panel p-6 flex flex-col gap-5">
        <p className="mono text-xs text-[var(--muted)] uppercase tracking-widest">Toggle the variables</p>

        <div className="space-y-3">
          <div
            className="flex items-center justify-between rounded-xl border p-4 cursor-pointer transition-all"
            style={{
              borderColor: loggedIn ? "rgba(156,255,139,0.4)" : "rgba(255,122,122,0.3)",
              background: loggedIn ? "rgba(156,255,139,0.05)" : "rgba(255,122,122,0.03)",
            }}
            onClick={() => setLoggedIn((v) => !v)}
          >
            <div>
              <p className="mono text-sm font-bold text-[var(--ink)]">userLoggedIn</p>
              <p className="mono text-[11px] text-[var(--muted)]">outer condition</p>
            </div>
            <motion.div
              className="rounded-full px-3 py-1 mono text-xs font-bold"
              animate={{
                background: loggedIn ? "rgba(156,255,139,0.15)" : "rgba(255,122,122,0.15)",
                color: loggedIn ? "#9cff8b" : "#ff7a7a",
              }}
            >
              {String(loggedIn)}
            </motion.div>
          </div>

          <AnimatePresence>
            {loggedIn && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div
                  className="ml-5 flex items-center justify-between rounded-xl border p-4 cursor-pointer transition-all"
                  style={{
                    borderColor: isAdmin ? "rgba(247,223,30,0.4)" : "rgba(255,255,255,0.08)",
                    background: isAdmin ? "rgba(247,223,30,0.05)" : "rgba(255,255,255,0.02)",
                  }}
                  onClick={() => setIsAdmin((v) => !v)}
                >
                  <div>
                    <p className="mono text-sm font-bold text-[var(--ink)]">isAdmin</p>
                    <p className="mono text-[11px] text-[var(--muted)]">inner condition</p>
                  </div>
                  <motion.div
                    className="rounded-full px-3 py-1 mono text-xs font-bold"
                    animate={{
                      background: isAdmin ? "rgba(247,223,30,0.15)" : "rgba(255,122,122,0.15)",
                      color: isAdmin ? "#f7df1e" : "#ff7a7a",
                    }}
                  >
                    {String(isAdmin)}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* output */}
        <div className="flex-1 flex flex-col justify-end">
          <p className="mono text-[10px] uppercase tracking-widest text-[var(--muted)] mb-2">console output</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={output}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl border border-[var(--line)] bg-black/40 px-5 py-4"
            >
              <span className="mono text-[var(--muted)] text-sm">&gt; </span>
              <span className="mono text-sm font-bold" style={{ color: outputColor }}>"{output}"</span>
            </motion.div>
          </AnimatePresence>
          <p className="mono mt-3 text-[11px] text-[var(--muted)]">
            The inner if only runs when the outer if is already true — that's the "nested" part. Each level adds specificity.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ----------------------- step 7 — truthiness explorer --------------------- */

const TRUTHY_VALUES = [
  { label: "0", value: 0 },
  { label: '""', value: "" },
  { label: "null", value: null },
  { label: "undefined", value: undefined },
  { label: "NaN", value: NaN },
  { label: "false", value: false },
  { label: '"hello"', value: "hello" },
  { label: "42", value: 42 },
  { label: "[]", value: [] },
  { label: "{}", value: {} },
  { label: "-1", value: -1 },
  { label: '"0"', value: "0" },
];

function TruthinessExplorer() {
  const [selected, setSelected] = useState(null);

  const isTruthy = (v) => {
    if (v === null || v === undefined) return false;
    if (typeof v === "number") return !isNaN(v) && v !== 0;
    if (typeof v === "string") return v !== "";
    if (typeof v === "boolean") return v;
    return true; // objects, arrays
  };

  const cur = selected !== null ? TRUTHY_VALUES[selected] : null;
  const curTruthy = cur ? isTruthy(cur.value) : null;

  const NOTES = {
    '0': "Zero is the only falsy number — every other number, even negative ones, is truthy.",
    '""': "An empty string is falsy. Any string with at least one character (even a space) is truthy.",
    'null': "null is always falsy — it's your explicit \"no value\" signal.",
    'undefined': "undefined is falsy — it hasn't been given a value yet.",
    'NaN': "Not a Number is falsy — it represents a failed numeric operation.",
    'false': "false is falsy — it's literally the boolean false.",
    '"hello"': "A non-empty string is truthy — it has content.",
    '42': "42 is truthy — all non-zero numbers are.",
    '[]': "⚡ Surprise! An empty array is truthy. Objects (including empty ones) are always truthy in JS.",
    '{}': "⚡ Surprise! An empty object is truthy. If it's an object, it's truthy — always.",
    '"-1"': "Negative numbers are truthy — only 0 is the falsy number.",
    '"0"': '⚡ Surprise! The string "0" is truthy — it\'s a non-empty string. Only the number 0 is falsy.',
  };

  return (
    <div className="panel p-6">
      <p className="mono mb-5 text-xs text-[var(--muted)]">tap any value — javascript treats it as a boolean in an if condition</p>

      <div className="mb-6 flex flex-wrap gap-2">
        {TRUTHY_VALUES.map((v, i) => {
          const truthy = isTruthy(v.value);
          return (
            <button
              key={v.label}
              onClick={() => setSelected(i)}
              className={`chip mono transition-all ${selected === i ? "active" : ""}`}
              style={
                selected === i
                  ? { borderColor: truthy ? "rgba(156,255,139,0.7)" : "rgba(255,122,122,0.7)", color: truthy ? "#9cff8b" : "#ff7a7a" }
                  : {}
              }
            >
              {v.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {cur ? (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr]">
              {/* input */}
              <div className="rounded-xl border border-[var(--line)] bg-black/30 p-4 text-center">
                <p className="mono text-[10px] uppercase tracking-widest text-[var(--muted)] mb-2">if ( value )</p>
                <p className="mono text-2xl font-bold text-[var(--js)]">{cur.label}</p>
              </div>

              {/* arrow */}
              <div className="flex items-center justify-center">
                <ArrowRight size={20} className="text-[var(--muted)]" />
              </div>

              {/* result */}
              <motion.div
                className="rounded-xl border p-4 text-center flex flex-col items-center justify-center gap-2"
                animate={{
                  borderColor: curTruthy ? "rgba(156,255,139,0.5)" : "rgba(255,122,122,0.5)",
                  background: curTruthy ? "rgba(156,255,139,0.06)" : "rgba(255,122,122,0.06)",
                }}
              >
                <p
                  className="mono text-[10px] uppercase tracking-widest mb-1"
                  style={{ color: curTruthy ? "#9cff8b" : "#ff7a7a" }}
                >
                  {curTruthy ? "Truthy" : "Falsy"}
                </p>
                <motion.div
                  key={String(curTruthy)}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ background: curTruthy ? "rgba(156,255,139,0.15)" : "rgba(255,122,122,0.15)" }}
                >
                  {curTruthy ? (
                    <Check size={20} style={{ color: "#9cff8b" }} />
                  ) : (
                    <X size={20} className="text-[var(--err)]" />
                  )}
                </motion.div>
                <p className="mono text-xs font-bold" style={{ color: curTruthy ? "#9cff8b" : "#ff7a7a" }}>
                  block {curTruthy ? "runs" : "skipped"}
                </p>
              </motion.div>
            </div>

            {NOTES[cur.label] && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="mono mt-4 border-l-2 border-[var(--js)] pl-3 text-xs leading-relaxed text-[var(--muted)]"
              >
                {NOTES[cur.label]}
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-dashed border-[var(--line)] p-8 text-center"
          >
            <p className="mono text-sm text-[var(--muted)]">tap any value above to test it</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------- quiz ------------------------------------ */

const QUESTIONS = [
  {
    code: "let x = 5;\nif (x > 3) {\n  console.log('yes');\n}",
    options: ['"yes"', "nothing", "undefined", "Error"],
    answer: 0,
    explain: "5 > 3 is true, so the block executes and logs \"yes\".",
  },
  {
    code: "let score = 75;\nif (score >= 90) {\n  console.log('A');\n} else if (score >= 80) {\n  console.log('B');\n} else if (score >= 70) {\n  console.log('C');\n} else {\n  console.log('F');\n}",
    options: ['"A"', '"B"', '"C"', '"F"'],
    answer: 2,
    explain: "75 fails >= 90 and >= 80, but passes >= 70. JavaScript stops at the first true condition and logs \"C\".",
  },
  {
    code: "if ([]) {\n  console.log('truthy');\n} else {\n  console.log('falsy');\n}",
    options: ['"truthy"', '"falsy"', "nothing", "Error"],
    answer: 0,
    explain: "An empty array [] is truthy in JavaScript. All objects (including empty arrays and objects) are truthy.",
  },
  {
    code: "let a = true;\nlet b = false;\nif (a && b) {\n  console.log('both');\n} else {\n  console.log('not both');\n}",
    options: ['"both"', '"not both"', "true", "false"],
    answer: 1,
    explain: "The && operator requires BOTH sides to be true. Since b is false, a && b is false, so the else branch runs.",
  },
  {
    code: 'if (0) {\n  console.log("zero");\n} else if ("") {\n  console.log("empty");\n} else {\n  console.log("neither");\n}',
    options: ['"zero"', '"empty"', '"neither"', "Error"],
    answer: 2,
    explain: "Both 0 and \"\" are falsy values. Neither condition is true, so execution falls through to the else block.",
  },
];

function Quiz() {
  const [answers, setAnswers] = useState({});
  const answered = Object.keys(answers).length;
  const score = QUESTIONS.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="mono text-xs text-[var(--muted)]">predict the output before you tap</p>
        <span className="mono rounded-full bg-white/5 px-3 py-1 text-xs">
          score <span className="text-[var(--js)]">{score}</span> / {QUESTIONS.length}
          {answered > 0 && answered < QUESTIONS.length && (
            <span className="text-[var(--muted)]"> · {answered} done</span>
          )}
        </span>
      </div>
      <div className="space-y-5">
        {QUESTIONS.map((q, qi) => {
          const chosen = answers[qi];
          const locked = chosen !== undefined;
          return (
            <Reveal key={qi}>
              <div className="card p-5">
                <Code code={q.code} />
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {q.options.map((opt, oi) => {
                    const isAnswer = oi === q.answer, isChosen = oi === chosen;
                    let cls = "opt";
                    if (locked && isAnswer) cls += " correct";
                    else if (locked && isChosen && !isAnswer) cls += " wrong";
                    else if (locked) cls += " dim";
                    return (
                      <button
                        key={oi}
                        disabled={locked}
                        onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                        className={`${cls} mono`}
                      >
                        {locked && isAnswer && <Check size={14} />}
                        {locked && isChosen && !isAnswer && <X size={14} />}
                        {opt}
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence>
                  {locked && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 border-l-2 border-[var(--js)] pl-3 text-sm leading-relaxed text-[var(--muted)]">
                        {q.explain}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

/* --------------------------------- shell ---------------------------------- */

export default function ConditionalStatementsSection() {
  return (
    <div className="cs relative w-full">
      <style>{STYLES}</style>
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(247,223,30,.07), transparent 65%)",
            filter: "blur(30px)",
          }}
        />
      </div>

      <div className="relative z-10">
        <Hero />

        <Step
          n="01"
          kicker="Why decisions exist"
          title="Every program has a question."
          lead="A program that behaves the same for every user isn't very useful. Conditionals let code ask questions about data and respond differently based on the answer."
        >
          <WhyDecisions />
        </Step>

        <Step
          n="02"
          kicker="The fork in the road"
          title="Two paths. One direction."
          lead="Every conditional reduces to the same idea: evaluate a condition, then go one of two ways. True enters the block. False skips it."
        >
          <ForkInTheRoad />
        </Step>

        <Step
          n="03"
          kicker="if statement"
          title="The simplest gate."
          lead="An if statement runs a block only when its condition is true. Drag the slider — when the condition flips, the path changes instantly."
        >
          <IfSimulator />
        </Step>

        <Step
          n="04"
          kicker="if / else"
          title="Covering both outcomes."
          lead="Adding else guarantees something always runs — one branch for true, one for false. Neither is ever skipped entirely."
        >
          <IfElseSimulator />
        </Step>

        <Step
          n="05"
          kicker="else if chain"
          title="Multiple conditions, one winner."
          lead="Chain else if blocks to handle multiple outcomes. JavaScript stops the moment it finds a match — everything below is ignored."
        >
          <ElseIfVisualizer />
        </Step>

        <Step
          n="06"
          kicker="Nested conditions"
          title="Questions inside questions."
          lead="An if inside another if creates layered decision logic. The inner check only runs if the outer one already passed."
        >
          <NestedConditionsLab />
        </Step>

        <Step
          n="07"
          kicker="Truthiness"
          title="Not all truths are booleans."
          lead="JavaScript coerces any value to true or false in an if condition. Some results will surprise you — especially empty arrays and objects."
        >
          <TruthinessExplorer />
        </Step>

        <Step n="08" kicker="Check yourself" title="Predict the output.">
          <Quiz />
        </Step>

        <section className="cs relative overflow-hidden px-6 py-28 text-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(247,223,30,.1), transparent 70%)",
            }}
          />
          <Reveal className="relative mx-auto max-w-2xl">
            <Sparkles size={26} className="mx-auto mb-5 text-[var(--js)]" />
            <h2 className="display text-3xl font-bold leading-tight sm:text-4xl">
              You know how JavaScript decides. Now make it repeat.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[var(--muted)] leading-relaxed">
              Next: loops — while, for, and the art of doing something a thousand times without writing it a thousand times.
            </p>
            <Link
              to="/loops"
              className="cs cta-btn mono mt-9 inline-flex items-center gap-2"
            >
              Next: Loops <ArrowRight size={17} />
            </Link>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

.cs {
  --bg: #0a0a0b; --ink: #f6f6f1; --muted: #8d8b83; --line: rgba(246,246,241,.1);
  --js: #f7df1e; --ok: #9cff8b; --err: #ff7a7a; --lit: #ffb86b; --num: #f7df1e;
  --kw: #c79bff; --str: #9cff8b; --com: #6f6f66;
  background: var(--bg); color: var(--ink);
  font-family: 'Outfit', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden;
}
.cs .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }
.cs .mono { font-family: 'JetBrains Mono', monospace; }

.cs .step-num { display: grid; place-items: center; height: 26px; min-width: 26px; padding: 0 6px; border-radius: 7px; background: var(--js); color: #0a0a0b; font-size: 12px; font-weight: 700; }

.cs .panel { background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)); border: 1px solid var(--line); border-radius: 18px; }
.cs .card { background: linear-gradient(165deg, rgba(255,255,255,.045), rgba(255,255,255,.01)); border: 1px solid var(--line); border-radius: 16px; }

.cs .code { background: rgba(0,0,0,.4); border: 1px solid var(--line); border-radius: 12px; padding: 14px; font-size: 13px; line-height: 1.7; overflow-x: auto; }
.cs .code-line { display: flex; gap: 14px; border-radius: 5px; padding: 0 6px; }
.cs .code-line.is-active { background: rgba(247,223,30,.12); box-shadow: inset 2px 0 0 var(--js); }
.cs .ln { color: #44443e; user-select: none; }
.cs .lc { white-space: pre; }
.cs .c-com { color: var(--com); font-style: italic; }
.cs .c-str { color: var(--str); }
.cs .c-kw { color: var(--kw); }
.cs .c-lit { color: var(--lit); }
.cs .c-num { color: var(--num); }

.cs .chip { border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 9px; padding: 7px 12px; font-size: 12px; color: var(--muted); transition: all .15s ease; }
.cs .chip:hover { border-color: rgba(247,223,30,.4); color: var(--ink); }
.cs .chip.active { color: var(--ink); border-color: rgba(247,223,30,.6); }

.cs .btn-yellow { display: inline-flex; align-items: center; justify-content: center; gap: 6px; background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 13px; padding: 9px 16px; border-radius: 9px; transition: transform .15s ease; }
.cs .btn-yellow:hover:not(:disabled) { transform: translateY(-1px); }
.cs .btn-ghost { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ink); border: 1px solid var(--line); background: rgba(255,255,255,.02); padding: 9px 14px; border-radius: 9px; transition: all .15s ease; }
.cs .btn-ghost:hover { border-color: rgba(247,223,30,.4); }

.cs .opt { display: flex; align-items: center; justify-content: center; gap: 7px; border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 10px; padding: 12px; font-size: 13px; color: var(--ink); transition: all .15s ease; }
.cs .opt:hover:not(:disabled) { border-color: rgba(247,223,30,.5); }
.cs .opt.correct { border-color: var(--ok); background: rgba(156,255,139,.12); color: var(--ok); }
.cs .opt.wrong { border-color: var(--err); background: rgba(255,122,122,.12); color: var(--err); }
.cs .opt.dim { opacity: 0.4; }

.cs .cta-btn { background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 14px; padding: 13px 24px; border-radius: 12px; box-shadow: 0 14px 40px -14px rgba(247,223,30,.7); transition: transform .2s ease, box-shadow .2s ease; }
.cs .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 22px 50px -14px rgba(247,223,30,.85); }

.cs-slider { -webkit-appearance: none; appearance: none; width: 100%; height: 4px; border-radius: 99px; background: rgba(255,255,255,.1); outline: none; cursor: pointer; }
.cs-slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 18px; height: 18px; border-radius: 50%; background: var(--js); cursor: pointer; box-shadow: 0 0 0 3px rgba(247,223,30,.2); transition: box-shadow .15s ease; }
.cs-slider::-webkit-slider-thumb:hover { box-shadow: 0 0 0 6px rgba(247,223,30,.2); }
.cs-slider::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: var(--js); cursor: pointer; border: none; }
`;
