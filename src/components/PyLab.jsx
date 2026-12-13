import { useEffect, useRef, useState } from "react";

// Runs Python in the browser with Pyodide. numpy, pandas, matplotlib, scipy and
// scikit-learn load from the CDN on first use, so nothing is needed on disk.

const VERSION = "0.26.4";
const CDN = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`;

let instance = null;
let booting = null;
let sink = () => {};

const PLOT_HOOK = `
import base64 as _b64
import io as _io
import matplotlib as _mpl
_mpl.use("agg")
import matplotlib.pyplot as _plt
if "_STACKS_FIGS" not in globals():
    _STACKS_FIGS = []
def _stacks_show(*args, **kwargs):
    fig = _plt.gcf()
    buf = _io.BytesIO()
    fig.savefig(buf, format="png", dpi=110, bbox_inches="tight", facecolor="white")
    buf.seek(0)
    _STACKS_FIGS.append(_b64.b64encode(buf.getvalue()).decode())
    _plt.close(fig)
_plt.show = _stacks_show
`;

async function getPython() {
  if (instance) return instance;
  if (booting) return booting;

  booting = new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = `${CDN}pyodide.js`;
    script.async = true;
    script.onload = resolve;
    script.onerror = () =>
      reject(new Error("The Python runtime did not load. Check the internet connection and retry."));
    document.head.appendChild(script);
  })
    .then(() => window.loadPyodide({ indexURL: CDN }))
    .then((py) => {
      py.setStdout({ batched: (line) => sink(line) });
      py.setStderr({ batched: (line) => sink(line) });
      instance = py;
      return py;
    })
    .catch((error) => {
      booting = null;
      throw error;
    });

  return booting;
}

function packagesFor(code) {
  const list = [];
  if (/\bmatplotlib\b|\bpyplot\b/.test(code)) list.push("matplotlib");
  if (/\bpandas\b/.test(code)) list.push("pandas");
  if (/\bnumpy\b/.test(code)) list.push("numpy");
  if (/\bscipy\b/.test(code)) list.push("scipy");
  if (/\bsklearn\b/.test(code)) list.push("scikit-learn");
  return list;
}

const TIMEOUT_NOTE =
  "Python stayed busy too long and was stopped. Keep loops under about a million steps in the browser.";

export default function PyLab({
  initialCode,
  expected,
  editable = true,
  height = 340,
  footer,
}) {
  const [code, setCode] = useState(initialCode);
  const [status, setStatus] = useState("idle"); // idle | boot | packages | run
  const [lines, setLines] = useState([]);
  const [figures, setFigures] = useState([]);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(null);
  const [copied, setCopied] = useState(false);
  const outputRef = useRef(null);

  useEffect(() => {
    setCode(initialCode);
    setLines([]);
    setFigures([]);
    setError("");
    setSeconds(null);
  }, [initialCode]);

  async function run() {
    if (status === "boot" || status === "packages" || status === "run") return;
    setLines([]);
    setFigures([]);
    setError("");
    setSeconds(null);

    const collected = [];
    sink = (line) => {
      collected.push(line);
      setLines([...collected]);
    };

    const started = performance.now();
    setStatus("boot");

    try {
      let py;
      try {
        py = await getPython();
      } catch (bootError) {
        setError(bootError.message);
        setStatus("idle");
        return;
      }

      const packages = packagesFor(code);
      if (packages.length) {
        setStatus("packages");
        await py.loadPackage(packages);
      }

      if (packages.includes("matplotlib")) py.runPython(PLOT_HOOK);

      setStatus("run");
      let result;
      const guarded = setTimeout(() => setError(TIMEOUT_NOTE), 30000);
      try {
        result = await py.runPythonAsync(code);
      } finally {
        clearTimeout(guarded);
      }

      if (result && typeof result.destroy === "function") result.destroy();

      if (packages.includes("matplotlib")) {
        const figs = py.globals.get("_STACKS_FIGS");
        if (figs) {
          const list = figs.toJs ? figs.toJs() : [];
          setFigures(list.map((data) => `data:image/png;base64,${data}`));
          if (figs.destroy) figs.destroy();
        }
        py.runPython("_STACKS_FIGS.clear()");
      }
    } catch (runError) {
      setError(String(runError.message || runError).trim());
    } finally {
      setSeconds((performance.now() - started) / 1000);
      setStatus("idle");
      setLines((prev) => (prev.length ? prev : []) );
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const busy = status !== "idle";
  const statusText =
    status === "boot"
      ? "Starting Python"
      : status === "packages"
        ? "Loading packages"
        : status === "run"
          ? "Running"
          : "";

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="glass overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
          <span className="font-mono text-[0.7rem] text-soft">python 3.12 · pyodide</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={copyCode} className="text-[0.75rem] text-soft hover:text-mist">
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={() => {
                setCode(initialCode);
                setLines([]);
                setFigures([]);
                setError("");
              }}
              className="text-[0.75rem] text-soft hover:text-mist"
            >
              Reset
            </button>
          </div>
        </div>
        <textarea
          value={code}
          onChange={(event) => setCode(event.target.value)}
          spellCheck={false}
          readOnly={!editable}
          aria-label="Python code"
          className="code block w-full resize-y border-0 bg-transparent px-4 py-3.5 text-[#dfe6f7] outline-none focus:ring-0"
          style={{ height }}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-2.5">
          <span className="text-[0.72rem] text-faint">
            {busy
              ? `${statusText}…`
              : "First run loads the runtime. It takes a few seconds."}
          </span>
          <button type="button" className="btn-primary py-1.5 text-[0.82rem]" onClick={run} disabled={busy}>
            {busy ? "Working" : "Run code"}
          </button>
        </div>
      </div>

      <div className="glass flex min-h-[300px] flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <span className="text-[0.72rem] text-soft">Output</span>
          {seconds !== null ? (
            <span className="font-mono text-[0.68rem] text-faint">{seconds.toFixed(2)} s</span>
          ) : null}
        </div>

        <div ref={outputRef} className="flex-1 space-y-4 overflow-auto px-4 py-3.5">
          {error ? (
            <pre className="code whitespace-pre-wrap text-[#ffb3b3]">{error}</pre>
          ) : lines.length === 0 && figures.length === 0 ? (
            <p className="text-sm text-faint">
              {expected
                ? "Run the code to see the result. The expected output is shown below the lab."
                : "Nothing yet. Press Run code."}
            </p>
          ) : null}

          {lines.length ? (
            <pre className="code whitespace-pre-wrap text-[#cfe0ff]">{lines.join("\n")}</pre>
          ) : null}

          {figures.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Plot ${index + 1} from the run`}
              className="w-full rounded-lg border border-white/10 bg-white"
            />
          ))}
        </div>
        {footer ? <div className="border-t border-white/10 px-4 py-3">{footer}</div> : null}
      </div>
    </div>
  );
}
