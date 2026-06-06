import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useAnimationControls } from "framer-motion";
import {
  Binary,
  Boxes,
  ScanLine,
  ArrowRight,
  Check,
  X,
  StepForward,
  RotateCcw,
  Sparkles,
  Braces,
  Brackets,
  FunctionSquare,
  Copy,
  Link2,
} from "lucide-react";

/**
 * Data Types — interactive lesson section
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * Source of truth: Lecture 02 + 03 notes — 7 primitives, objects, typeof,
 * and value-vs-reference. Self-contained styling.
 */

const T = {
  string: "#9cff8b",
  number: "#f7df1e",
  boolean: "#c79bff",
  undefined: "#8d8b83",
  null: "#8d8b83",
  bigint: "#5ad1ff",
  symbol: "#ff8bd1",
  object: "#ffb86b",
};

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
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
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
          <Boxes size={14} className="text-[var(--js)]" /> Lesson 03 · Data Types
        </span>
        <h1 className="display text-5xl font-extrabold leading-[1.02] sm:text-6xl">
          What goes <span className="text-[var(--js)]">in the box.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[var(--muted)] leading-relaxed sm:text-lg">
          Memory is just bits — the computer has no idea what they mean. Data types are the labels that
          give those bits meaning, and JavaScript figures them out as your code runs.
        </p>
      </motion.div>
    </header>
  );
}

/* ----------------------- step 1 — why types exist ------------------------- */

const INTERPRETS = [
  { id: "number", label: "Number", result: "72", note: "Read as binary: 64 + 8 = 72.", color: T.number },
  { id: "char", label: "Character", result: "'H'", note: "In ASCII, 72 is the letter H.", color: T.string },
  { id: "boolean", label: "Boolean", result: "true", note: "Any non-zero pattern is truthy.", color: T.boolean },
];

function BytesHook() {
  const [mode, setMode] = useState("number");
  const cur = INTERPRETS.find((i) => i.id === mode);
  const bits = "01001000".split("");

  return (
    <div className="panel p-6">
      <p className="mono mb-5 text-xs text-[var(--muted)]">the exact same 8 bits — different label, different meaning</p>

      <div className="mb-6 flex flex-wrap gap-2">
        {bits.map((b, i) => (
          <span key={i} className={`bit ${b === "1" ? "on" : ""}`}>{b}</span>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {INTERPRETS.map((i) => (
          <button key={i.id} onClick={() => setMode(i.id)} className={`chip mono ${mode === i.id ? "active" : ""}`}
            style={mode === i.id ? { borderColor: i.color, color: i.color } : {}}>
            interpret as {i.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--line)] bg-black/30 p-5">
        <AnimatePresence mode="wait">
          <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <span className="mono text-xs text-[var(--muted)]">means:</span>
            <p className="mono mt-1 text-3xl font-bold" style={{ color: cur.color }}>{cur.result}</p>
            <p className="mono mt-2 text-xs text-[var(--muted)]">{cur.note}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ----------------------- step 2 — the two families ------------------------ */

const PRIM_CHIPS = [
  { name: "string", blurb: "text", color: T.string },
  { name: "number", blurb: "math", color: T.number },
  { name: "boolean", blurb: "true / false", color: T.boolean },
  { name: "undefined", blurb: "engine's emptiness", color: T.undefined },
  { name: "null", blurb: "your emptiness", color: T.null },
  { name: "bigint", blurb: "huge integers", color: T.bigint },
  { name: "symbol", blurb: "unique id", color: T.symbol },
];

const OBJ_CHIPS = [
  { name: "{ }", blurb: "key → value", icon: Braces },
  { name: "[ ]", blurb: "ordered lists", icon: Brackets },
  { name: "function", blurb: "reusable code", icon: FunctionSquare },
];

function Families() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Reveal>
        <div className="panel h-full p-6">
          <div className="mb-1 flex items-center gap-2">
            <Copy size={16} className="text-[var(--js)]" />
            <h3 className="display text-lg font-bold">Primitives</h3>
          </div>
          <p className="mono mb-5 text-[11px] uppercase tracking-widest text-[var(--muted)]">copied by value · immutable</p>
          <div className="grid grid-cols-2 gap-2.5">
            {PRIM_CHIPS.map((p) => (
              <div key={p.name} className="type-chip" style={{ "--c": p.color }}>
                <span className="mono text-sm font-bold" style={{ color: p.color }}>{p.name}</span>
                <span className="mono text-[10px] text-[var(--muted)]">{p.blurb}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="panel h-full p-6" style={{ borderColor: `${T.object}40` }}>
          <div className="mb-1 flex items-center gap-2">
            <Link2 size={16} style={{ color: T.object }} />
            <h3 className="display text-lg font-bold">Objects</h3>
          </div>
          <p className="mono mb-5 text-[11px] uppercase tracking-widest text-[var(--muted)]">shared by reference · mutable</p>
          <div className="space-y-2.5">
            {OBJ_CHIPS.map((o) => (
              <div key={o.name} className="type-chip flex-row items-center justify-start gap-3" style={{ "--c": T.object }}>
                <o.icon size={16} style={{ color: T.object }} />
                <span className="mono text-sm font-bold" style={{ color: T.object }}>{o.name}</span>
                <span className="mono text-[11px] text-[var(--muted)]">{o.blurb}</span>
              </div>
            ))}
            <p className="mono pt-1 text-[11px] text-[var(--muted)]">…plus Date, Map, Set, RegExp, and more.</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ----------------------- step 3 — primitive explorer ---------------------- */

const PRIMS = [
  { name: "string", color: T.string, code: 'let name = "Alice";\nlet t = `Hi, ${name}`; // template', note: "Text. Single, double, or backtick quotes — backticks let you embed ${expressions}." },
  { name: "number", color: T.number, code: "let n = 42;\nlet f = 3.14;\nlet bad = 0 / 0; // NaN", note: "Integers and decimals share one type. Special values: Infinity, -Infinity, and NaN." },
  { name: "boolean", color: T.boolean, code: "let on = true;\nlet off = false;", note: "Logic, distilled to two values: true and false." },
  { name: "undefined", color: T.undefined, code: "let x;\nconsole.log(x); // undefined", note: "The engine's emptiness — a variable declared but never given a value." },
  { name: "null", color: T.null, code: "let data = null;", note: "Your emptiness — an intentional “no value” that you assign on purpose." },
  { name: "bigint", color: T.bigint, code: "const big = 9007199254740993n;", note: "Whole numbers beyond Number's safe range. The trailing n makes it a BigInt." },
  { name: "symbol", color: T.symbol, code: "const a = Symbol('id');\nconst b = Symbol('id');\na === b; // false", note: "A guaranteed-unique identifier. Two symbols are never equal — even with the same label." },
];

function PrimitiveExplorer() {
  const [i, setI] = useState(0);
  const p = PRIMS[i];
  return (
    <div className="grid gap-5 md:grid-cols-[200px_1fr]">
      <div className="flex flex-wrap gap-2 md:flex-col">
        {PRIMS.map((pr, idx) => (
          <button key={pr.name} onClick={() => setI(idx)} className={`prim-tab mono ${i === idx ? "active" : ""}`}
            style={i === idx ? { borderColor: pr.color, color: pr.color } : {}}>
            {pr.name}
          </button>
        ))}
      </div>
      <div className="panel p-6">
        <AnimatePresence mode="wait">
          <motion.div key={p.name} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
            <h3 className="mono text-xl font-bold" style={{ color: p.color }}>{p.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.note}</p>
            <div className="mt-4"><Code code={p.code} /></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ----------------------- step 4 — typeof X-ray ---------------------------- */

const PRESETS = [
  { label: '"Hello"', val: "Hello" },
  { label: "42", val: 42 },
  { label: "true", val: true },
  { label: "undefined", val: undefined },
  { label: "null", val: null },
  { label: "10n", val: 10n },
  { label: "Symbol('id')", val: Symbol("id") },
  { label: "{ a: 1 }", val: { a: 1 } },
  { label: "[1, 2, 3]", val: [1, 2, 3] },
  { label: "() => {}", val: () => {} },
];

function flagFor(val, result) {
  if (val === null) return { tone: "err", text: "Famous bug: typeof null is \"object\" — a 30-year-old quirk that can't be fixed." };
  if (Array.isArray(val)) return { tone: "warn", text: "An array is an object, so typeof can't tell them apart. Use Array.isArray() instead." };
  if (result === "function") return { tone: "ok", text: "Functions are callable objects — the one non-\"object\" object type." };
  return null;
}

function TypeofXray() {
  const [i, setI] = useState(0);
  const sel = PRESETS[i];
  const result = typeof sel.val;
  const flag = flagFor(sel.val, result);
  const color = T[result] || T.object;

  return (
    <div className="panel p-6">
      <p className="mono mb-4 text-xs text-[var(--muted)]">drop a value into the scanner</p>
      <div className="mb-6 flex flex-wrap gap-2">
        {PRESETS.map((pr, idx) => (
          <button key={pr.label} onClick={() => setI(idx)} className={`chip mono ${i === idx ? "active" : ""}`}>
            {pr.label}
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-black/30 p-6">
        <AnimatePresence>
          <motion.div key={i} initial={{ x: "-110%" }} animate={{ x: "110%" }} transition={{ duration: 0.5 }}
            className="pointer-events-none absolute inset-y-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${color}33, transparent)` }} />
        </AnimatePresence>
        <div className="flex items-center gap-3">
          <ScanLine size={20} style={{ color }} />
          <span className="mono text-sm text-[var(--muted)]">typeof</span>
          <span className="mono text-sm text-[var(--ink)]">{sel.label}</span>
          <ArrowRight size={16} className="text-[var(--muted)]" />
          <AnimatePresence mode="wait">
            <motion.span key={result + i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="mono text-lg font-bold" style={{ color }}>"{result}"</motion.span>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          {flag && (
            <motion.p key={flag.text} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className={`mono mt-4 text-xs ${flag.tone === "err" ? "text-[var(--err)]" : flag.tone === "warn" ? "text-[var(--lit)]" : "text-[var(--ok)]"}`}>
              {flag.tone === "err" ? "⚠ " : flag.tone === "warn" ? "→ " : "✓ "}{flag.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ----------------------- step 5 — value vs reference ---------------------- */

function ValueVsReference() {
  const [tab, setTab] = useState("value");
  const [step, setStep] = useState(0);
  const reset = (t) => { if (t) setTab(t); setStep(0); };

  const valueCode = "let a = 10;\nlet b = a;\nb = 20;";
  const refCode = "let obj1 = { value: 10 };\nlet obj2 = obj1;\nobj2.value = 20;";

  // value model
  const a = step >= 1 ? 10 : null;
  const b = step >= 2 ? (step >= 3 ? 20 : 10) : null;
  // reference model
  const has1 = step >= 1, has2 = step >= 2;
  const hv = step >= 3 ? 20 : 10;

  return (
    <div className="panel p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="kind-switch mono">
          <button onClick={() => reset("value")} className={tab === "value" ? "active" : ""}
            style={tab === "value" ? { background: T.string, color: "#0a0a0b" } : {}}>by value</button>
          <button onClick={() => reset("reference")} className={tab === "reference" ? "active" : ""}
            style={tab === "reference" ? { background: T.object, color: "#0a0a0b" } : {}}>by reference</button>
        </div>
        <span className="mono text-xs text-[var(--muted)]">{tab === "value" ? "primitives copy" : "objects share"}</span>
      </div>

      <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
        <Code code={tab === "value" ? valueCode : refCode} activeLine={step >= 1 && step <= 3 ? step : null} />

        <div className="flex flex-col gap-4">
          {/* visualization */}
          <div className="vis-stage">
            {tab === "value" ? (
              <div className="flex flex-wrap items-center gap-4">
                <Box name="a" value={a} color={T.string} />
                {has2 && (
                  <>
                    <Copy size={16} className="text-[var(--muted)]" />
                    <Box name="b" value={b} color={T.string} />
                  </>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex flex-col gap-2">
                  {has1 && <RefBox name="obj1" value={hv} />}
                  {has2 && <RefBox name="obj2" value={hv} />}
                </div>
                {(has1 || has2) && <Link2 size={16} style={{ color: T.object }} />}
                {(has1 || has2) && (
                  <motion.div className="heap" animate={step === 3 ? { scale: [1, 1.05, 1] } : {}} transition={{ duration: 0.4 }}>
                    <span className="mono text-[10px] uppercase tracking-widest" style={{ color: T.object }}>heap object</span>
                    <div className="mono mt-1 text-sm">
                      &#123; value:{" "}
                      <AnimatePresence mode="popLayout">
                        <motion.span key={hv} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8, position: "absolute" }} className="text-[var(--num)]">{hv}</motion.span>
                      </AnimatePresence>{" "}
                      &#125;
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>

          {/* readout */}
          <div className="readout mono">
            {tab === "value" ? (
              <>
                <p>a = <span className="text-[var(--num)]">{a ?? "—"}</span> &nbsp; b = <span className="text-[var(--num)]">{b ?? "—"}</span></p>
                {step === 3 && <p className="mt-1 text-[var(--ok)]">✓ a is untouched — b got its own copy.</p>}
              </>
            ) : (
              <>
                <p>obj1.value = <span className="text-[var(--num)]">{has1 ? hv : "—"}</span> &nbsp; obj2.value = <span className="text-[var(--num)]">{has2 ? hv : "—"}</span></p>
                {step === 3 && <p className="mt-1" style={{ color: T.object }}>↯ both changed — they're the same object!</p>}
              </>
            )}
          </div>

          <div className="flex gap-2">
            <button onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step === 3} className="btn-yellow mono flex-1 disabled:opacity-30">
              <StepForward size={14} /> Run next line
            </button>
            <button onClick={() => reset()} className="btn-ghost mono"><RotateCcw size={14} /> Reset</button>
          </div>
        </div>
      </div>

      <p className="mono mt-5 text-[11px] text-[var(--muted)]">
        Want a full sandbox? The standalone Variable Memory Simulator lets you declare any value and watch the heap live.
      </p>
    </div>
  );
}

function Box({ name, value, color }) {
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="vbox" style={{ borderColor: color }}>
      <span className="mono text-[11px] text-[var(--muted)]">{name}</span>
      <div className="relative min-h-[24px]">
        <AnimatePresence mode="popLayout">
          <motion.span key={value} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8, position: "absolute" }} className="mono text-lg font-bold text-[var(--num)]">
            {value ?? "—"}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function RefBox({ name, value }) {
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="vbox flex-row items-center gap-2" style={{ borderColor: T.object }}>
      <span className="mono text-[11px] text-[var(--muted)]">{name}</span>
      <span className="mono text-xs" style={{ color: T.object }}>● ref</span>
    </motion.div>
  );
}

/* -------------------------------- quiz ------------------------------------ */

const QUESTIONS = [
  { code: "console.log(typeof null);", options: ['"null"', '"object"', '"undefined"', '"NaN"'], answer: 1,
    explain: "typeof null returns \"object\" — a famous, unfixable bug dating back to JavaScript's first days." },
  { code: "let a = 10;\nlet b = a;\nb = 20;\nconsole.log(a);", options: ["10", "20", "undefined", "NaN"], answer: 0,
    explain: "Primitives are copied by value. b got its own copy of 10, so reassigning b leaves a untouched." },
  { code: "let obj1 = { value: 10 };\nlet obj2 = obj1;\nobj2.value = 20;\nconsole.log(obj1.value);", options: ["10", "20", "undefined", "Error"], answer: 1,
    explain: "Objects are shared by reference. obj2 points at the same object as obj1, so the change is visible through both." },
  { code: "console.log(Symbol('id') === Symbol('id'));", options: ["true", "false", "undefined", "Error"], answer: 1,
    explain: "Every Symbol is unique. Two symbols with identical descriptions are still different values." },
  { code: "console.log(typeof [1, 2, 3]);", options: ['"array"', '"object"', '"list"', '"number"'], answer: 1,
    explain: "Arrays are a specialised kind of object, so typeof reports \"object\". Use Array.isArray() to detect arrays." },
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

export default function DataTypesSection() {
  return (
    <div className="dt relative w-full">
      <style>{STYLES}</style>
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(247,223,30,.08), transparent 65%)", filter: "blur(30px)" }} />
      </div>

      <div className="relative z-10">
        <Hero />

        <Step n="01" kicker="Why types exist" title="Bits don't know what they are."
          lead="01001000 could be a number, a letter, or a boolean. A data type is the label that tells the computer how to read it — and what operations make sense.">
          <BytesHook />
        </Step>

        <Step n="02" kicker="Two families" title="Everything is a primitive or an object."
          lead="JavaScript is dynamically typed — a variable holds any type, decided at runtime. But every value falls into one of two families, and the difference shapes everything.">
          <Families />
        </Step>

        <Step n="03" kicker="The seven primitives" title="Meet the building blocks."
          lead="Seven immutable types do most of the work. Tap through each one — note how null and undefined describe two different kinds of “nothing.”">
          <PrimitiveExplorer />
        </Step>

        <Step n="04" kicker="typeof X-ray" title="Ask any value what it is."
          lead="The typeof operator reports a value's type as a string — including a few famous surprises.">
          <TypeofXray />
        </Step>

        <Step n="05" kicker="Value vs reference" title="The most important distinction."
          lead="Copy a primitive and you get an independent value. Copy an object and you copy the reference — both names point at the same thing. Run each line and watch.">
          <ValueVsReference />
        </Step>

        <Step n="06" kicker="Check yourself" title="Predict the output.">
          <Quiz />
        </Step>

        <section className="relative overflow-hidden px-6 py-28 text-center">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(247,223,30,.1), transparent 70%)" }} />
          <Reveal className="relative mx-auto max-w-2xl">
            <Sparkles size={26} className="mx-auto mb-5 text-[var(--js)]" />
            <h2 className="display text-3xl font-bold leading-tight sm:text-4xl">You know what's in the box. Now make them interact.</h2>
            <p className="mx-auto mt-4 max-w-lg text-[var(--muted)] leading-relaxed">
              Next: operators — arithmetic, comparison, the famous coercion rules, and why 0.1 + 0.2 isn't 0.3.
            </p>
            <Link to="/operators" className="cta-btn mono mt-9 inline-flex items-center gap-2">Next: Operators <ArrowRight size={17} /></Link>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

.dt {
  --bg: #0a0a0b; --ink: #f6f6f1; --muted: #8d8b83; --line: rgba(246,246,241,.1);
  --js: #f7df1e; --ok: #9cff8b; --err: #ff7a7a; --lit: #ffb86b; --num: #f7df1e;
  --kw: #c79bff; --str: #9cff8b; --com: #6f6f66;
  background: var(--bg); color: var(--ink);
  font-family: 'Outfit', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden;
}
.dt .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }
.dt .mono { font-family: 'JetBrains Mono', monospace; }

.dt .step-num { display: grid; place-items: center; height: 26px; min-width: 26px; padding: 0 6px; border-radius: 7px; background: var(--js); color: #0a0a0b; font-size: 12px; font-weight: 700; }

.dt .panel { background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)); border: 1px solid var(--line); border-radius: 18px; }
.dt .card { background: linear-gradient(165deg, rgba(255,255,255,.045), rgba(255,255,255,.01)); border: 1px solid var(--line); border-radius: 16px; }

.dt .code { background: rgba(0,0,0,.4); border: 1px solid var(--line); border-radius: 12px; padding: 14px; font-size: 13px; line-height: 1.7; overflow-x: auto; }
.dt .code-line { display: flex; gap: 14px; border-radius: 5px; padding: 0 6px; }
.dt .code-line.is-active { background: rgba(247,223,30,.12); box-shadow: inset 2px 0 0 var(--js); }
.dt .ln { color: #44443e; user-select: none; }
.dt .lc { white-space: pre; }
.dt .c-com { color: var(--com); font-style: italic; }
.dt .c-str { color: var(--str); }
.dt .c-kw { color: var(--kw); }
.dt .c-lit { color: var(--lit); }
.dt .c-num { color: var(--num); }

.dt .bit { display: grid; place-items: center; width: 38px; height: 44px; border-radius: 9px; border: 1px solid var(--line); background: rgba(255,255,255,.02); font-family: 'JetBrains Mono', monospace; font-size: 16px; color: var(--muted); }
.dt .bit.on { border-color: rgba(247,223,30,.5); color: var(--js); background: rgba(247,223,30,.08); }

.dt .chip { border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 9px; padding: 7px 12px; font-size: 12px; color: var(--muted); transition: all .15s ease; }
.dt .chip:hover { border-color: rgba(247,223,30,.4); color: var(--ink); }
.dt .chip.active { color: var(--ink); border-color: rgba(247,223,30,.6); }

.dt .type-chip { display: flex; flex-direction: column; gap: 2px; border: 1px solid color-mix(in srgb, var(--c) 28%, transparent); background: color-mix(in srgb, var(--c) 7%, transparent); border-radius: 11px; padding: 11px 13px; }

.dt .prim-tab { text-align: left; border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 9px; padding: 9px 13px; font-size: 13px; color: var(--muted); transition: all .15s ease; }
.dt .prim-tab:hover { border-color: rgba(247,223,30,.4); }
.dt .prim-tab.active { font-weight: 700; }

.dt .kind-switch { display: inline-flex; background: rgba(0,0,0,.35); border: 1px solid var(--line); border-radius: 9px; padding: 3px; }
.dt .kind-switch button { padding: 6px 14px; font-size: 13px; border-radius: 7px; color: var(--muted); transition: all .15s ease; }
.dt .kind-switch button.active { font-weight: 700; }

.dt .vis-stage { min-height: 130px; display: flex; align-items: center; border: 1px dashed var(--line); border-radius: 14px; padding: 18px; background: rgba(255,255,255,.015); }
.dt .vbox { display: flex; flex-direction: column; gap: 3px; border: 1.5px solid; border-radius: 12px; padding: 12px 16px; background: rgba(255,255,255,.02); }
.dt .heap { border: 1px solid color-mix(in srgb, #ffb86b 40%, transparent); background: rgba(255,184,107,.06); border-radius: 12px; padding: 12px 16px; }
.dt .readout { border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; background: rgba(0,0,0,.3); font-size: 13px; }

.dt .btn-yellow { display: inline-flex; align-items: center; justify-content: center; gap: 6px; background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 13px; padding: 9px 16px; border-radius: 9px; transition: transform .15s ease; }
.dt .btn-yellow:hover:not(:disabled) { transform: translateY(-1px); }
.dt .btn-ghost { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ink); border: 1px solid var(--line); background: rgba(255,255,255,.02); padding: 9px 14px; border-radius: 9px; transition: all .15s ease; }
.dt .btn-ghost:hover { border-color: rgba(247,223,30,.4); }

.dt .opt { display: flex; align-items: center; justify-content: center; gap: 7px; border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 10px; padding: 12px; font-size: 13px; color: var(--ink); transition: all .15s ease; }
.dt .opt:hover:not(:disabled) { border-color: rgba(247,223,30,.5); }
.dt .opt.correct { border-color: var(--ok); background: rgba(156,255,139,.12); color: var(--ok); }
.dt .opt.wrong { border-color: var(--err); background: rgba(255,122,122,.12); color: var(--err); }
.dt .opt.dim { opacity: 0.4; }

.dt .cta-btn { background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 14px; padding: 13px 24px; border-radius: 12px; box-shadow: 0 14px 40px -14px rgba(247,223,30,.7); transition: transform .2s ease, box-shadow .2s ease; }
.dt .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 22px 50px -14px rgba(247,223,30,.85); }
`;
