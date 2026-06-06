import { useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import {
  Lock,
  RefreshCw,
  AlertTriangle,
  Boxes,
  ArrowRight,
  ArrowUp,
  Check,
  X,
  StepForward,
  RotateCcw,
  Layers,
  Variable as VarIcon,
  ShieldCheck,
} from "lucide-react";

/**
 * Variables — interactive lesson section
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * Source of truth: Lecture 02 notes (const / let / var, scope, hoisting,
 * the Temporal Dead Zone, and const mutability). Self-contained styling.
 */

const KINDS = {
  const: { color: "#f7df1e", tag: "use as default" },
  let: { color: "#5ad1ff", tag: "when you must reassign" },
  var: { color: "#ffb86b", tag: "avoid — legacy" },
};

/* ----------------------------- code highlighter --------------------------- */

function renderLine(line) {
  const re =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|var|if|else|for|while|function|return|typeof|new)\b|\b(true|false|null|undefined|NaN|Infinity)\b|\b(\d+\.?\d*)\b/g;
  const out = [];
  let last = 0;
  let m;
  let k = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    let cls = "";
    if (m[1]) cls = "c-com";
    else if (m[2]) cls = "c-str";
    else if (m[3]) cls = "c-kw";
    else if (m[4]) cls = "c-lit";
    else if (m[5]) cls = "c-num";
    out.push(
      <span key={k++} className={cls}>
        {m[0]}
      </span>
    );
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

function KindPicker({ value, onChange, only }) {
  const kinds = only || ["const", "let", "var"];
  return (
    <div className="kind-switch mono">
      {kinds.map((k) => (
        <button
          key={k}
          onClick={() => onChange(k)}
          className={value === k ? "active" : ""}
          style={value === k ? { background: KINDS[k].color, color: "#0a0a0b" } : {}}
        >
          {k}
        </button>
      ))}
    </div>
  );
}

/* --------------------------------- intro ---------------------------------- */

function Hero() {
  return (
    <header className="relative mx-auto max-w-4xl px-6 pb-8 pt-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="mono mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--js)]/30 bg-[var(--js)]/5 px-3.5 py-1.5 text-xs text-[var(--ink)]/80">
          <VarIcon size={14} className="text-[var(--js)]" /> Lesson 02 · Variables
        </span>
        <h1 className="display text-5xl font-extrabold leading-[1.02] sm:text-6xl">
          Boxes <span className="text-[var(--js)]">with names.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[var(--muted)] leading-relaxed sm:text-lg">
          A variable is a labeled box in memory. JavaScript gives you three ways to make one — and the
          difference between them is the source of half its surprises. Let's open every box.
        </p>
      </motion.div>

      <motion.div
        className="mt-12 grid gap-4 sm:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        {[
          { k: "const", icon: Lock, desc: "A locked box. The name points at one value forever." },
          { k: "let", icon: RefreshCw, desc: "An open box. Swap its value whenever you like." },
          { k: "var", icon: AlertTriangle, desc: "A leaky box. Older, looser — and full of traps." },
        ].map(({ k, icon: Icon, desc }) => (
          <motion.div
            key={k}
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -4 }}
            className="card p-6 text-left"
            style={{ borderColor: `${KINDS[k].color}40` }}
          >
            <Icon size={20} style={{ color: KINDS[k].color }} className="mb-4" />
            <h3 className="mono text-lg font-bold" style={{ color: KINDS[k].color }}>{k}</h3>
            <p className="mono mt-0.5 text-[11px] uppercase tracking-wider text-[var(--muted)]">{KINDS[k].tag}</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </header>
  );
}

/* ----------------------- sim 1 — reassignment ----------------------------- */

function ReassignSim() {
  const [kind, setKind] = useState("const");
  const [value, setValue] = useState("100");
  const [draft, setDraft] = useState("200");
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState(null);
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  const c = KINDS[kind].color;

  const reassign = () => {
    if (kind === "const") {
      setResult({ tone: "err", text: "TypeError: Assignment to constant variable." });
      if (!reduce) controls.start({ x: [0, -9, 9, -7, 7, 0] }, { duration: 0.4 });
      return;
    }
    setValue(draft || "undefined");
    setVersion((v) => v + 1);
    setResult({ tone: "ok", text: `score is now ${draft || "undefined"}` });
  };

  return (
    <div className="panel p-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <KindPicker value={kind} onChange={(k) => { setKind(k); setResult(null); }} />
        <span className="mono text-xs text-[var(--muted)]">try to reassign a {kind} variable</span>
      </div>

      <motion.div animate={controls} className="sim-box" style={{ borderColor: c }}>
        <span className="mono text-sm" style={{ color: c }}>{kind}</span>
        <span className="mono text-sm text-[var(--ink)]">score</span>
        <span className="mono text-sm text-[var(--muted)]">=</span>
        <div className="relative min-w-[60px]">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={version}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10, position: "absolute" }}
              transition={{ duration: 0.3 }}
              className="mono text-sm text-[var(--num)]"
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </div>
        {kind === "const" && <Lock size={15} className="ml-auto" style={{ color: c }} />}
      </motion.div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mono text-sm text-[var(--muted)]">score =</span>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} className="sim-input mono w-28" />
        <button onClick={reassign} className="btn-yellow mono">Reassign</button>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.p
            key={result.text}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mono mt-4 text-xs ${result.tone === "err" ? "text-[var(--err)]" : "text-[var(--ok)]"}`}
          >
            {result.tone === "err" ? "✗ " : "✓ "}{result.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------- sim 2 — scope explorer --------------------------- */

function ScopeExplorer() {
  const [kind, setKind] = useState("var");
  const leaks = kind === "var";
  const c = KINDS[kind].color;

  return (
    <div className="panel p-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <KindPicker value={kind} onChange={setKind} />
        <span className="mono text-xs text-[var(--muted)]">declare inside a block, then read it outside</span>
      </div>

      {/* function scope */}
      <div className="scope-box function">
        <span className="scope-label mono">function demo() &#123;</span>

        {/* block scope */}
        <div className="scope-box block">
          <span className="scope-label mono">if (true) &#123;</span>
          <motion.div layout className="sim-box mt-2 w-fit" style={{ borderColor: c }}>
            <span className="mono text-sm" style={{ color: c }}>{kind}</span>
            <span className="mono text-sm">msg</span>
            <span className="mono text-sm text-[var(--muted)]">=</span>
            <span className="mono text-sm text-[var(--str)]">"hi"</span>
          </motion.div>
          <span className="scope-label mono mt-2 block">&#125;</span>
        </div>

        {/* leaked ghost for var */}
        <AnimatePresence>
          {leaks && (
            <motion.div
              key="leak"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-3 flex items-center gap-2"
            >
              <ArrowUp size={15} style={{ color: c }} />
              <span className="mono text-[11px]" style={{ color: c }}>var leaks up to the whole function</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 border-t border-[var(--line)] pt-4">
          <Code code={`console.log(msg);`} numbered={false} />
          <AnimatePresence mode="wait">
            <motion.p
              key={kind}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
              className={`mono mt-2 text-xs ${leaks ? "text-[var(--ok)]" : "text-[var(--err)]"}`}
            >
              {leaks ? '✓ "hi"  — var is function-scoped, so it survives outside the block' : "✗ ReferenceError: msg is not defined  — block-scoped, trapped inside { }"}
            </motion.p>
          </AnimatePresence>
        </div>

        <span className="scope-label mono mt-3 block">&#125;</span>
      </div>
    </div>
  );
}

/* ----------------------- sim 3 — hoisting / TDZ stepper ------------------- */

function trace(kind) {
  // status set by step index; output produced at a step (if any)
  const hoist =
    kind === "var"
      ? { label: "undefined", tone: "lit" }
      : { label: "uninitialized · TDZ", tone: "err" };
  return [
    { line: null, status: hoist, output: null, phase: "Hoisting phase" }, // step 0
    {
      line: 1,
      status: hoist,
      output:
        kind === "var"
          ? { tone: "lit", text: "undefined" }
          : { tone: "err", text: "ReferenceError: Cannot access 'x' before initialization" },
    },
    { line: 2, status: { label: '"hi"', tone: "ok" }, output: null },
    { line: 3, status: { label: '"hi"', tone: "ok" }, output: { tone: "ok", text: '"hi"' } },
  ];
}

function TDZStepper() {
  const [kind, setKind] = useState("let");
  const [step, setStep] = useState(0);
  const steps = trace(kind);
  const cur = steps[step];

  const code = `console.log(x);\n${kind} x = "hi";\nconsole.log(x);`;
  const reset = (k) => { if (k) setKind(k); setStep(0); };

  const toneClass = { lit: "text-[var(--lit)]", err: "text-[var(--err)]", ok: "text-[var(--ok)]" };

  return (
    <div className="panel p-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <KindPicker value={kind} onChange={(k) => reset(k)} />
        <span className="mono text-xs text-[var(--muted)]">step through and watch when x becomes usable</span>
      </div>

      <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
        {/* code + TDZ band */}
        <div className="relative">
          <Code code={code} activeLine={cur.line} />
          {/* TDZ band: lines 1 up to (not incl) line 2 declaration */}
          <div className="mono mt-3 flex items-center gap-2 text-[11px]">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: "var(--err)" }} />
            <span className="text-[var(--muted)]">Temporal Dead Zone (lines before the declaration)</span>
          </div>
        </div>

        {/* state + console */}
        <div className="flex flex-col gap-4">
          <div className="state-chip">
            <span className="mono text-xs text-[var(--muted)]">{cur.phase || `Line ${cur.line}`}</span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="mono text-sm text-[var(--muted)]">x is</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={cur.status.label + step}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className={`mono text-sm font-bold ${toneClass[cur.status.tone]}`}
                >
                  {cur.status.label}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="console-box mono">
            <p className="mb-2 text-[10px] uppercase tracking-widest text-[var(--muted)]">console</p>
            <div className="space-y-1.5">
              {steps.slice(1, step + 1).filter((s) => s.output).length === 0 && (
                <span className="text-[var(--muted)]">—</span>
              )}
              <AnimatePresence>
                {steps.slice(1, step + 1).map(
                  (s, i) =>
                    s.output && (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`text-xs ${toneClass[s.output.tone]}`}
                      >
                        › {s.output.text}
                      </motion.p>
                    )
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              disabled={step === steps.length - 1}
              className="btn-yellow mono flex-1 disabled:opacity-30"
            >
              <StepForward size={14} /> Step
            </button>
            <button onClick={() => reset()} className="btn-ghost mono">
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </div>
      </div>

      <p className="mono mt-4 text-[11px] text-[var(--muted)]">
        Note: with <span className="text-[var(--lit)]">let</span>/<span className="text-[var(--lit)]">const</span>, the
        line-1 access really throws and halts execution — the rest is shown for learning.
      </p>
    </div>
  );
}

/* ----------------------- sim 4 — const mutability ------------------------- */

function MutabilitySim() {
  const PORTS = [3000, 5173, 8000, 4000];
  const [port, setPort] = useState(8080);
  const [i, setI] = useState(0);
  const [result, setResult] = useState(null);
  const controls = useAnimationControls();
  const reduce = useReducedMotion();

  const reassign = () => {
    setResult({ tone: "err", text: "TypeError: Assignment to constant variable." });
    if (!reduce) controls.start({ x: [0, -9, 9, -7, 7, 0] }, { duration: 0.4 });
  };
  const mutate = () => {
    const next = PORTS[i % PORTS.length];
    setPort(next);
    setI((v) => v + 1);
    setResult({ tone: "ok", text: `CONFIG.port → ${next}  (allowed!)` });
  };

  return (
    <div className="panel p-6">
      <p className="mono mb-5 text-xs text-[var(--muted)]">
        const locks the <span className="text-[var(--js)]">reference</span>, not the{" "}
        <span className="text-[var(--js)]">contents</span>.
      </p>

      <motion.div animate={controls} className="sim-box flex-col items-start gap-1" style={{ borderColor: "#f7df1e" }}>
        <div className="flex items-center gap-2">
          <span className="mono text-sm text-[var(--js)]">const</span>
          <span className="mono text-sm">CONFIG</span>
          <span className="mono text-sm text-[var(--muted)]">=</span>
          <span className="mono text-sm text-[var(--muted)]">&#123;</span>
        </div>
        <div className="flex items-center gap-2 pl-6">
          <span className="mono text-sm text-[var(--muted)]">port:</span>
          <div className="relative min-w-[56px]">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={port}
                initial={{ opacity: 0, y: -10, color: "#9cff8b" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, position: "absolute" }}
                className="mono text-sm text-[var(--num)]"
              >
                {port}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        <span className="mono text-sm text-[var(--muted)]">&#125;</span>
      </motion.div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={reassign} className="btn-ghost mono">
          <X size={14} className="text-[var(--err)]" /> CONFIG = &#123;&#125;
        </button>
        <button onClick={mutate} className="btn-yellow mono">
          <Check size={14} /> CONFIG.port = …
        </button>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.p
            key={result.text}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mono mt-4 text-xs ${result.tone === "err" ? "text-[var(--err)]" : "text-[var(--ok)]"}`}
          >
            {result.tone === "err" ? "✗ " : "✓ "}{result.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------- cheat-sheet table ----------------------------- */

const TABLE = [
  { f: "Scope", var: "Function", let: "Block", const: "Block" },
  { f: "Reassignable", var: "Yes", let: "Yes", const: "No" },
  { f: "Redeclarable", var: "Yes", let: "No", const: "No" },
  { f: "Hoisted value", var: "undefined", let: "TDZ", const: "TDZ" },
  { f: "On window", var: "Attaches", let: "No", const: "No" },
  { f: "Modern use", var: "Avoid", let: "Reassign", const: "Default" },
];

function CheatSheet() {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[520px]">
        <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr] gap-2 px-1 pb-2">
          <span className="mono text-xs uppercase tracking-widest text-[var(--muted)]" />
          {["var", "let", "const"].map((k) => (
            <span key={k} className="mono text-center text-xs font-bold uppercase tracking-widest" style={{ color: KINDS[k].color }}>
              {k}
            </span>
          ))}
        </div>
        <motion.div
          className="space-y-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          {TABLE.map((row) => (
            <motion.div
              key={row.f}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-[1.2fr_1fr_1fr_1fr] items-stretch gap-2"
            >
              <div className="flex items-center mono text-xs text-[var(--muted)]">{row.f}</div>
              {["var", "let", "const"].map((k) => (
                <div key={k} className="table-cell mono" style={{ "--c": KINDS[k].color }}>
                  {row[k]}
                </div>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------- quiz ------------------------------------ */

const QUESTIONS = [
  {
    code: `console.log(myVar);\nvar myVar = "Hello";`,
    options: ['"Hello"', "undefined", "ReferenceError", "SyntaxError"],
    answer: 1,
    explain: "var is hoisted and pre-initialized to undefined, so reading it before the line works — and prints undefined.",
  },
  {
    code: `console.log(myLet);\nlet myLet = "test";`,
    options: ["undefined", '"test"', "ReferenceError", "null"],
    answer: 2,
    explain: "let is hoisted but sits in the Temporal Dead Zone until its declaration. Accessing it first throws a ReferenceError.",
  },
  {
    code: `const GREETING = "Hello";\nGREETING = "Hi";`,
    options: ['"Hi"', '"Hello"', "TypeError", "No error"],
    answer: 2,
    explain: "A const binding can't be reassigned — JavaScript throws TypeError: Assignment to constant variable.",
  },
  {
    code: `const CONFIG = { port: 8080 };\nCONFIG.port = 3000;\nconsole.log(CONFIG.port);`,
    options: ["8080", "3000", "TypeError", "undefined"],
    answer: 1,
    explain: "const only freezes the reference, not the object. Mutating a property is perfectly legal, so it logs 3000.",
  },
  {
    code: `if (true) {\n  var leak = "escaped";\n}\nconsole.log(leak);`,
    options: ["ReferenceError", '"escaped"', "undefined", "null"],
    answer: 1,
    explain: "var is function-scoped, not block-scoped, so it leaks straight out of the if-block and logs its value.",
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
                    const isAnswer = oi === q.answer;
                    const isChosen = oi === chosen;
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

export default function VariablesSection() {
  return (
    <div className="vars relative w-full">
      <style>{STYLES}</style>
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(247,223,30,.08), transparent 65%)", filter: "blur(30px)" }} />
      </div>

      <div className="relative z-10">
        <Hero />

        <Step n="01" kicker="Reassignment" title="const won't budge."
          lead="let and var let you swap the value. const refuses — and throws a TypeError if you try. Switch the keyword and find out.">
          <ReassignSim />
        </Step>

        <Step n="02" kicker="Scope" title="Where a variable can be seen."
          lead="let and const live only inside the { } block they're declared in. var ignores blocks entirely — it's scoped to the whole function, so it leaks out.">
          <ScopeExplorer />
        </Step>

        <Step n="03" kicker="Hoisting & the TDZ" title="Why reading it early behaves so differently."
          lead="Declarations are hoisted to the top of their scope. var arrives pre-filled with undefined; let and const arrive but stay locked in the Temporal Dead Zone until their line runs.">
          <TDZStepper />
        </Step>

        <Step n="04" kicker="Mutability" title="const is not the same as frozen."
          lead="A const object can't be reassigned — but its insides are fair game. The lock is on the name, not the contents.">
          <MutabilitySim />
        </Step>

        <Step n="05" kicker="Cheat sheet" title="All three, at a glance.">
          <CheatSheet />
          <Reveal delay={0.1}>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-[var(--js)]/25 bg-[var(--js)]/[0.06] p-4">
              <ShieldCheck size={18} className="shrink-0 text-[var(--js)]" />
              <p className="text-sm text-[var(--ink)]/90">
                Rule of thumb: reach for <span className="mono text-[var(--js)]">const</span> by default,
                <span className="mono text-[#5ad1ff]"> let</span> only when you must reassign, and
                <span className="mono text-[#ffb86b]"> var</span> basically never.
              </p>
            </div>
          </Reveal>
        </Step>

        <Step n="06" kicker="Check yourself" title="Predict the output.">
          <Quiz />
        </Step>

        {/* recap / next */}
        <section className="relative overflow-hidden px-6 py-28 text-center">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(247,223,30,.1), transparent 70%)" }} />
          <Reveal className="relative mx-auto max-w-2xl">
            <Layers size={26} className="mx-auto mb-5 text-[var(--js)]" />
            <h2 className="display text-3xl font-bold leading-tight sm:text-4xl">
              You can name and reshape memory now.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[var(--muted)] leading-relaxed">
              Next up: what actually goes <em>inside</em> those boxes — the seven primitives, objects, and the
              great value-vs-reference divide.
            </p>
            <Link to="/data-types" className="cta-btn mono mt-9 inline-flex items-center gap-2">
              Next: Data Types <ArrowRight size={17} />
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

.vars {
  --bg: #0a0a0b; --ink: #f6f6f1; --muted: #8d8b83; --line: rgba(246,246,241,.1);
  --js: #f7df1e; --ok: #9cff8b; --err: #ff7a7a;
  --kw: #c79bff; --str: #9cff8b; --num: #f7df1e; --lit: #ffb86b; --com: #6f6f66;
  background: var(--bg); color: var(--ink);
  font-family: 'Outfit', sans-serif; -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
.vars .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }
.vars .mono { font-family: 'JetBrains Mono', monospace; }

.vars .step-num {
  display: grid; place-items: center; height: 26px; min-width: 26px; padding: 0 6px;
  border-radius: 7px; background: var(--js); color: #0a0a0b; font-size: 12px; font-weight: 700;
}

.vars .panel { background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)); border: 1px solid var(--line); border-radius: 18px; }
.vars .card { background: linear-gradient(165deg, rgba(255,255,255,.045), rgba(255,255,255,.01)); border: 1px solid var(--line); border-radius: 16px; transition: border-color .25s ease, transform .25s ease; }

.vars .code { background: rgba(0,0,0,.4); border: 1px solid var(--line); border-radius: 12px; padding: 14px 14px; font-size: 13px; line-height: 1.7; overflow-x: auto; }
.vars .code-line { display: flex; gap: 14px; border-radius: 5px; padding: 0 6px; }
.vars .code-line.is-active { background: rgba(247,223,30,.12); box-shadow: inset 2px 0 0 var(--js); }
.vars .ln { color: #44443e; user-select: none; }
.vars .lc { white-space: pre; }
.vars .c-com { color: var(--com); font-style: italic; }
.vars .c-str { color: var(--str); }
.vars .c-kw { color: var(--kw); }
.vars .c-lit { color: var(--lit); }
.vars .c-num { color: var(--num); }

.vars .kind-switch { display: inline-flex; background: rgba(0,0,0,.35); border: 1px solid var(--line); border-radius: 9px; padding: 3px; }
.vars .kind-switch button { padding: 6px 14px; font-size: 13px; border-radius: 7px; color: var(--muted); transition: all .15s ease; }
.vars .kind-switch button.active { font-weight: 700; }

.vars .sim-box { display: flex; align-items: center; gap: 9px; border: 1.5px solid; border-radius: 12px; padding: 14px 16px; background: rgba(255,255,255,.02); }

.vars .sim-input { background: rgba(0,0,0,.35); border: 1px solid var(--line); border-radius: 8px; color: var(--ink); padding: 8px 11px; font-size: 13px; outline: none; }
.vars .sim-input:focus { border-color: rgba(247,223,30,.6); }

.vars .btn-yellow { display: inline-flex; align-items: center; gap: 6px; background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 13px; padding: 9px 16px; border-radius: 9px; transition: transform .15s ease; }
.vars .btn-yellow:hover:not(:disabled) { transform: translateY(-1px); }
.vars .btn-ghost { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ink); border: 1px solid var(--line); background: rgba(255,255,255,.02); padding: 9px 14px; border-radius: 9px; transition: all .15s ease; }
.vars .btn-ghost:hover { border-color: rgba(247,223,30,.4); }

.vars .scope-box { position: relative; border: 1px dashed var(--line); border-radius: 14px; padding: 16px; }
.vars .scope-box.function { background: rgba(138,166,204,.04); }
.vars .scope-box.block { margin-top: 12px; background: rgba(247,223,30,.04); }
.vars .scope-label { color: var(--muted); font-size: 12px; }

.vars .state-chip { border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; background: rgba(255,255,255,.02); }
.vars .console-box { border: 1px solid var(--line); border-radius: 12px; padding: 14px; background: rgba(0,0,0,.4); font-size: 12px; min-height: 96px; }

.vars .table-cell { display: flex; align-items: center; justify-content: center; text-align: center; border-radius: 10px; padding: 12px 8px; font-size: 12px; background: color-mix(in srgb, var(--c) 8%, transparent); border: 1px solid color-mix(in srgb, var(--c) 28%, transparent); color: var(--ink); }

.vars .opt {
  display: flex; align-items: center; justify-content: center; gap: 7px;
  border: 1px solid var(--line); background: rgba(255,255,255,.02);
  border-radius: 10px; padding: 12px; font-size: 13px; color: var(--ink);
  transition: all .15s ease;
}
.vars .opt:hover:not(:disabled) { border-color: rgba(247,223,30,.5); }
.vars .opt.correct { border-color: var(--ok); background: rgba(156,255,139,.12); color: var(--ok); }
.vars .opt.wrong { border-color: var(--err); background: rgba(255,122,122,.12); color: var(--err); }
.vars .opt.dim { opacity: 0.4; }

.vars .cta-btn { background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 14px; padding: 13px 24px; border-radius: 12px; box-shadow: 0 14px 40px -14px rgba(247,223,30,.7); transition: transform .2s ease, box-shadow .2s ease; }
.vars .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 22px 50px -14px rgba(247,223,30,.85); }
`;
