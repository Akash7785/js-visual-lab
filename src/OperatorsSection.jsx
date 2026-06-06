import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Scale,
  Binary,
  Parentheses,
  ArrowRight,
  Check,
  X,
  StepForward,
  RotateCcw,
  Sparkles,
  Zap,
} from "lucide-react";

/**
 * Operators — interactive lesson section
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * Source of truth: Lecture 03 notes — arithmetic, prefix/postfix, == vs ===,
 * logical/short-circuit, truthy/falsy, 0.1+0.2, conversion, precedence.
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
    <pre className="code mono">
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
    <motion.div className={className}
      initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function Step({ n, kicker, title, lead, children }) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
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
          <Calculator size={14} className="text-[var(--js)]" /> Lesson 04 · Operators
        </span>
        <h1 className="display text-5xl font-extrabold leading-[1.02] sm:text-6xl">
          Making values <span className="text-[var(--js)]">do things.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[var(--muted)] leading-relaxed sm:text-lg">
          An operator works on operands to form an expression. In <span className="mono text-[var(--num)]">5 + 10</span>,
          the <span className="mono">+</span> is the operator, <span className="mono text-[var(--num)]">5</span> and
          <span className="mono text-[var(--num)]"> 10</span> the operands — and it all evaluates to 15. Simple, until
          coercion shows up.
        </p>
      </motion.div>
    </header>
  );
}

/* ----------------------- step 1 — arithmetic playground ------------------- */

const OPS = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
  "%": (a, b) => a % b,
  "**": (a, b) => a ** b,
};

function ArithmeticPlayground() {
  const [left, setLeft] = useState("10");
  const [op, setOp] = useState("%");
  const [right, setRight] = useState("3");
  const a = Number(left), b = Number(right);
  const result = OPS[op](a, b);
  const display = Number.isNaN(result) ? "NaN" : result === Infinity ? "Infinity" : result === -Infinity ? "-Infinity" : String(result);

  return (
    <div className="panel p-6">
      <div className="flex flex-wrap items-center gap-3">
        <input value={left} onChange={(e) => setLeft(e.target.value)} className="sim-input mono w-20 text-center" />
        <div className="kind-switch mono">
          {Object.keys(OPS).map((o) => (
            <button key={o} onClick={() => setOp(o)} className={op === o ? "active" : ""} style={op === o ? { background: "var(--js)", color: "#0a0a0b" } : {}}>{o}</button>
          ))}
        </div>
        <input value={right} onChange={(e) => setRight(e.target.value)} className="sim-input mono w-20 text-center" />
        <ArrowRight size={18} className="text-[var(--muted)]" />
        <div className="relative min-w-[80px]">
          <AnimatePresence mode="popLayout">
            <motion.span key={display} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10, position: "absolute" }}
              className="mono text-2xl font-bold text-[var(--num)]">{display}</motion.span>
          </AnimatePresence>
        </div>
      </div>
      <p className="mono mt-4 text-xs text-[var(--muted)]">
        {op === "%" && "% is the remainder — perfect for even/odd: n % 2 === 0 means even."}
        {op === "**" && "** is exponentiation: 2 ** 3 is 8."}
        {op === "/" && b === 0 && "Dividing by zero gives Infinity, not an error."}
        {!["%", "**"].includes(op) && !(op === "/" && b === 0) && "Compound forms exist too: x += 5 means x = x + 5."}
      </p>
    </div>
  );
}

/* ----------------------- step 2 — prefix vs postfix ----------------------- */

function PrePostfix() {
  const [ran, setRan] = useState(false);
  return (
    <div className="panel p-6">
      <Code code={"let x = 5;"} numbered={false} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {[
          { title: "Postfix  x++", c79: "returns first, then increments", chips: [{ t: "x++ evaluates to 5", tone: "num", d: 0 }, { t: "then x becomes 6", tone: "ok", d: 0.45 }] },
          { title: "Prefix  ++x", c79: "increments first, then returns", chips: [{ t: "x becomes 6", tone: "ok", d: 0 }, { t: "then ++x evaluates to 6", tone: "num", d: 0.45 }] },
        ].map((card) => (
          <div key={card.title} className="card p-5">
            <h3 className="mono text-sm font-bold">{card.title}</h3>
            <p className="mono mt-1 text-[11px] text-[var(--muted)]">{card.c79}</p>
            <div className="mt-4 space-y-2">
              <AnimatePresence>
                {ran && card.chips.map((ch, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: ch.d }}
                    className={`mono rounded-lg px-3 py-2 text-xs ${ch.tone === "ok" ? "bg-[var(--ok)]/12 text-[var(--ok)]" : "bg-[var(--num)]/12 text-[var(--num)]"}`}>
                    {ch.t}
                  </motion.div>
                ))}
              </AnimatePresence>
              {!ran && <p className="mono text-xs text-[var(--muted)]">press Run to see the order</p>}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setRan(true)} className="btn-yellow mono"><Zap size={14} /> Run both</button>
        <button onClick={() => setRan(false)} className="btn-ghost mono"><RotateCcw size={14} /> Reset</button>
      </div>
    </div>
  );
}

/* ----------------------- step 3 — == vs === coercion ---------------------- */

const VALS = [
  { label: "7", val: 7 },
  { label: '"7"', val: "7" },
  { label: "0", val: 0 },
  { label: "false", val: false },
  { label: '""', val: "" },
  { label: "null", val: null },
  { label: "undefined", val: undefined },
  { label: "1", val: 1 },
  { label: "true", val: true },
  { label: "NaN", val: NaN },
];

function explainLoose(a, b) {
  if (Number.isNaN(a) || Number.isNaN(b)) return "NaN is never equal to anything — not even itself.";
  if (typeof a === typeof b) return "Same type — compared directly, no coercion needed.";
  if ((a === null && b === undefined) || (a === undefined && b === null)) return "null and undefined are loosely equal — but only to each other.";
  if (typeof a === "boolean" || typeof b === "boolean") return "The boolean becomes a number (true→1, false→0), then it compares.";
  if ((typeof a === "string" && typeof b === "number") || (typeof a === "number" && typeof b === "string")) return "The string is converted to a number, then compared.";
  return "No coercion rule lines up, so == is false.";
}

function CoercionSandbox() {
  const [li, setLi] = useState(0);
  const [ri, setRi] = useState(1);
  const a = VALS[li].val, b = VALS[ri].val;
  const loose = a == b; // eslint-disable-line eqeqeq
  const strict = a === b;

  return (
    <div className="panel p-6">
      <div className="flex flex-wrap items-center justify-center gap-3 text-center">
        <Selector vals={VALS} index={li} onPick={setLi} />
        <span className="mono text-lg text-[var(--muted)]">vs</span>
        <Selector vals={VALS} index={ri} onPick={setRi} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="result-card" style={{ borderColor: loose ? "var(--ok)" : "var(--err)" }}>
          <div className="flex items-center justify-between">
            <span className="mono text-sm">{VALS[li].label} <span className="text-[var(--lit)]">==</span> {VALS[ri].label}</span>
            <ResultBadge value={loose} />
          </div>
          <p className="mono mt-3 text-[11px] text-[var(--muted)]">{explainLoose(a, b)}</p>
        </div>
        <div className="result-card" style={{ borderColor: strict ? "var(--ok)" : "var(--err)" }}>
          <div className="flex items-center justify-between">
            <span className="mono text-sm">{VALS[li].label} <span className="text-[var(--js)]">===</span> {VALS[ri].label}</span>
            <ResultBadge value={strict} />
          </div>
          <p className="mono mt-3 text-[11px] text-[var(--muted)]">
            {typeof a === typeof b ? "Same type and value? Then equal — no conversion ever." : "Different types → instantly false. No coercion."}
          </p>
        </div>
      </div>
      <p className="mono mt-5 text-center text-[11px] text-[var(--muted)]">Rule of thumb: always reach for <span className="text-[var(--js)]">===</span>.</p>
    </div>
  );
}

function Selector({ vals, index, onPick }) {
  return (
    <select value={index} onChange={(e) => onPick(Number(e.target.value))} className="sim-input mono text-center">
      {vals.map((v, i) => <option key={i} value={i}>{v.label}</option>)}
    </select>
  );
}

function ResultBadge({ value }) {
  return (
    <AnimatePresence mode="wait">
      <motion.span key={String(value)} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
        className={`mono rounded-full px-2.5 py-1 text-xs font-bold ${value ? "bg-[var(--ok)]/15 text-[var(--ok)]" : "bg-[var(--err)]/15 text-[var(--err)]"}`}>
        {String(value)}
      </motion.span>
    </AnimatePresence>
  );
}

/* ----------------------- step 4 — logical + truthy/falsy ------------------ */

const FALSY = [
  { label: "false", val: false }, { label: "0", val: 0 }, { label: '""', val: "" },
  { label: "null", val: null }, { label: "undefined", val: undefined }, { label: "NaN", val: NaN },
  { label: '"false"', val: "false" }, { label: "[]", val: [] }, { label: "{}", val: {} },
  { label: '"hi"', val: "hi" }, { label: "42", val: 42 },
];

function Logical() {
  const [fi, setFi] = useState(0);
  const truthy = Boolean(FALSY[fi].val);

  const [op, setOp] = useState("||");
  const [aTruthy, setATruthy] = useState(false);
  const A = op === "&&" ? (aTruthy ? '{ name: "Admin" }' : "null") : (aTruthy ? '"Sam"' : '""');
  const B = op === "&&" ? "user.name === ..." : '"Guest"';
  const shortCircuits = op === "&&" ? !aTruthy : aTruthy;
  const resultText =
    op === "&&"
      ? aTruthy ? "→ B runs: the .name check happens safely" : "→ stops at null — .name is never touched (no crash)"
      : aTruthy ? '→ returns "Sam"' : '→ returns "Guest" (the default)';

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* truthy / falsy gate */}
      <div className="panel p-6">
        <p className="mono mb-4 text-xs text-[var(--muted)]">truthy or falsy? (6 values are falsy — the rest aren't)</p>
        <div className="flex flex-wrap gap-2">
          {FALSY.map((f, i) => (
            <button key={f.label} onClick={() => setFi(i)} className={`chip mono ${fi === i ? "active" : ""}`}>{f.label}</button>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-[var(--line)] bg-black/30 p-5 text-center">
          <span className="mono text-xs text-[var(--muted)]">Boolean({FALSY[fi].label}) →</span>
          <AnimatePresence mode="wait">
            <motion.p key={fi} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className={`mono mt-1 text-2xl font-bold ${truthy ? "text-[var(--ok)]" : "text-[var(--err)]"}`}>
              {String(truthy)}
            </motion.p>
          </AnimatePresence>
          {!truthy && <p className="mono mt-1 text-[10px] text-[var(--err)]">one of the six falsy values</p>}
          {truthy && ["\"false\"", "[]", "{}"].includes(FALSY[fi].label) && <p className="mono mt-1 text-[10px] text-[var(--lit)]">surprise — this looks empty but is truthy</p>}
        </div>
      </div>

      {/* short-circuit */}
      <div className="panel p-6">
        <div className="mb-4 flex items-center gap-2">
          <div className="kind-switch mono">
            {["&&", "||"].map((o) => <button key={o} onClick={() => setOp(o)} className={op === o ? "active" : ""} style={op === o ? { background: "#c79bff", color: "#0a0a0b" } : {}}>{o}</button>)}
          </div>
          <button onClick={() => setATruthy((v) => !v)} className="btn-ghost mono">left is {aTruthy ? "truthy" : "falsy"}</button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="sc-box">{A}</span>
          <span className="mono text-[var(--kw)]">{op}</span>
          <motion.span className="sc-box" animate={{ opacity: shortCircuits ? 0.3 : 1 }}>{B}</motion.span>
        </div>
        {shortCircuits && <p className="mono mt-2 text-[10px] text-[var(--muted)]">right side never evaluated — short-circuited</p>}
        <p className="mono mt-4 text-xs text-[var(--ink)]">{resultText}</p>
        <p className="mono mt-3 text-[11px] text-[var(--muted)]">{op === "&&" ? "&& guards: stop early on a falsy left." : "|| defaults: take the first truthy value."}</p>
      </div>
    </div>
  );
}

/* ----------------------- step 5 — the 0.1 + 0.2 lab ----------------------- */

const FLOAT_STEPS = [
  { n: "0.1", bin: "0.0001100110…", stored: "0.10009765625", note: "0.1 repeats forever in binary — the computer truncates it, landing slightly high." },
  { n: "0.2", bin: "0.0011001100…", stored: "0.19921875", note: "0.2 repeats too — truncated, it lands slightly low." },
  { n: "sum", bin: "—", stored: "0.29931640625", note: "The computer adds the two stored approximations, not the ideal values." },
  { n: "0.3", bin: "0.0100110011…", stored: "0.2998046875", note: "Stored on its own, 0.3 truncates to a different approximation." },
];

function FloatLab() {
  const [step, setStep] = useState(0);
  const realSum = String(0.1 + 0.2);
  const eq = (0.1 + 0.2) === 0.3;

  return (
    <div className="panel p-6">
      <div className="mb-5 rounded-xl border border-[var(--line)] bg-black/30 p-4">
        <Code code={"0.1 + 0.2 === 0.3;"} numbered={false} />
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {FLOAT_STEPS.slice(0, step).map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-[var(--line)] bg-white/[0.02] p-3">
              <span className="mono w-12 text-sm font-bold text-[var(--num)]">{s.n}</span>
              <span className="mono text-xs text-[var(--muted)]">{s.bin}</span>
              <ArrowRight size={13} className="text-[var(--muted)]" />
              <span className="mono text-sm text-[var(--lit)]">{s.stored}</span>
              <span className="mono w-full text-[11px] text-[var(--muted)]">{s.note}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {step >= 4 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-[var(--err)]/40 bg-[var(--err)]/[0.06] p-4">
          <p className="mono text-xs text-[var(--ink)]">0.29931640625 (the sum) ≠ 0.2998046875 (stored 0.3)</p>
          <p className="mono mt-3 text-sm">In real JavaScript: <span className="text-[var(--lit)]">0.1 + 0.2</span> → <span className="text-[var(--num)]">{realSum}</span></p>
          <p className="mono mt-1 text-sm">0.1 + 0.2 === 0.3 → <span className="text-[var(--err)]">{String(eq)}</span></p>
        </motion.div>
      )}

      <div className="mt-5 flex gap-2">
        <button onClick={() => setStep((s) => Math.min(4, s + 1))} disabled={step >= 4} className="btn-yellow mono flex-1 disabled:opacity-30">
          <StepForward size={14} /> {step === 0 ? "Start the breakdown" : step >= 4 ? "Done" : "Next step"}
        </button>
        <button onClick={() => setStep(0)} className="btn-ghost mono"><RotateCcw size={14} /> Reset</button>
      </div>

      {step >= 4 && (
        <p className="mono mt-4 text-[11px] text-[var(--muted)]">
          Fixes: store money as integer cents · use <span className="text-[var(--js)]">toFixed()</span> for display · compare with <span className="text-[var(--js)]">Number.EPSILON</span>.
        </p>
      )}
    </div>
  );
}

/* ----------------------- step 6 — type conversion ------------------------- */

function fmt(v) {
  if (Number.isNaN(v)) return "NaN";
  return String(v);
}

function Conversion() {
  const [s, setS] = useState("100px");
  const rows = [
    { m: "Number(s)", v: fmt(Number(s)), hl: true },
    { m: "parseInt(s)", v: fmt(parseInt(s)), hl: true },
    { m: "parseFloat(s)", v: fmt(parseFloat(s)) },
    { m: "Boolean(s)", v: fmt(Boolean(s)) },
  ];
  return (
    <div className="panel p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="mono text-sm text-[var(--muted)]">s =</span>
        <input value={s} onChange={(e) => setS(e.target.value)} className="sim-input mono flex-1 min-w-[140px]" />
        <div className="flex gap-1.5">
          {["100px", "  50  ", "3.14em", "hello", ""].map((ex) => (
            <button key={ex} onClick={() => setS(ex)} className="chip mono">{ex === "" ? '""' : ex.trim() === ex ? ex : `"${ex}"`}</button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.m} className={`flex items-center justify-between rounded-lg border p-3 ${r.hl ? "border-[var(--js)]/30 bg-[var(--js)]/[0.04]" : "border-[var(--line)] bg-white/[0.02]"}`}>
            <span className="mono text-sm">{r.m}</span>
            <AnimatePresence mode="popLayout">
              <motion.span key={r.v} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6, position: "absolute" }}
                className={`mono text-sm font-bold ${r.v === "NaN" ? "text-[var(--err)]" : "text-[var(--ok)]"}`}>{r.v}</motion.span>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <p className="mono mt-4 text-[11px] text-[var(--muted)]">
        The classic gap: <span className="text-[var(--js)]">Number("100px")</span> is NaN, but <span className="text-[var(--js)]">parseInt("100px")</span> reads the 100 and stops. (Unary <span className="text-[var(--js)]">+s</span> works like Number.)
      </p>
    </div>
  );
}

/* ----------------------- step 7 — precedence ------------------------------ */

function Precedence() {
  const [paren, setParen] = useState(false);
  const expr = paren ? "(2 + 3) * 5" : "2 + 3 * 5";
  const first = paren ? "2 + 3 = 5" : "3 * 5 = 15";
  const result = paren ? 25 : 17;
  return (
    <div className="panel p-6 text-center">
      <button onClick={() => setParen((p) => !p)} className="btn-ghost mono mx-auto mb-6"><Parentheses size={14} /> {paren ? "remove parentheses" : "add parentheses"}</button>
      <AnimatePresence mode="wait">
        <motion.div key={expr} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
          <p className="mono text-3xl font-bold">{expr}</p>
          <p className="mono mt-3 text-xs text-[var(--muted)]">runs first: <span className="text-[var(--lit)]">{first}</span></p>
          <p className="mono mt-4 text-lg">= <span className="text-[var(--num)] text-2xl font-bold">{result}</span></p>
        </motion.div>
      </AnimatePresence>
      <p className="mono mt-5 text-[11px] text-[var(--muted)]">* binds tighter than +. When in doubt, parenthesise — it's clearer than memorising the table.</p>
    </div>
  );
}

/* -------------------------------- quiz ------------------------------------ */

const QUESTIONS = [
  { code: "console.log(0.1 + 0.2 === 0.3);", options: ["true", "false", "undefined", "Error"], answer: 1,
    explain: "Stored as binary approximations, 0.1 + 0.2 lands on 0.30000000000000004 — not exactly 0.3 — so it's false." },
  { code: 'console.log(7 == "7");', options: ["true", "false", "Error", "NaN"], answer: 0,
    explain: '== coerces the string "7" to the number 7 before comparing, so it is true. (=== would be false.)' },
  { code: "let x = 5;\nconsole.log(x++);", options: ["5", "6", "undefined", "NaN"], answer: 0,
    explain: "Postfix x++ returns the original value (5) first, then increments x to 6." },
  { code: 'console.log(Number("100px"));', options: ["100", "NaN", '"100px"', "0"], answer: 1,
    explain: "Number() needs the whole string to be numeric. \"100px\" isn't, so it's NaN. parseInt would give 100." },
  { code: "console.log(2 + 3 * 5);", options: ["25", "17", "13", "10"], answer: 1,
    explain: "Multiplication has higher precedence, so 3 * 5 runs first (15), then + 2 gives 17." },
  { code: "console.log(Boolean([]));", options: ["false", "true", "undefined", "NaN"], answer: 1,
    explain: "An empty array is still an object, and every object is truthy — so Boolean([]) is true." },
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
          {answered > 0 && answered < QUESTIONS.length && <span className="text-[var(--muted)]"> · {answered} done</span>}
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
                      <button key={oi} disabled={locked} onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))} className={`${cls} mono`}>
                        {locked && isAnswer && <Check size={14} />}
                        {locked && isChosen && !isAnswer && <X size={14} />}
                        {opt}
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence>
                  {locked && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
                      <p className="mt-4 border-l-2 border-[var(--js)] pl-3 text-sm leading-relaxed text-[var(--muted)]">{q.explain}</p>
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

export default function OperatorsSection() {
  return (
    <div className="op relative w-full">
      <style>{STYLES}</style>
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(247,223,30,.08), transparent 65%)", filter: "blur(30px)" }} />
      </div>

      <div className="relative z-10">
        <Hero />

        <Step n="01" kicker="Arithmetic" title="The everyday math." lead="The familiar set — plus remainder (%) and exponentiation (**). Change the operands and operator and watch the expression resolve.">
          <ArithmeticPlayground />
        </Step>

        <Step n="02" kicker="Increment" title="The prefix / postfix trap." lead="++ and -- look harmless, but where you put them changes what the expression returns. This is a classic interview gotcha.">
          <PrePostfix />
        </Step>

        <Step n="03" kicker="Equality" title="== lies. === doesn't." lead="Loose equality (==) coerces types before comparing, which causes surprising bugs. Strict equality (===) compares value and type with no conversion. Pick two values and compare both.">
          <CoercionSandbox />
        </Step>

        <Step n="04" kicker="Logic & truthiness" title="Short-circuits and the six falsy values." lead="&& and || stop as soon as the answer is known — powering safe guards and default values. And every value is secretly truthy or falsy.">
          <Logical />
        </Step>

        <Step n="05" kicker="The famous gotcha" title="Why 0.1 + 0.2 isn't 0.3." lead="Computers think in binary, and 0.1, 0.2 and 0.3 can't be stored exactly. Step through the rounding and watch the error appear.">
          <FloatLab />
        </Step>

        <Step n="06" kicker="Conversion" title="Turning one type into another." lead="User input from the web is always a string, so converting it is everyday work. Number() is strict; parseInt() is forgiving.">
          <Conversion />
        </Step>

        <Step n="07" kicker="Precedence" title="Who goes first." lead="Operators run in a fixed order. Multiplication beats addition — and parentheses beat everything.">
          <Precedence />
        </Step>

        <Step n="08" kicker="Check yourself" title="Predict the output.">
          <Quiz />
        </Step>

        <section className="relative overflow-hidden px-6 py-28 text-center">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(247,223,30,.1), transparent 70%)" }} />
          <Reveal className="relative mx-auto max-w-2xl">
            <Sparkles size={26} className="mx-auto mb-5 text-[var(--js)]" />
            <h2 className="display text-3xl font-bold leading-tight sm:text-4xl">You can compute, compare, and convert. Now make decisions.</h2>
            <p className="mx-auto mt-4 max-w-lg text-[var(--muted)] leading-relaxed">Next: conditionals — if / else if / else, the ternary, and using truthiness to branch.</p>
            <Link to="/conditional-statements" className="cta-btn mono mt-9 inline-flex items-center gap-2">Next: Conditionals <ArrowRight size={17} /></Link>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

.op {
  --bg: #0a0a0b; --ink: #f6f6f1; --muted: #8d8b83; --line: rgba(246,246,241,.1);
  --js: #f7df1e; --ok: #9cff8b; --err: #ff7a7a; --lit: #ffb86b; --num: #f7df1e;
  --kw: #c79bff; --str: #9cff8b; --com: #6f6f66;
  background: var(--bg); color: var(--ink);
  font-family: 'Outfit', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden;
}
.op .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }
.op .mono { font-family: 'JetBrains Mono', monospace; }

.op .step-num { display: grid; place-items: center; height: 26px; min-width: 26px; padding: 0 6px; border-radius: 7px; background: var(--js); color: #0a0a0b; font-size: 12px; font-weight: 700; }
.op .panel { background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)); border: 1px solid var(--line); border-radius: 18px; }
.op .card { background: linear-gradient(165deg, rgba(255,255,255,.045), rgba(255,255,255,.01)); border: 1px solid var(--line); border-radius: 16px; }

.op .code { background: rgba(0,0,0,.4); border: 1px solid var(--line); border-radius: 12px; padding: 14px; font-size: 13px; line-height: 1.7; overflow-x: auto; }
.op .code-line { display: flex; gap: 14px; border-radius: 5px; padding: 0 6px; }
.op .code-line.is-active { background: rgba(247,223,30,.12); box-shadow: inset 2px 0 0 var(--js); }
.op .ln { color: #44443e; user-select: none; }
.op .lc { white-space: pre; }
.op .c-com { color: var(--com); font-style: italic; }
.op .c-str { color: var(--str); }
.op .c-kw { color: var(--kw); }
.op .c-lit { color: var(--lit); }
.op .c-num { color: var(--num); }

.op .sim-input { background: rgba(0,0,0,.35); border: 1px solid var(--line); border-radius: 8px; color: var(--ink); padding: 9px 11px; font-size: 13px; outline: none; }
.op .sim-input:focus { border-color: rgba(247,223,30,.6); }

.op .kind-switch { display: inline-flex; background: rgba(0,0,0,.35); border: 1px solid var(--line); border-radius: 9px; padding: 3px; }
.op .kind-switch button { padding: 6px 12px; font-size: 13px; border-radius: 7px; color: var(--muted); transition: all .15s ease; }
.op .kind-switch button.active { font-weight: 700; }

.op .chip { border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 9px; padding: 6px 11px; font-size: 12px; color: var(--muted); transition: all .15s ease; }
.op .chip:hover { border-color: rgba(247,223,30,.4); color: var(--ink); }
.op .chip.active { color: var(--ink); border-color: rgba(247,223,30,.6); }

.op .result-card { border: 1px solid var(--line); border-radius: 14px; padding: 16px; background: rgba(255,255,255,.02); }
.op .sc-box { border: 1px solid var(--line); background: rgba(255,255,255,.03); border-radius: 8px; padding: 7px 11px; font-family: 'JetBrains Mono', monospace; font-size: 12px; }

.op .btn-yellow { display: inline-flex; align-items: center; justify-content: center; gap: 6px; background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 13px; padding: 9px 16px; border-radius: 9px; transition: transform .15s ease; }
.op .btn-yellow:hover:not(:disabled) { transform: translateY(-1px); }
.op .btn-ghost { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ink); border: 1px solid var(--line); background: rgba(255,255,255,.02); padding: 9px 14px; border-radius: 9px; transition: all .15s ease; }
.op .btn-ghost:hover { border-color: rgba(247,223,30,.4); }

.op .opt { display: flex; align-items: center; justify-content: center; gap: 7px; border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 10px; padding: 12px; font-size: 13px; color: var(--ink); transition: all .15s ease; }
.op .opt:hover:not(:disabled) { border-color: rgba(247,223,30,.5); }
.op .opt.correct { border-color: var(--ok); background: rgba(156,255,139,.12); color: var(--ok); }
.op .opt.wrong { border-color: var(--err); background: rgba(255,122,122,.12); color: var(--err); }
.op .opt.dim { opacity: 0.4; }

.op .cta-btn { background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 14px; padding: 13px 24px; border-radius: 12px; box-shadow: 0 14px 40px -14px rgba(247,223,30,.7); transition: transform .2s ease, box-shadow .2s ease; }
.op .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 22px 50px -14px rgba(247,223,30,.85); }
`;
