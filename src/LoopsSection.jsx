import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Repeat,
  ArrowRight,
  Check,
  X,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  StepForward,
  AlertTriangle,
  Skull,
  Mail,
  ShoppingCart,
  Bell,
  Package,
  ChevronDown,
  Zap,
  Gauge,
} from "lucide-react";

/**
 * Loops — interactive lesson section
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * Self-contained. Matches the Data Types section architecture exactly.
 */

/* ----------------------------- code highlighter --------------------------- */

function renderLine(line) {
  const re =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|if|else|for|while|do|function|return|typeof|new|break|continue|of|in)\b|\b(true|false|null|undefined|NaN|Infinity)\b|\b(\d+\.?\d*n?)\b/g;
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

/* -------------------------------- shared ---------------------------------- */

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
          <Repeat size={14} className="text-[var(--js)]" /> Lesson 05 · Loops
        </span>
        <h1 className="display text-5xl font-extrabold leading-[1.02] sm:text-6xl">
          Teaching JavaScript to <span className="text-[var(--js)]">repeat itself.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[var(--muted)] leading-relaxed sm:text-lg">
          Computers never get tired. Loops are how we ask them to do the same thing again and again —
          without writing the same line twice.
        </p>
      </motion.div>
    </header>
  );
}

/* -------------------- step 1 — why loops exist ---------------------------- */

const USERS = ["Alice", "Bob", "Charlie", "Dana", "Eve"];

const MANUAL_CODE = `console.log("Welcome, Alice!");
console.log("Welcome, Bob!");
console.log("Welcome, Charlie!");
console.log("Welcome, Dana!");
console.log("Welcome, Eve!");`;

const LOOP_CODE = `const users = ["Alice", "Bob", "Charlie", "Dana", "Eve"];

for (let i = 0; i < users.length; i++) {
  console.log("Welcome, " + users[i] + "!");
}`;

function WhyLoopsExist() {
  const [mode, setMode] = useState("manual");

  return (
    <div className="panel p-6">
      <p className="mono mb-4 text-xs text-[var(--muted)]">send a welcome message to every user</p>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {USERS.map((u, i) => (
            <motion.div
              key={u}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="user-chip mono"
            >
              {u}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mb-5 flex items-center gap-2">
        <div className="kind-switch mono">
          <button onClick={() => setMode("manual")} className={mode === "manual" ? "active" : ""}
            style={mode === "manual" ? { background: "var(--err)", color: "#0a0a0b" } : {}}>
            manual
          </button>
          <button onClick={() => setMode("loop")} className={mode === "loop" ? "active" : ""}
            style={mode === "loop" ? { background: "var(--ok)", color: "#0a0a0b" } : {}}>
            with a loop
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.span key={mode} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
            className="mono text-xs" style={{ color: mode === "manual" ? "var(--err)" : "var(--ok)" }}>
            {mode === "manual" ? `${USERS.length} lines — and what if there are 1000 users?` : `${3} lines — scales to any number of users`}
          </motion.span>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={mode} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
          <Code code={mode === "manual" ? MANUAL_CODE : LOOP_CODE} />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {mode === "manual" && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <p className="mt-5 border-l-2 border-[var(--js)] pl-3 text-sm leading-relaxed text-[var(--muted)]">
              There must be a better way. What if the list changes? What if there are 10,000 users?
              <span className="mt-1 block font-semibold text-[var(--js)]">Loops solve this.</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------- step 2 — the loop machine --------------------------- */

const MACHINE_NODES = [
  { id: "start", label: "Start", x: 200, y: 30 },
  { id: "init", label: "Initialize", x: 200, y: 100 },
  { id: "cond", label: "Condition?", x: 200, y: 185 },
  { id: "body", label: "Run Code", x: 200, y: 270 },
  { id: "update", label: "Update", x: 200, y: 345 },
  { id: "exit", label: "Exit", x: 360, y: 185 },
];

function LoopMachine() {
  const [activeNode, setActiveNode] = useState(0);
  const timerRef = useRef(null);
  const [running, setRunning] = useState(true);
  // cycle: 0=start, 1=init, 2=cond, 3=body, 4=update, then back to 2
  const sequence = [0, 1, 2, 3, 4, 2, 3, 4, 2, 3, 4, 2, 5];

  useEffect(() => {
    if (!running) return;
    let idx = 0;
    setActiveNode(sequence[0]);
    timerRef.current = setInterval(() => {
      idx = (idx + 1) % sequence.length;
      setActiveNode(sequence[idx]);
    }, 700);
    return () => clearInterval(timerRef.current);
  }, [running]);

  const nodeColor = (i) => {
    if (i === activeNode) {
      if (i === 5) return "var(--err)";
      if (i === 2) return "var(--boolean)";
      return "var(--js)";
    }
    return "var(--line)";
  };

  return (
    <div className="panel p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="mono text-xs text-[var(--muted)]">watch how a loop thinks</p>
        <button onClick={() => setRunning((r) => !r)} className="btn-ghost mono text-xs">
          {running ? <><Pause size={12} /> pause</> : <><Play size={12} /> play</>}
        </button>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 440 400" className="w-full max-w-[420px]" style={{ height: "auto" }}>
          {/* arrows */}
          <line x1="200" y1="52" x2="200" y2="88" stroke="rgba(246,246,241,.15)" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
          <line x1="200" y1="122" x2="200" y2="163" stroke="rgba(246,246,241,.15)" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
          <line x1="200" y1="207" x2="200" y2="248" stroke="rgba(246,246,241,.15)" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
          <line x1="200" y1="292" x2="200" y2="323" stroke="rgba(246,246,241,.15)" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
          {/* loop-back arrow */}
          <path d="M 140 345 Q 90 345 90 185 Q 90 163 140 163" fill="none" stroke="rgba(246,246,241,.15)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrowhead)" />
          {/* exit arrow */}
          <line x1="260" y1="185" x2="330" y2="185" stroke="rgba(246,246,241,.15)" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
          <text x="290" y="178" fill="var(--err)" fontSize="10" fontFamily="JetBrains Mono" textAnchor="middle">false</text>
          <text x="215" y="230" fill="var(--ok)" fontSize="10" fontFamily="JetBrains Mono">true</text>

          <defs>
            <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="rgba(246,246,241,.3)" />
            </marker>
          </defs>

          {/* nodes */}
          {MACHINE_NODES.map((node, i) => {
            const isActive = i === activeNode;
            const isCond = i === 2;
            const isExit = i === 5;
            const w = isCond ? 100 : isExit ? 80 : 100;
            const h = isCond ? 44 : 32;
            return (
              <g key={node.id}>
                {isCond ? (
                  <g transform={`translate(${node.x}, ${node.y})`}>
                    <polygon
                      points={`0,-24 55,0 0,24 -55,0`}
                      fill={isActive ? "rgba(199,155,255,.15)" : "rgba(255,255,255,.03)"}
                      stroke={isActive ? "#c79bff" : "rgba(246,246,241,.12)"}
                      strokeWidth={isActive ? 2 : 1}
                    />
                    {isActive && (
                      <polygon
                        points={`0,-24 55,0 0,24 -55,0`}
                        fill="none"
                        stroke="#c79bff"
                        strokeWidth={2}
                        opacity={0.5}
                      >
                        <animate attributeName="opacity" values="0.5;0;0.5" dur="1.2s" repeatCount="indefinite" />
                      </polygon>
                    )}
                    <text y="5" textAnchor="middle" fill={isActive ? "#c79bff" : "var(--muted)"} fontSize="11" fontFamily="JetBrains Mono" fontWeight={isActive ? 700 : 400}>
                      {node.label}
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect
                      x={node.x - w / 2} y={node.y - h / 2}
                      width={w} height={h} rx={isExit ? 16 : 9}
                      fill={isActive ? (isExit ? "rgba(255,122,122,.12)" : "rgba(247,223,30,.1)") : "rgba(255,255,255,.03)"}
                      stroke={isActive ? (isExit ? "var(--err)" : "var(--js)") : "rgba(246,246,241,.12)"}
                      strokeWidth={isActive ? 2 : 1}
                    />
                    <text x={node.x} y={node.y + 4} textAnchor="middle"
                      fill={isActive ? (isExit ? "var(--err)" : "var(--js)") : "var(--muted)"}
                      fontSize="11" fontFamily="JetBrains Mono" fontWeight={isActive ? 700 : 400}>
                      {node.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* -------------------- step 3 — for loop visualizer ★ --------------------- */

const FOR_CODE = `for (let i = 1; i <= 5; i++) {
  console.log("Iteration " + i);
}`;

// phases: idle, init, cond, body, inc, done
function ForLoopVisualizer() {
  const [phase, setPhase] = useState("idle");
  const [i, setI] = useState(0);
  const [iteration, setIteration] = useState(0);
  const [condResult, setCondResult] = useState(null);
  const [output, setOutput] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const timerRef = useRef(null);
  const stateRef = useRef({ phase: "idle", i: 0, iteration: 0, output: [] });

  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    setPhase("idle");
    setI(0);
    setIteration(0);
    setCondResult(null);
    setOutput([]);
    setPlaying(false);
    stateRef.current = { phase: "idle", i: 0, iteration: 0, output: [] };
  }, []);

  const stepOnce = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === "idle" || s.phase === "init") {
      // initialize
      s.i = 1;
      s.phase = "cond";
      s.iteration = 0;
      setPhase("init");
      setI(1);
      setCondResult(null);
      setTimeout(() => {
        setPhase("cond");
      }, 200);
      return;
    }
    if (s.phase === "cond") {
      const result = s.i <= 5;
      setCondResult(result);
      if (!result) {
        s.phase = "done";
        setPhase("done");
        setPlaying(false);
        clearInterval(timerRef.current);
        return;
      }
      s.phase = "body";
      setTimeout(() => setPhase("body"), 200);
      return;
    }
    if (s.phase === "body") {
      s.output = [...s.output, `Iteration ${s.i}`];
      s.iteration += 1;
      setOutput([...s.output]);
      setIteration(s.iteration);
      s.phase = "inc";
      setTimeout(() => setPhase("inc"), 200);
      return;
    }
    if (s.phase === "inc") {
      s.i += 1;
      setI(s.i);
      s.phase = "cond";
      setTimeout(() => {
        setPhase("cond");
        setCondResult(null);
      }, 200);
      return;
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (phase === "done") { reset(); return; }
    if (playing) {
      clearInterval(timerRef.current);
      setPlaying(false);
    } else {
      setPlaying(true);
      stepOnce();
      timerRef.current = setInterval(() => stepOnce(), 1000 / speed);
    }
  }, [playing, phase, speed, stepOnce, reset]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (playing) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => stepOnce(), 1000 / speed);
    }
  }, [speed, playing, stepOnce]);

  const activeLine =
    phase === "init" ? 1 :
    phase === "cond" ? 1 :
    phase === "body" ? 2 :
    phase === "inc" ? 1 :
    null;

  const segColors = {
    init: "#5ad1ff",
    cond: "#c79bff",
    inc: "#ffb86b",
    body: "#9cff8b",
  };

  return (
    <div className="panel p-6">
      {/* for-loop anatomy */}
      <div className="mb-5 rounded-xl border border-[var(--line)] bg-black/30 p-4">
        <p className="mono mb-2 text-[10px] uppercase tracking-widest text-[var(--muted)]">active segment</p>
        <div className="mono text-sm leading-relaxed">
          <span className="text-[var(--kw)]">for</span>
          <span className="text-[var(--muted)]"> (</span>
          <span className="for-seg" style={{ background: phase === "init" ? `${segColors.init}22` : "transparent", borderColor: phase === "init" ? segColors.init : "transparent", color: phase === "init" ? segColors.init : "var(--ink)" }}>
            let i = 1
          </span>
          <span className="text-[var(--muted)]">; </span>
          <span className="for-seg" style={{ background: phase === "cond" ? `${segColors.cond}22` : "transparent", borderColor: phase === "cond" ? segColors.cond : "transparent", color: phase === "cond" ? segColors.cond : "var(--ink)" }}>
            i &lt;= 5
          </span>
          <span className="text-[var(--muted)]">; </span>
          <span className="for-seg" style={{ background: phase === "inc" ? `${segColors.inc}22` : "transparent", borderColor: phase === "inc" ? segColors.inc : "transparent", color: phase === "inc" ? segColors.inc : "var(--ink)" }}>
            i++
          </span>
          <span className="text-[var(--muted)]">) {"{"}</span>
        </div>
        <div className="mono ml-4 text-sm" style={{ color: phase === "body" ? segColors.body : "var(--ink)" }}>
          <span className="for-seg" style={{ background: phase === "body" ? `${segColors.body}22` : "transparent", borderColor: phase === "body" ? segColors.body : "transparent" }}>
            console.log("Iteration " + i);
          </span>
        </div>
        <div className="mono text-sm text-[var(--muted)]">{"}"}</div>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { label: "init", color: segColors.init },
            { label: "condition", color: segColors.cond },
            { label: "body", color: segColors.body },
            { label: "increment", color: segColors.inc },
          ].map((s) => (
            <span key={s.label} className="mono text-[10px]" style={{ color: s.color }}>● {s.label}</span>
          ))}
        </div>
      </div>

      {/* state dashboard */}
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="stat-box">
          <span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">value of i</span>
          <AnimatePresence mode="popLayout">
            <motion.span key={i} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8, position: "absolute" }}
              className="mono text-2xl font-bold text-[var(--js)]">{phase === "idle" ? "—" : i}</motion.span>
          </AnimatePresence>
        </div>
        <div className="stat-box">
          <span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">iteration</span>
          <span className="mono text-2xl font-bold text-[var(--ink)]">{iteration || "—"}</span>
        </div>
        <div className="stat-box">
          <span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">condition</span>
          <AnimatePresence mode="wait">
            {condResult !== null ? (
              <motion.span key={String(condResult)} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                className="mono text-lg font-bold" style={{ color: condResult ? "var(--ok)" : "var(--err)" }}>
                {condResult ? "true ✓" : "false ✗"}
              </motion.span>
            ) : (
              <span className="mono text-lg text-[var(--muted)]">—</span>
            )}
          </AnimatePresence>
        </div>
        <div className="stat-box">
          <span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">phase</span>
          <span className="mono text-sm font-bold" style={{
            color: phase === "idle" ? "var(--muted)" : phase === "done" ? "var(--ok)" :
              phase === "init" ? segColors.init : phase === "cond" ? segColors.cond :
              phase === "body" ? segColors.body : segColors.inc
          }}>
            {phase === "idle" ? "ready" : phase}
          </span>
        </div>
      </div>

      {/* progress bar */}
      <div className="mb-5">
        <div className="mb-1 flex justify-between">
          <span className="mono text-[10px] text-[var(--muted)]">progress</span>
          <span className="mono text-[10px] text-[var(--muted)]">{iteration} / 5</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/5">
          <motion.div className="h-full rounded-full bg-[var(--js)]" animate={{ width: `${(iteration / 5) * 100}%` }} transition={{ duration: 0.3 }} />
        </div>
      </div>

      {/* output log */}
      <div className="mb-5 rounded-xl border border-[var(--line)] bg-black/40 p-4">
        <p className="mono mb-2 text-[10px] uppercase tracking-widest text-[var(--muted)]">console output</p>
        <div className="max-h-[140px] overflow-y-auto">
          {output.length === 0 ? (
            <p className="mono text-xs text-[var(--muted)]">waiting for execution…</p>
          ) : (
            output.map((line, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                className="mono text-sm text-[var(--ok)]">
                &gt; {line}
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={togglePlay} className="btn-yellow mono flex-1 sm:flex-none">
          {phase === "done" ? <><RotateCcw size={14} /> Restart</> :
           playing ? <><Pause size={14} /> Pause</> : <><Play size={14} /> {phase === "idle" ? "Run" : "Resume"}</>}
        </button>
        <button onClick={() => { if (phase !== "done") stepOnce(); }} disabled={playing || phase === "done"} className="btn-ghost mono disabled:opacity-30">
          <StepForward size={14} /> Step
        </button>
        <button onClick={reset} className="btn-ghost mono"><RotateCcw size={14} /> Reset</button>
        <div className="ml-auto flex items-center gap-1">
          <Gauge size={12} className="text-[var(--muted)]" />
          {[0.5, 1, 2].map((s) => (
            <button key={s} onClick={() => setSpeed(s)}
              className={`chip mono text-[11px] ${speed === s ? "active" : ""}`}
              style={speed === s ? { borderColor: "var(--js)", color: "var(--js)" } : {}}>
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------- step 4 — anatomy breakdown ------------------------- */

const ANATOMY_STEPS = [
  { n: 1, label: "Create counter", desc: "let i = 1 — runs once before the loop starts.", color: "#5ad1ff", part: "init" },
  { n: 2, label: "Check condition", desc: "i <= 5 — evaluated before every iteration. If false, exit.", color: "#c79bff", part: "cond" },
  { n: 3, label: "Run the body", desc: "The code block executes while the condition is true.", color: "#9cff8b", part: "body" },
  { n: 4, label: "Update counter", desc: "i++ — runs after each iteration, then loops back to step 2.", color: "#ffb86b", part: "inc" },
];

function ForLoopBreakdown() {
  const [active, setActive] = useState(0);

  return (
    <div className="panel p-6">
      {/* colored anatomy */}
      <div className="mb-6 rounded-xl border border-[var(--line)] bg-black/30 p-4">
        <div className="mono text-sm">
          <span className="text-[var(--kw)]">for</span>
          <span className="text-[var(--muted)]"> (</span>
          <span className="for-seg" style={{ background: active === 0 ? "#5ad1ff22" : "transparent", borderColor: active === 0 ? "#5ad1ff" : "transparent", color: active === 0 ? "#5ad1ff" : "var(--ink)" }}>
            let i = 1
          </span>
          <span className="text-[var(--muted)]">; </span>
          <span className="for-seg" style={{ background: active === 1 ? "#c79bff22" : "transparent", borderColor: active === 1 ? "#c79bff" : "transparent", color: active === 1 ? "#c79bff" : "var(--ink)" }}>
            i &lt;= 5
          </span>
          <span className="text-[var(--muted)]">; </span>
          <span className="for-seg" style={{ background: active === 3 ? "#ffb86b22" : "transparent", borderColor: active === 3 ? "#ffb86b" : "transparent", color: active === 3 ? "#ffb86b" : "var(--ink)" }}>
            i++
          </span>
          <span className="text-[var(--muted)]">) {"{"}</span>
        </div>
        <div className="mono ml-4 text-sm">
          <span className="for-seg" style={{ background: active === 2 ? "#9cff8b22" : "transparent", borderColor: active === 2 ? "#9cff8b" : "transparent", color: active === 2 ? "#9cff8b" : "var(--ink)" }}>
            console.log(i);
          </span>
        </div>
        <div className="mono text-sm text-[var(--muted)]">{"}"}</div>
      </div>

      {/* step cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {ANATOMY_STEPS.map((step, idx) => (
          <Reveal key={idx} delay={idx * 0.08}>
            <button onClick={() => setActive(idx)}
              className={`card w-full p-4 text-left transition-all ${active === idx ? "ring-1" : ""}`}
              style={active === idx ? { borderColor: step.color, boxShadow: `0 0 20px ${step.color}15` } : {}}>
              <div className="mb-1 flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-md text-[10px] font-bold" style={{ background: step.color, color: "#0a0a0b" }}>{step.n}</span>
                <span className="mono text-sm font-bold" style={{ color: step.color }}>{step.label}</span>
              </div>
              <p className="mono text-[11px] leading-relaxed text-[var(--muted)]">{step.desc}</p>
            </button>
          </Reveal>
        ))}
      </div>

      <p className="mono mt-5 text-center text-[11px] text-[var(--muted)]">
        flow: <span style={{ color: "#5ad1ff" }}>init</span> → <span style={{ color: "#c79bff" }}>condition</span> → <span style={{ color: "#9cff8b" }}>body</span> → <span style={{ color: "#ffb86b" }}>increment</span> → <span style={{ color: "#c79bff" }}>condition</span> → …
      </p>
    </div>
  );
}

/* -------------------- step 5 — while loop simulator ----------------------- */

const WHILE_CODE = `let count = 1;

while (count <= 5) {
  console.log(count);
  count++;
}`;

function WhileLoopSimulator() {
  const [count, setCount] = useState(1);
  const [output, setOutput] = useState([]);
  const [phase, setPhase] = useState("idle"); // idle, check, body, inc, done
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);
  const stateRef = useRef({ count: 1, output: [], phase: "idle" });

  const reset = () => {
    clearInterval(timerRef.current);
    setCount(1); setOutput([]); setPhase("idle"); setPlaying(false);
    stateRef.current = { count: 1, output: [], phase: "idle" };
  };

  const stepOnce = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === "idle" || s.phase === "check") {
      const result = s.count <= 5;
      setPhase("check");
      if (!result) {
        s.phase = "done";
        setTimeout(() => { setPhase("done"); setPlaying(false); clearInterval(timerRef.current); }, 300);
        return;
      }
      s.phase = "body";
      setTimeout(() => setPhase("body"), 200);
      return;
    }
    if (s.phase === "body") {
      s.output = [...s.output, String(s.count)];
      setOutput([...s.output]);
      s.phase = "inc";
      setTimeout(() => setPhase("inc"), 200);
      return;
    }
    if (s.phase === "inc") {
      s.count += 1;
      setCount(s.count);
      s.phase = "check";
      setTimeout(() => setPhase("check"), 200);
      return;
    }
  }, []);

  const togglePlay = () => {
    if (phase === "done") { reset(); return; }
    if (playing) {
      clearInterval(timerRef.current); setPlaying(false);
    } else {
      setPlaying(true); stepOnce();
      timerRef.current = setInterval(() => stepOnce(), 800);
    }
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  const activeLine =
    phase === "check" ? 3 : phase === "body" ? 4 : phase === "inc" ? 5 : null;

  return (
    <div className="panel p-6">
      <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
        <div>
          <Code code={WHILE_CODE} activeLine={activeLine} />
        </div>
        <div className="flex flex-col gap-4">
          {/* memory */}
          <div className="vis-stage flex-col items-start gap-3">
            <span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">memory</span>
            <motion.div className="vbox" style={{ borderColor: "var(--js)" }} animate={phase === "inc" ? { scale: [1, 1.08, 1] } : {}} transition={{ duration: 0.3 }}>
              <span className="mono text-[11px] text-[var(--muted)]">count</span>
              <AnimatePresence mode="popLayout">
                <motion.span key={count} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8, position: "absolute" }}
                  className="mono text-2xl font-bold text-[var(--js)]">{count}</motion.span>
              </AnimatePresence>
            </motion.div>
            {phase === "check" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mono text-xs">
                {count} &lt;= 5 → <span style={{ color: count <= 5 ? "var(--ok)" : "var(--err)" }}>{String(count <= 5)}</span>
              </motion.div>
            )}
          </div>

          {/* output */}
          <div className="readout mono">
            <p className="mb-1 text-[10px] uppercase tracking-widest text-[var(--muted)]">output</p>
            {output.length === 0 ? <span className="text-xs text-[var(--muted)]">—</span> : (
              <div className="flex flex-wrap gap-2">
                {output.map((v, idx) => (
                  <motion.span key={idx} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--js)]/30 bg-[var(--js)]/10 text-sm font-bold text-[var(--js)]">
                    {v}
                  </motion.span>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button onClick={togglePlay} className="btn-yellow mono flex-1">
              {phase === "done" ? <><RotateCcw size={14} /> Restart</> :
               playing ? <><Pause size={14} /> Pause</> : <><Play size={14} /> {phase === "idle" ? "Run" : "Resume"}</>}
            </button>
            <button onClick={() => { if (!playing && phase !== "done") stepOnce(); }} disabled={playing || phase === "done"} className="btn-ghost mono disabled:opacity-30">
              <StepForward size={14} /> Step
            </button>
            <button onClick={reset} className="btn-ghost mono"><RotateCcw size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- step 6 — do-while comparison ----------------------- */

function DoWhileComparator() {
  const [ran, setRan] = useState(false);
  const [whileTrace, setWhileTrace] = useState([]);
  const [doTrace, setDoTrace] = useState([]);

  const run = () => {
    setRan(true);
    // while: count=1, condition count > 5 → false immediately
    setWhileTrace(["Check: 1 > 5 → false", "Loop never executes"]);
    // do-while: run body first, then check
    setDoTrace(["Execute body: log(1)", "Check: 1 > 5 → false", "Loop exits after 1 run"]);
  };

  return (
    <div className="panel p-6">
      <div className="grid gap-5 md:grid-cols-2">
        {/* while */}
        <Reveal>
          <div className="card h-full p-5">
            <div className="mb-1 flex items-center gap-2">
              <span className="mono text-xs font-bold text-[var(--kw)]">while</span>
              <span className="mono text-[10px] text-[var(--muted)]">checks first</span>
            </div>
            <Code code={`let count = 1;\n\nwhile (count > 5) {\n  console.log(count);\n  count++;\n}`} />
            {ran && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 space-y-1 overflow-hidden">
                {whileTrace.map((t, i) => (
                  <motion.p key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.3 }}
                    className="mono text-xs" style={{ color: i === 1 ? "var(--err)" : "var(--muted)" }}>
                    {i === 1 ? "✗ " : "→ "}{t}
                  </motion.p>
                ))}
              </motion.div>
            )}
          </div>
        </Reveal>

        {/* do-while */}
        <Reveal delay={0.1}>
          <div className="card h-full p-5" style={{ borderColor: "rgba(156,255,139,.2)" }}>
            <div className="mb-1 flex items-center gap-2">
              <span className="mono text-xs font-bold text-[var(--ok)]">do...while</span>
              <span className="mono text-[10px] text-[var(--muted)]">runs first</span>
            </div>
            <Code code={`let count = 1;\n\ndo {\n  console.log(count);\n  count++;\n} while (count > 5);`} />
            {ran && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 space-y-1 overflow-hidden">
                {doTrace.map((t, i) => (
                  <motion.p key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.3 }}
                    className="mono text-xs" style={{ color: i === 0 ? "var(--ok)" : i === 2 ? "var(--js)" : "var(--muted)" }}>
                    {i === 0 ? "✓ " : i === 2 ? "★ " : "→ "}{t}
                  </motion.p>
                ))}
              </motion.div>
            )}
          </div>
        </Reveal>
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        {!ran ? (
          <button onClick={run} className="btn-yellow mono"><Play size={14} /> Run both loops</button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-[var(--js)]/30 bg-[var(--js)]/5 px-5 py-3 text-center">
            <p className="mono text-sm font-bold text-[var(--js)]">Key insight</p>
            <p className="mono mt-1 text-xs text-[var(--muted)]">
              do...while <span className="text-[var(--ok)]">always executes at least once</span> — even when the condition is false from the start.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* -------------------- step 7 — infinite loop detector --------------------- */

function InfiniteLoopDetector() {
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);
  const [speed, setSpeed] = useState(50);
  const timerRef = useRef(null);

  const start = () => {
    setRunning(true);
    setCount(0);
    let c = 0;
    let spd = 50;
    const tick = () => {
      c += 1;
      spd = Math.max(1, spd - 0.5);
      setCount(c);
      setSpeed(spd);
      timerRef.current = setTimeout(tick, spd);
    };
    timerRef.current = setTimeout(tick, spd);
  };

  const kill = () => {
    clearTimeout(timerRef.current);
    setRunning(false);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <div className={`panel p-6 transition-all duration-300 ${running ? "infinite-danger" : ""}`}>
      <Code code={`// ⚠ Never do this\nwhile (true) {\n  console.log("I will never stop...");\n}`} />

      <div className="mt-5 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {running ? (
            <motion.div key="counter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <motion.div animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 0.3, repeat: Infinity }}
                className="mb-2 flex items-center justify-center gap-2">
                <AlertTriangle size={20} className="text-[var(--err)]" />
                <span className="mono text-xs font-bold uppercase tracking-widest text-[var(--err)]">infinite loop detected</span>
              </motion.div>
              <motion.p className="mono text-5xl font-bold text-[var(--err)]"
                animate={{ scale: count > 100 ? [1, 1.01, 1] : 1 }}
                transition={{ duration: 0.15, repeat: Infinity }}>
                {count.toLocaleString()}
              </motion.p>
              <p className="mono mt-1 text-xs text-[var(--muted)]">iterations and counting…</p>
              <button onClick={kill} className="btn-kill mono mt-4">
                <Skull size={14} /> Kill Process
              </button>
            </motion.div>
          ) : (
            <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              {count > 0 && <p className="mono mb-3 text-xs text-[var(--muted)]">stopped at {count.toLocaleString()} iterations</p>}
              <button onClick={start} className="btn-yellow mono">
                <AlertTriangle size={14} /> Trigger infinite loop
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* explanation cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { title: "Why it happens", text: "The condition never becomes false. Without a break or update, the loop runs forever.", color: "var(--err)" },
          { title: "Why browsers freeze", text: "JavaScript is single-threaded. An infinite loop blocks the event loop — no clicks, no renders, no escape.", color: "var(--lit)" },
          { title: "How to prevent it", text: "Always ensure your condition will eventually be false. Use break statements as safety nets.", color: "var(--ok)" },
        ].map((c, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="card p-4">
              <p className="mono mb-1 text-xs font-bold" style={{ color: c.color }}>{c.title}</p>
              <p className="mono text-[11px] leading-relaxed text-[var(--muted)]">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* -------------------- step 8 — loop playground ---------------------------- */

function LoopPlayground() {
  const [start, setStart] = useState(1);
  const [end, setEnd] = useState(10);
  const [step, setStep] = useState(1);

  const iters = [];
  if (step > 0 && end >= start) {
    for (let i = start; i <= end && iters.length < 101; i += step) {
      iters.push(i);
    }
  }
  const tooMany = iters.length > 100;
  const code = `for (let i = ${start}; i <= ${end}; i += ${step}) {\n  console.log(i);\n}`;

  return (
    <div className="panel p-6">
      {/* inputs */}
      <div className="mb-5 grid grid-cols-3 gap-4">
        {[
          { label: "Start", value: start, set: setStart },
          { label: "End", value: end, set: setEnd },
          { label: "Step", value: step, set: setStep },
        ].map((inp) => (
          <div key={inp.label}>
            <label className="mono mb-1 block text-[10px] uppercase tracking-widest text-[var(--muted)]">{inp.label}</label>
            <input type="number" value={inp.value}
              onChange={(e) => inp.set(Number(e.target.value) || 0)}
              className="playground-input mono" />
          </div>
        ))}
      </div>

      {/* live code */}
      <Code code={code} />

      {/* output */}
      <div className="mt-4 rounded-xl border border-[var(--line)] bg-black/40 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">output</span>
          <span className="mono text-[10px] text-[var(--muted)]">{tooMany ? "100+" : iters.length} iterations</span>
        </div>
        {step <= 0 ? (
          <p className="mono text-xs text-[var(--err)]">⚠ Step must be greater than 0 to avoid infinite loop</p>
        ) : tooMany ? (
          <p className="mono text-xs text-[var(--lit)]">⚠ Over 100 iterations — showing first 100</p>
        ) : null}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {iters.slice(0, 100).map((v, idx) => (
            <motion.span key={`${v}-${idx}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(idx * 0.02, 1) }}
              className="grid h-8 min-w-[32px] place-items-center rounded-lg border border-[var(--js)]/20 bg-[var(--js)]/8 px-1 text-[11px] font-bold text-[var(--js)]">
              {v}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------- step 9 — real world examples ----------------------- */

const EXAMPLES = [
  {
    icon: Mail, title: "Sending Emails", color: "#5ad1ff",
    code: `const users = ["alice@dev.io", "bob@dev.io", "charlie@dev.io"];\n\nfor (let i = 0; i < users.length; i++) {\n  sendEmail(users[i], "Welcome aboard!");\n  console.log("Sent to " + users[i]);\n}`,
    desc: "Loop through a list of users and send each one a welcome email. Without loops, you'd need a separate line for every single user.",
  },
  {
    icon: Package, title: "Rendering Products", color: "#9cff8b",
    code: `const products = ["Laptop", "Phone", "Tablet"];\n\nfor (let i = 0; i < products.length; i++) {\n  renderCard(products[i]);\n  console.log("Rendered: " + products[i]);\n}`,
    desc: "E-commerce sites loop through product arrays to render each item card on the page. One template, infinite products.",
  },
  {
    icon: ShoppingCart, title: "Processing Orders", color: "#ffb86b",
    code: `const prices = [29.99, 9.99, 49.99];\nlet total = 0;\n\nfor (let i = 0; i < prices.length; i++) {\n  total += prices[i];\n}\nconsole.log("Total: $" + total.toFixed(2));`,
    desc: "Calculate the total price of a shopping cart by looping through every item and accumulating the sum.",
  },
  {
    icon: Bell, title: "Generating Notifications", color: "#c79bff",
    code: `const events = ["Meeting", "Deadline", "Review"];\n\nfor (let i = 0; i < events.length; i++) {\n  notify(\`Reminder: \${events[i]} today\`);\n  console.log("Notified: " + events[i]);\n}`,
    desc: "Push notification systems loop through events and generate alerts using template literals for dynamic messages.",
  },
];

function RealWorldExamples() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {EXAMPLES.map((ex, idx) => {
        const isOpen = expanded === idx;
        return (
          <Reveal key={idx} delay={idx * 0.08}>
            <motion.div layout className="card cursor-pointer overflow-hidden p-5"
              onClick={() => setExpanded(isOpen ? null : idx)}
              style={isOpen ? { borderColor: `${ex.color}50` } : {}}>
              <motion.div layout="position" className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${ex.color}15`, border: `1px solid ${ex.color}30` }}>
                  <ex.icon size={18} style={{ color: ex.color }} />
                </div>
                <div className="flex-1">
                  <h4 className="mono text-sm font-bold" style={{ color: ex.color }}>{ex.title}</h4>
                </div>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                  <ChevronDown size={16} className="text-[var(--muted)]" />
                </motion.div>
              </motion.div>
              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }} className="overflow-hidden">
                    <div className="mt-4">
                      <Code code={ex.code} />
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{ex.desc}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* -------------------------------- quiz ------------------------------------ */

const QUESTIONS = [
  {
    code: "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
    options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2"],
    answer: 0,
    explain: "i starts at 0, runs while i < 3 (0, 1, 2), then i becomes 3 and the condition is false — so it prints 0 1 2.",
  },
  {
    code: "let x = 10;\nwhile (x > 7) {\n  x--;\n}\nconsole.log(x);",
    options: ["7", "8", "10", "6"],
    answer: 0,
    explain: "x decrements each iteration: 10→9→8→7. When x is 7, x > 7 is false, so the loop exits and logs 7.",
  },
  {
    code: "let n = 100;\ndo {\n  console.log(n);\n  n++;\n} while (n < 3);",
    options: ["nothing", "100", "100 101 102", "Error"],
    answer: 1,
    explain: "do...while always runs the body at least once. It logs 100, then checks 101 < 3 — false. Loop exits. Output: 100.",
  },
  {
    code: "for (let i = 0; i < 5; i++) {\n  if (i === 3) break;\n  console.log(i);\n}",
    options: ["0 1 2", "0 1 2 3", "0 1 2 3 4", "3"],
    answer: 0,
    explain: "When i reaches 3, break exits the loop immediately — before console.log runs. So the output is 0 1 2.",
  },
  {
    code: "let sum = 0;\nfor (let i = 1; i <= 4; i++) {\n  sum += i;\n}\nconsole.log(sum);",
    options: ["4", "10", "15", "6"],
    answer: 1,
    explain: "sum accumulates: 0+1=1, 1+2=3, 3+3=6, 6+4=10. The loop adds 1 through 4, totaling 10.",
  },
  {
    code: "for (let i = 1; i <= 2; i++) {\n  for (let j = 1; j <= 2; j++) {\n    console.log(i + '' + j);\n  }\n}",
    options: ["11 12 21 22", "11 22", "12 21", "11 12"],
    answer: 0,
    explain: "The outer loop runs i=1 and i=2. For each, the inner loop runs j=1 and j=2. Result: 11, 12, 21, 22.",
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

export default function LoopsSection() {
  return (
    <div className="loops relative w-full">
      <style>{STYLES}</style>
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(247,223,30,.08), transparent 65%)", filter: "blur(30px)" }} />
      </div>

      <div className="relative z-10">
        <Hero />

        <Step n="01" kicker="The problem" title="Why would you write it five times?"
          lead="Imagine sending a welcome message to every user. Without loops, you write the same line over and over — and pray the list never changes.">
          <WhyLoopsExist />
        </Step>

        <Step n="02" kicker="The mental model" title="How a loop thinks."
          lead="Before you write one, understand the machine. Every loop follows the same four-step cycle — initialize, check, execute, update.">
          <LoopMachine />
        </Step>

        <Step n="03" kicker="The for loop" title="Watch JavaScript count."
          lead="The for loop is the workhorse. Hit play and watch each iteration unfold — initialization, condition check, body execution, and increment — in real time.">
          <ForLoopVisualizer />
        </Step>

        <Step n="04" kicker="Anatomy" title="Three parts, one line."
          lead="Every for loop packs initialization, condition, and update into a single declaration. Tap each part to see what it does.">
          <ForLoopBreakdown />
        </Step>

        <Step n="05" kicker="The while loop" title="Keep going until I say stop."
          lead="A while loop checks its condition before each iteration. If it starts false, the body never runs. Step through and watch the memory change.">
          <WhileLoopSimulator />
        </Step>

        <Step n="06" kicker="do...while" title="Run first, ask later."
          lead="What if you need the code to run at least once — even if the condition is false? That's do...while. Run both and see the difference.">
          <DoWhileComparator />
        </Step>

        <Step n="07" kicker="Danger zone" title="The loop that never ends."
          lead="Forget to update your counter? Set a condition that's always true? Welcome to an infinite loop — the fastest way to crash a browser.">
          <InfiniteLoopDetector />
        </Step>

        <Step n="08" kicker="Playground" title="Build your own loop."
          lead="Change the start value, end value, and step size — see the loop execute instantly. How many iterations does it take?">
          <LoopPlayground />
        </Step>

        <Step n="09" kicker="In the wild" title="Loops are everywhere."
          lead="Sending emails, rendering products, calculating totals, pushing notifications — real applications run loops thousands of times per second.">
          <RealWorldExamples />
        </Step>

        <Step n="10" kicker="Check yourself" title="Predict the output.">
          <Quiz />
        </Step>

        <section className="relative overflow-hidden px-6 py-28 text-center">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(247,223,30,.1), transparent 70%)" }} />
          <Reveal className="relative mx-auto max-w-2xl">
            <Sparkles size={26} className="mx-auto mb-5 text-[var(--js)]" />
            <h2 className="display text-3xl font-bold leading-tight sm:text-4xl">You taught JavaScript to repeat. Now teach it to remember.</h2>
            <p className="mx-auto mt-4 max-w-lg text-[var(--muted)] leading-relaxed">
              Next: functions — reusable blocks of code that take inputs, do work, and hand back results.
            </p>
            <a href="#" className="cta-btn mono mt-9 inline-flex items-center gap-2">Next: Functions <ArrowRight size={17} /></a>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

.loops {
  --bg: #0a0a0b; --ink: #f6f6f1; --muted: #8d8b83; --line: rgba(246,246,241,.1);
  --js: #f7df1e; --ok: #9cff8b; --err: #ff7a7a; --lit: #ffb86b; --num: #f7df1e;
  --kw: #c79bff; --str: #9cff8b; --com: #6f6f66; --boolean: #c79bff;
  background: var(--bg); color: var(--ink);
  font-family: 'Outfit', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden;
}
.loops .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }
.loops .mono { font-family: 'JetBrains Mono', monospace; }

.loops .step-num { display: grid; place-items: center; height: 26px; min-width: 26px; padding: 0 6px; border-radius: 7px; background: var(--js); color: #0a0a0b; font-size: 12px; font-weight: 700; }

.loops .panel { background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)); border: 1px solid var(--line); border-radius: 18px; }
.loops .card { background: linear-gradient(165deg, rgba(255,255,255,.045), rgba(255,255,255,.01)); border: 1px solid var(--line); border-radius: 16px; }

.loops .code { background: rgba(0,0,0,.4); border: 1px solid var(--line); border-radius: 12px; padding: 14px; font-size: 13px; line-height: 1.7; overflow-x: auto; }
.loops .code-line { display: flex; gap: 14px; border-radius: 5px; padding: 0 6px; }
.loops .code-line.is-active { background: rgba(247,223,30,.12); box-shadow: inset 2px 0 0 var(--js); }
.loops .ln { color: #44443e; user-select: none; }
.loops .lc { white-space: pre; }
.loops .c-com { color: var(--com); font-style: italic; }
.loops .c-str { color: var(--str); }
.loops .c-kw { color: var(--kw); }
.loops .c-lit { color: var(--lit); }
.loops .c-num { color: var(--num); }

.loops .chip { border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 9px; padding: 7px 12px; font-size: 12px; color: var(--muted); transition: all .15s ease; cursor: pointer; }
.loops .chip:hover { border-color: rgba(247,223,30,.4); color: var(--ink); }
.loops .chip.active { color: var(--ink); border-color: rgba(247,223,30,.6); }

.loops .kind-switch { display: inline-flex; background: rgba(0,0,0,.35); border: 1px solid var(--line); border-radius: 9px; padding: 3px; }
.loops .kind-switch button { padding: 6px 14px; font-size: 13px; border-radius: 7px; color: var(--muted); transition: all .15s ease; cursor: pointer; }
.loops .kind-switch button.active { font-weight: 700; }

.loops .user-chip { display: grid; place-items: center; padding: 6px 14px; border-radius: 10px; border: 1px solid rgba(247,223,30,.2); background: rgba(247,223,30,.06); font-size: 12px; color: var(--js); }

.loops .for-seg { padding: 2px 6px; border-radius: 6px; border: 1px solid transparent; transition: all .25s ease; }

.loops .stat-box { display: flex; flex-direction: column; gap: 4px; border: 1px solid var(--line); background: rgba(0,0,0,.3); border-radius: 14px; padding: 14px; position: relative; overflow: hidden; }

.loops .vis-stage { min-height: 110px; display: flex; align-items: center; border: 1px dashed var(--line); border-radius: 14px; padding: 18px; background: rgba(255,255,255,.015); }
.loops .vbox { display: flex; flex-direction: column; gap: 3px; border: 1.5px solid; border-radius: 12px; padding: 12px 16px; background: rgba(255,255,255,.02); }
.loops .readout { border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; background: rgba(0,0,0,.3); font-size: 13px; }

.loops .btn-yellow { display: inline-flex; align-items: center; justify-content: center; gap: 6px; background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 13px; padding: 9px 16px; border-radius: 9px; transition: transform .15s ease; cursor: pointer; }
.loops .btn-yellow:hover:not(:disabled) { transform: translateY(-1px); }
.loops .btn-ghost { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ink); border: 1px solid var(--line); background: rgba(255,255,255,.02); padding: 9px 14px; border-radius: 9px; transition: all .15s ease; cursor: pointer; }
.loops .btn-ghost:hover { border-color: rgba(247,223,30,.4); }

.loops .btn-kill { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: #0a0a0b; background: var(--err); padding: 9px 18px; border-radius: 9px; cursor: pointer; transition: transform .15s ease; }
.loops .btn-kill:hover { transform: translateY(-1px); }

.loops .infinite-danger { border-color: var(--err) !important; box-shadow: 0 0 40px rgba(255,122,122,.15), inset 0 0 40px rgba(255,122,122,.03); animation: danger-pulse 0.8s ease-in-out infinite; }
@keyframes danger-pulse {
  0%, 100% { box-shadow: 0 0 40px rgba(255,122,122,.15); }
  50% { box-shadow: 0 0 60px rgba(255,122,122,.25), 0 0 80px rgba(255,122,122,.1); }
}

.loops .playground-input { width: 100%; background: rgba(0,0,0,.4); border: 1px solid var(--line); border-radius: 9px; padding: 10px 12px; font-size: 15px; color: var(--js); outline: none; transition: border-color .15s ease; }
.loops .playground-input:focus { border-color: rgba(247,223,30,.5); }

.loops .opt { display: flex; align-items: center; justify-content: center; gap: 7px; border: 1px solid var(--line); background: rgba(255,255,255,.02); border-radius: 10px; padding: 12px; font-size: 13px; color: var(--ink); transition: all .15s ease; cursor: pointer; }
.loops .opt:hover:not(:disabled) { border-color: rgba(247,223,30,.5); }
.loops .opt.correct { border-color: var(--ok); background: rgba(156,255,139,.12); color: var(--ok); }
.loops .opt.wrong { border-color: var(--err); background: rgba(255,122,122,.12); color: var(--err); }
.loops .opt.dim { opacity: 0.4; }

.loops .cta-btn { background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 14px; padding: 13px 24px; border-radius: 12px; box-shadow: 0 14px 40px -14px rgba(247,223,30,.7); transition: transform .2s ease, box-shadow .2s ease; }
.loops .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 22px 50px -14px rgba(247,223,30,.85); }
`;
