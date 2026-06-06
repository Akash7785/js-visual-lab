import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import {
  Plus,
  Pencil,
  Copy,
  Trash2,
  AlertTriangle,
  Braces,
  Brackets,
  CornerDownRight,
  X,
  Check,
  Database,
  Boxes,
  Variable as VarIcon,
} from "lucide-react";

/**
 * Variable Memory Simulator
 * Stack: React + Tailwind CSS + Framer Motion
 * Deps: npm i framer-motion lucide-react
 *
 * Teaches: let / const / var, primitives vs objects, and — the headline —
 * value vs reference. Primitives are copied by value; objects are shared by
 * reference, so mutating the heap updates every variable that points to it.
 *
 * Self-contained: theme tokens, fonts and helper classes are injected via a
 * scoped <style> tag, so it drops straight into any React + Tailwind app.
 */

/* ----------------------------- helpers (pure) ----------------------------- */

const ID_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const HEAP_COLORS = ["#5ad1ff", "#ff8bd1", "#9cff8b", "#c79bff", "#ffb86b", "#7fe3c4"];

const KIND_INFO = {
  let: "Block-scoped · reassignable",
  const: "Block-scoped · cannot be reassigned",
  var: "Function-scoped · legacy, avoid",
};

function inferType(val) {
  if (val === null) return "null";
  const t = typeof val;
  if (t === "object") return Array.isArray(val) ? "array" : "object";
  return t;
}

function typeofString(jsType) {
  // The famous quirks: typeof null / arrays / objects all report "object".
  if (jsType === "null" || jsType === "array" || jsType === "object") return "object";
  return jsType;
}

// Parse a literal into either a primitive or an object/array spec.
function parseLiteral(raw) {
  const s = raw.trim();
  if (s === "") return { ok: true, kind: "prim", jsType: "undefined", val: undefined };
  if (s === "null") return { ok: true, kind: "prim", jsType: "null", val: null };
  if (s === "undefined") return { ok: true, kind: "prim", jsType: "undefined", val: undefined };
  if (s === "true" || s === "false")
    return { ok: true, kind: "prim", jsType: "boolean", val: s === "true" };
  if (/^-?\d+(\.\d+)?$/.test(s)) return { ok: true, kind: "prim", jsType: "number", val: Number(s) };

  if (s[0] === "{" || s[0] === "[") {
    try {
      const parsed = JSON.parse(s);
      if (parsed && typeof parsed === "object") {
        const isArr = Array.isArray(parsed);
        const entries = isArr
          ? parsed.map((val, i) => [String(i), val])
          : Object.entries(parsed);
        const props = entries.map(([key, val]) => {
          // No nested objects in this sim — flatten them to a string.
          if (val && typeof val === "object")
            return { key, jsType: "string", val: JSON.stringify(val) };
          return { key, jsType: inferType(val), val };
        });
        return { ok: true, kind: "ref", isArr, props };
      }
      return { ok: false, err: "That JSON isn't an object or array." };
    } catch {
      return { ok: false, err: 'Invalid JSON. Try { "x": 1 } or [1, 2, 3].' };
    }
  }

  if ((s[0] === '"' && s.at(-1) === '"') || (s[0] === "'" && s.at(-1) === "'"))
    return { ok: true, kind: "prim", jsType: "string", val: s.slice(1, -1) };

  return { ok: true, kind: "prim", jsType: "string", val: s }; // bare text → string
}

// For heap property values: primitives only (objects collapse to text).
function parsePrimitive(raw) {
  const r = parseLiteral(raw);
  if (!r.ok || r.kind === "ref") return { jsType: "string", val: raw.trim() };
  return { jsType: r.jsType, val: r.val };
}

function valueClass(jsType) {
  switch (jsType) {
    case "number": return "text-[#f7df1e]";
    case "string": return "text-[#9cff8b]";
    case "boolean": return "text-[#c79bff]";
    default: return "text-[#6f6f66]"; // null / undefined
  }
}

function formatValue(jsType, val) {
  if (jsType === "string") return `"${val}"`;
  if (jsType === "null") return "null";
  if (jsType === "undefined") return "undefined";
  return String(val);
}

function previewHeap(entry) {
  const body = entry.props
    .map((p) => {
      const v = formatValue(p.jsType, p.val);
      return entry.kind === "array" ? v : `${p.key}: ${v}`;
    })
    .join(", ");
  const wrapped = entry.kind === "array" ? `[ ${body} ]` : `{ ${body} }`;
  if (entry.props.length === 0) return entry.kind === "array" ? "[ ]" : "{ }";
  return wrapped.length > 42 ? wrapped.slice(0, 41) + "… }" : wrapped;
}

/* ------------------------------ Variable card ----------------------------- */

function VarCard({ variable, heapEntry, color, onReassign, onCopy, onDelete, reduce }) {
  const isRef = variable.refId != null;
  const jsType = isRef ? heapEntry?.kind ?? "object" : variable.prim.jsType;
  const valueKey = isRef ? `o${heapEntry?.v ?? 0}` : `p${variable.v}`;

  const swap = {
    initial: { opacity: 0, y: reduce ? 0 : -6 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : 6, position: "absolute" },
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, filter: "blur(4px)" }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="vms-card relative w-[208px] p-4"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className={`kind-badge kind-${variable.kind}`}>{variable.kind}</span>
        <button onClick={() => onDelete(variable.id)} className="icon-btn" title="Delete">
          <Trash2 size={14} />
        </button>
      </div>

      <div className="mono flex items-baseline gap-2 text-[15px]">
        <span className="font-semibold text-[#f6f6f1]">{variable.name}</span>
        <span className="text-[#6f6f66]">=</span>
      </div>

      {/* value slot */}
      <div className="relative mt-1 min-h-[30px] mono text-[15px]">
        <AnimatePresence mode="popLayout">
          <motion.div key={valueKey} {...swap} className="flex items-center gap-2">
            {isRef ? (
              <span
                className="ref-chip"
                style={{ "--c": color }}
                title={`reference → heap #${heapEntry?.id}`}
              >
                <span className="dot" /> ref&nbsp;
                <span className="opacity-70">#{heapEntry?.id}</span>
                <span className="ml-1.5 truncate text-[#cfcfca]/80">{previewHeap(heapEntry)}</span>
              </span>
            ) : (
              <span className={valueClass(variable.prim.jsType)}>
                {formatValue(variable.prim.jsType, variable.prim.val)}
              </span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mono mt-2 border-t border-[#f6f6f1]/8 pt-2 text-[11px] text-[#6f6f66]">
        typeof {variable.name} → <span className="text-[#8f8f86]">"{typeofString(jsType)}"</span>
        {jsType === "null" && (
          <span className="ml-1 text-[#ffb86b]">⚠ the famous bug</span>
        )}
      </div>

      <div className="mt-3 flex gap-1.5">
        <button onClick={() => onReassign(variable.id)} className="mini-btn">
          <Pencil size={12} /> Reassign
        </button>
        <button onClick={() => onCopy(variable.id)} className="mini-btn">
          <Copy size={12} /> Copy →
        </button>
      </div>
    </motion.div>
  );
}

/* -------------------------------- Heap card ------------------------------- */

function HeapCard({ entry, refCount, onEditProp, onAddProp, reduce }) {
  const controls = useAnimationControls();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduce) return;
    controls.start({
      boxShadow: [
        `0 0 0 1px ${entry.color}55`,
        `0 0 22px 2px ${entry.color}aa`,
        `0 0 0 1px ${entry.color}55`,
      ],
      transition: { duration: 0.6 },
    });
  }, [entry.v]); // eslint-disable-line react-hooks/exhaustive-deps

  const Icon = entry.kind === "array" ? Brackets : Braces;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="heap-card relative w-[236px] p-4"
      style={{ "--c": entry.color, boxShadow: `0 0 0 1px ${entry.color}55` }}
    >
      <motion.div animate={controls} className="pointer-events-none absolute inset-0 rounded-[16px]" />
      <div className="relative">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="mono flex items-center gap-1.5 text-xs font-semibold" style={{ color: entry.color }}>
            <Icon size={14} /> {entry.kind === "array" ? "Array" : "Object"} #{entry.id}
          </span>
          <span
            className={`mono rounded-full px-2 py-0.5 text-[10px] ${
              refCount === 0 ? "bg-[#ff7a7a]/15 text-[#ff7a7a]" : "bg-white/5 text-[#8f8f86]"
            }`}
          >
            {refCount === 0 ? "unreachable" : `${refCount} ref${refCount > 1 ? "s" : ""}`}
          </span>
        </div>

        <div className="mono space-y-1.5 text-[13px]">
          {entry.props.length === 0 && (
            <p className="text-[#6f6f66]">{entry.kind === "array" ? "empty []" : "empty {}"}</p>
          )}
          {entry.props.map((p) => (
            <div key={p.id} className="flex items-center gap-1.5">
              <span className="text-[#8f8f86]">{entry.kind === "array" ? `[${p.key}]` : p.key}</span>
              <span className="text-[#6f6f66]">:</span>
              <button
                onClick={() => onEditProp(entry.id, p.id)}
                className={`rounded px-1 hover:bg-white/8 ${valueClass(p.jsType)}`}
                title="Click to change"
              >
                {formatValue(p.jsType, p.val)}
              </button>
            </div>
          ))}
        </div>

        <button onClick={() => onAddProp(entry.id)} className="mini-btn mt-3">
          <Plus size={12} /> {entry.kind === "array" ? "push" : "add property"}
        </button>
      </div>
    </motion.div>
  );
}

/* --------------------------------- main ----------------------------------- */

export default function VariableMemorySimulator() {
  const reduce = useReducedMotion();
  const idRef = useRef(1);
  const colorRef = useRef(0);
  const nextId = () => idRef.current++;
  const nextColor = () => HEAP_COLORS[colorRef.current++ % HEAP_COLORS.length];

  const [variables, setVariables] = useState([]);
  const [heap, setHeap] = useState([]);
  const [form, setForm] = useState({ kind: "let", name: "", value: "" });
  const [editor, setEditor] = useState(null); // inline editor state
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const flash = (msg, tone = "error") => setToast({ id: Date.now(), msg, tone });

  const gc = (vars, h) => {
    const used = new Set(vars.filter((v) => v.refId != null).map((v) => v.refId));
    return h.filter((e) => used.has(e.id));
  };

  const heapById = (id) => heap.find((e) => e.id === id);

  /* ---- declare ---- */
  function declare() {
    const name = form.name.trim();
    if (!ID_RE.test(name)) return flash("Enter a valid variable name (letters, digits, _ or $).");
    if (variables.some((v) => v.name === name)) return flash(`'${name}' is already declared.`);

    const parsed = parseLiteral(form.value);
    if (!parsed.ok) return flash(parsed.err);
    if (form.kind === "const" && form.value.trim() === "")
      return flash("SyntaxError: Missing initializer in const declaration.");

    if (parsed.kind === "ref") {
      const entry = {
        id: nextId(),
        kind: parsed.isArr ? "array" : "object",
        color: nextColor(),
        v: 0,
        props: parsed.props.map((p) => ({ id: nextId(), ...p })),
      };
      setHeap((h) => [...h, entry]);
      setVariables((vs) => [...vs, { id: nextId(), name, kind: form.kind, refId: entry.id, v: 0 }]);
    } else {
      setVariables((vs) => [
        ...vs,
        { id: nextId(), name, kind: form.kind, prim: { jsType: parsed.jsType, val: parsed.val }, v: 0 },
      ]);
    }
    setForm((f) => ({ ...f, name: "", value: "" }));
  }

  /* ---- reassign (respects const) ---- */
  function commitReassign(varId, raw) {
    const target = variables.find((v) => v.id === varId);
    if (!target) return;
    if (target.kind === "const")
      return flash("TypeError: Assignment to constant variable.");

    const parsed = parseLiteral(raw);
    if (!parsed.ok) return flash(parsed.err);

    let newHeap = heap;
    let newVar;
    if (parsed.kind === "ref") {
      const entry = {
        id: nextId(),
        kind: parsed.isArr ? "array" : "object",
        color: nextColor(),
        v: 0,
        props: parsed.props.map((p) => ({ id: nextId(), ...p })),
      };
      newHeap = [...heap, entry];
      newVar = { ...target, refId: entry.id, prim: undefined, v: target.v + 1 };
    } else {
      newVar = { ...target, refId: undefined, prim: { jsType: parsed.jsType, val: parsed.val }, v: target.v + 1 };
    }
    const newVars = variables.map((v) => (v.id === varId ? newVar : v));
    setVariables(newVars);
    setHeap(gc(newVars, newHeap)); // old object may now be unreachable
    setEditor(null);
  }

  /* ---- copy to a new variable (value vs reference) ---- */
  function commitCopy(sourceId, rawName) {
    const name = rawName.trim();
    if (!ID_RE.test(name)) return flash("Enter a valid name for the copy.");
    if (variables.some((v) => v.name === name)) return flash(`'${name}' is already declared.`);
    const src = variables.find((v) => v.id === sourceId);
    if (!src) return;

    const base = { id: nextId(), name, kind: "let", v: 0 };
    const copy = src.refId != null
      ? { ...base, refId: src.refId } // share the SAME heap object → reference
      : { ...base, prim: { ...src.prim } }; // independent copy → value
    setVariables((vs) => [...vs, copy]);
    setEditor(null);
  }

  /* ---- heap mutation (pulses every referencing variable) ---- */
  function commitEditProp(heapId, propId, raw) {
    const parsed = parsePrimitive(raw);
    const newHeap = heap.map((e) =>
      e.id === heapId
        ? { ...e, v: e.v + 1, props: e.props.map((p) => (p.id === propId ? { ...p, ...parsed } : p)) }
        : e
    );
    setHeap(newHeap);
    setVariables((vs) => vs.map((v) => (v.refId === heapId ? { ...v, v: v.v + 1 } : v)));
    setEditor(null);
  }

  function commitAddProp(heapId, key, raw) {
    const entry = heap.find((e) => e.id === heapId);
    if (!entry) return;
    const k = entry.kind === "array" ? String(entry.props.length) : key.trim();
    if (entry.kind === "object" && !k) return flash("Property needs a key.");
    if (entry.kind === "object" && entry.props.some((p) => p.key === k))
      return flash(`Key '${k}' already exists.`);
    const parsed = parsePrimitive(raw);
    const newHeap = heap.map((e) =>
      e.id === heapId
        ? { ...e, v: e.v + 1, props: [...e.props, { id: nextId(), key: k, ...parsed }] }
        : e
    );
    setHeap(newHeap);
    setVariables((vs) => vs.map((v) => (v.refId === heapId ? { ...v, v: v.v + 1 } : v)));
    setEditor(null);
  }

  function deleteVariable(varId) {
    const newVars = variables.filter((v) => v.id !== varId);
    setVariables(newVars);
    setHeap(gc(newVars, heap)); // last reference gone → garbage collected
    if (editor?.varId === varId) setEditor(null);
  }

  const refCount = (heapId) => variables.filter((v) => v.refId === heapId).length;

  /* --------------------------------- view -------------------------------- */
  return (
    <div className="vms relative w-full">
      <style>{STYLES}</style>

      {/* hero heading — matches the other lesson sections */}
      <header className="relative mx-auto max-w-4xl px-6 pb-4 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mono mb-5 inline-flex items-center gap-2 rounded-full border border-[#f7df1e]/30 bg-[#f7df1e]/5 px-3.5 py-1.5 text-xs text-[#f6f6f1]/80">
            <Boxes size={14} className="text-[#f7df1e]" /> Lesson 07 · Memory & References
          </span>
          <h1 className="display text-5xl font-extrabold leading-[1.02] text-[#f6f6f1] sm:text-6xl">
            Memory, <span className="text-[#f7df1e]">made visible.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[#8f8f86] leading-relaxed sm:text-lg">
            Variables become living boxes. Primitives are copied <span className="text-[#9cff8b]">by value</span> and
            split apart; objects are shared <span className="text-[#5ad1ff]">by reference</span>, so mutating the heap
            updates every variable that points to it at once.
          </p>
        </motion.div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-8">
        {/* legend */}
        <div className="mb-6 flex flex-wrap items-center justify-end gap-2">
          <div className="mono flex flex-wrap gap-2 text-[11px]">
            <Legend c="#f7df1e" label="number" />
            <Legend c="#9cff8b" label="string" />
            <Legend c="#c79bff" label="boolean" />
            <Legend c="#6f6f66" label="null/undef" />
          </div>
        </div>

        {/* declare console */}
        <div className="vms-console mb-8 p-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="kind-switch mono">
              {["let", "const", "var"].map((k) => (
                <button
                  key={k}
                  onClick={() => setForm((f) => ({ ...f, kind: k }))}
                  className={form.kind === k ? "active" : ""}
                >
                  {k}
                </button>
              ))}
            </div>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              onKeyDown={(e) => e.key === "Enter" && declare()}
              placeholder="name"
              className="vms-input mono w-28"
            />
            <span className="mono text-[#6f6f66]">=</span>
            <input
              value={form.value}
              onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
              onKeyDown={(e) => e.key === "Enter" && declare()}
              placeholder={`42 · "hi" · true · null · { "x": 1 } · [1, 2]`}
              className="vms-input mono flex-1 min-w-[180px]"
            />
            <button onClick={declare} className="declare-btn mono">
              <Plus size={15} /> Declare
            </button>
          </div>
          <p className="mono mt-2 text-[11px] text-[#6f6f66]">{KIND_INFO[form.kind]} · objects/arrays use JSON syntax</p>
        </div>

        {/* STACK */}
        <SectionLabel icon={VarIcon} title="Variables (stack)" hint="named bindings" />
        <div className="vms-area mb-8 min-h-[120px]">
          {variables.length === 0 ? (
            <EmptyHint text="Declare a variable above to drop a box into memory." />
          ) : (
            <motion.div layout className="flex flex-wrap gap-4">
              <AnimatePresence mode="popLayout">
                {variables.map((v) => (
                  <VarCard
                    key={v.id}
                    variable={v}
                    heapEntry={v.refId != null ? heapById(v.refId) : null}
                    color={v.refId != null ? heapById(v.refId)?.color : undefined}
                    onReassign={(id) => setEditor({ mode: "reassign", varId: id, text: "" })}
                    onCopy={(id) => setEditor({ mode: "copy", varId: id, text: "" })}
                    onDelete={deleteVariable}
                    reduce={reduce}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* HEAP */}
        <SectionLabel icon={Database} title="Heap" hint="where objects actually live" />
        <div className="vms-area min-h-[120px]">
          {heap.length === 0 ? (
            <EmptyHint text="Create an object or array — like { &quot;x&quot;: 1 } — to populate the heap." />
          ) : (
            <motion.div layout className="flex flex-wrap gap-4">
              <AnimatePresence mode="popLayout">
                {heap.map((e) => (
                  <HeapCard
                    key={e.id}
                    entry={e}
                    refCount={refCount(e.id)}
                    onEditProp={(hid, pid) => setEditor({ mode: "editProp", heapId: hid, propId: pid, text: "" })}
                    onAddProp={(hid) => setEditor({ mode: "addProp", heapId: hid, key: "", text: "" })}
                    reduce={reduce}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* inline editor modal */}
      <AnimatePresence>
        {editor && (
          <EditorModal
            editor={editor}
            variables={variables}
            heap={heap}
            onClose={() => setEditor(null)}
            onReassign={commitReassign}
            onCopy={commitCopy}
            onEditProp={commitEditProp}
            onAddProp={commitAddProp}
          />
        )}
      </AnimatePresence>

      {/* toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="vms-toast mono"
          >
            <AlertTriangle size={15} className="shrink-0 text-[#ffb86b]" />
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------ small pieces ------------------------------ */

function Legend({ c, label }) {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-white/4 px-2 py-1">
      <span className="h-2 w-2 rounded-full" style={{ background: c }} /> {label}
    </span>
  );
}

function SectionLabel({ icon: Icon, title, hint }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon size={15} className="text-[#f7df1e]" />
      <h2 className="mono text-sm font-semibold text-[#f6f6f1]">{title}</h2>
      <span className="mono text-[11px] text-[#6f6f66]">// {hint}</span>
    </div>
  );
}

function EmptyHint({ text }) {
  return (
    <div className="mono flex h-[100px] items-center justify-center text-sm text-[#6f6f66]">
      <CornerDownRight size={15} className="mr-2 opacity-50" /> {text}
    </div>
  );
}

function EditorModal({ editor, variables, heap, onClose, onReassign, onCopy, onEditProp, onAddProp }) {
  const [text, setText] = useState("");
  const [key, setKey] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const sourceVar = editor.varId != null ? variables.find((v) => v.id === editor.varId) : null;
  const heapEntry = editor.heapId != null ? heap.find((e) => e.id === editor.heapId) : null;
  const isArrayAdd = editor.mode === "addProp" && heapEntry?.kind === "array";

  const titles = {
    reassign: `Reassign ${sourceVar?.name}`,
    copy: `let copy = ${sourceVar?.name}`,
    editProp: "Change value",
    addProp: heapEntry?.kind === "array" ? "Push element" : "Add property",
  };

  const submit = () => {
    if (editor.mode === "reassign") onReassign(editor.varId, text);
    else if (editor.mode === "copy") onCopy(editor.varId, text);
    else if (editor.mode === "editProp") onEditProp(editor.heapId, editor.propId, text);
    else if (editor.mode === "addProp") onAddProp(editor.heapId, key, text);
  };

  return (
    <motion.div
      className="vms-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <motion.div
        className="vms-modal"
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 14 }}
        transition={{ type: "spring", stiffness: 340, damping: 28 }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 className="mono text-sm font-semibold text-[#f6f6f1]">{titles[editor.mode]}</h3>
          <button onClick={onClose} className="icon-btn"><X size={15} /></button>
        </div>

        {editor.mode === "copy" && sourceVar?.refId != null && (
          <p className="mono mb-3 rounded-lg bg-[#5ad1ff]/10 p-2 text-[11px] text-[#5ad1ff]">
            {sourceVar.name} holds an object — the copy will share the same reference.
          </p>
        )}
        {editor.mode === "copy" && sourceVar && sourceVar.refId == null && (
          <p className="mono mb-3 rounded-lg bg-[#9cff8b]/10 p-2 text-[11px] text-[#9cff8b]">
            {sourceVar.name} is a primitive — the copy gets an independent value.
          </p>
        )}

        <div className="flex flex-col gap-2">
          {editor.mode === "addProp" && !isArrayAdd && (
            <input
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="key"
              className="vms-input mono"
            />
          )}
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder={editor.mode === "copy" ? "new variable name" : 'value — 42, "hi", true…'}
            className="vms-input mono"
          />
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="mini-btn">Cancel</button>
          <button onClick={submit} className="declare-btn mono">
            <Check size={15} /> Confirm
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* --------------------------------- styles --------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

.vms {
  --bg: #0a0a0b; --panel: #111113; --ink: #f6f6f1; --muted: #8f8f86; --js: #f7df1e;
  background:
    radial-gradient(ellipse 60% 50% at 50% 0%, rgba(247,223,30,.08), transparent 60%),
    linear-gradient(var(--bg), var(--bg));
  color: var(--ink);
  font-family: 'Outfit', sans-serif;
  -webkit-font-smoothing: antialiased;
  min-height: 100%;
}
.vms .mono { font-family: 'JetBrains Mono', monospace; }
.vms .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }

.vms .vms-console {
  background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012));
  border: 1px solid rgba(246,246,241,.1);
  border-radius: 16px;
}
.vms .vms-area {
  background: rgba(255,255,255,.015);
  border: 1px dashed rgba(246,246,241,.1);
  border-radius: 16px;
  padding: 18px;
}
.vms .vms-card {
  background: linear-gradient(165deg, rgba(255,255,255,.05), rgba(255,255,255,.015));
  border: 1px solid rgba(246,246,241,.1);
  border-radius: 16px;
}
.vms .heap-card {
  background: linear-gradient(165deg, rgba(255,255,255,.045), rgba(255,255,255,.01));
  border-radius: 16px;
}

.vms .vms-input {
  background: rgba(0,0,0,.35);
  border: 1px solid rgba(246,246,241,.14);
  border-radius: 9px;
  color: var(--ink);
  padding: 9px 12px;
  font-size: 13px;
  outline: none;
  transition: border-color .15s ease;
}
.vms .vms-input:focus { border-color: rgba(247,223,30,.6); }
.vms .vms-input::placeholder { color: #5a5a52; }

.vms .kind-switch { display: inline-flex; background: rgba(0,0,0,.35); border: 1px solid rgba(246,246,241,.14); border-radius: 9px; padding: 3px; }
.vms .kind-switch button { padding: 6px 12px; font-size: 13px; border-radius: 7px; color: var(--muted); transition: all .15s ease; }
.vms .kind-switch button.active { background: var(--js); color: #0a0a0b; font-weight: 600; }

.vms .declare-btn {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--js); color: #0a0a0b; font-weight: 600; font-size: 13px;
  padding: 9px 16px; border-radius: 9px;
  box-shadow: 0 10px 26px -12px rgba(247,223,30,.8);
  transition: transform .15s ease;
}
.vms .declare-btn:hover { transform: translateY(-1px); }

.vms .mini-btn {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; color: var(--muted);
  border: 1px solid rgba(246,246,241,.14); background: rgba(255,255,255,.02);
  padding: 5px 9px; border-radius: 7px; transition: all .15s ease;
  font-family: 'JetBrains Mono', monospace;
}
.vms .mini-btn:hover { border-color: rgba(247,223,30,.5); color: var(--ink); }

.vms .icon-btn { color: #6f6f66; padding: 3px; border-radius: 6px; transition: all .15s ease; }
.vms .icon-btn:hover { color: #ff7a7a; background: rgba(255,122,122,.1); }

.vms .kind-badge {
  font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700;
  padding: 2px 8px; border-radius: 999px; text-transform: lowercase;
}
.vms .kind-let   { background: rgba(90,209,255,.15); color: #5ad1ff; }
.vms .kind-const { background: rgba(247,223,30,.15); color: #f7df1e; }
.vms .kind-var   { background: rgba(255,184,107,.15); color: #ffb86b; }

.vms .ref-chip {
  display: inline-flex; align-items: center; max-width: 100%;
  border: 1px solid var(--c); color: var(--c);
  background: color-mix(in srgb, var(--c) 12%, transparent);
  border-radius: 8px; padding: 3px 8px; font-size: 12px; white-space: nowrap; overflow: hidden;
}
.vms .ref-chip .dot { width: 7px; height: 7px; border-radius: 999px; background: var(--c); margin-right: 6px; }

.vms .vms-overlay {
  position: fixed; inset: 0; z-index: 50;
  background: rgba(5,5,6,.7); backdrop-filter: blur(4px);
  display: grid; place-items: center; padding: 20px;
}
.vms .vms-modal {
  width: 100%; max-width: 360px;
  background: linear-gradient(180deg, #16161a, #101012);
  border: 1px solid rgba(246,246,241,.12); border-radius: 16px; padding: 18px;
  box-shadow: 0 40px 90px -30px rgba(0,0,0,.9);
}
.vms .vms-toast {
  position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); z-index: 60;
  display: flex; align-items: center; gap: 10px; max-width: 90vw;
  background: #1a1a1e; border: 1px solid rgba(255,184,107,.4);
  color: #f6f6f1; font-size: 13px; padding: 11px 16px; border-radius: 11px;
  box-shadow: 0 20px 50px -20px rgba(0,0,0,.8);
}
`;
