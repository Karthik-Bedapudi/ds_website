import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Clock, FlaskConical } from "lucide-react";
import { findLabBySlug, subjects } from "../data/curriculum.js";
import { useProgress, useStored } from "../lib/store.js";
import { BackLink, EmptyState, Panel } from "../components/ui.jsx";
import PyLab from "../components/PyLab.jsx";

export default function LabDetail() {
  const { slug } = useParams();
  const lab = findLabBySlug(slug);
  const { done, toggleDone, markSeen } = useProgress();
  const [, setLastLab] = useStored("stacks.lastLab", null);
  const [copied, setCopied] = useState(false);
  const labSlug = lab?.slug;

  // Remember the open lab, and count it as seen.
  useEffect(() => {
    if (!labSlug) return;
    markSeen(labSlug);
    setLastLab({ slug: labSlug, at: Date.now() });
  }, [labSlug, markSeen, setLastLab]);

  if (!lab) {
    return (
      <EmptyState
        title="Lab not found"
        body="This experiment is not in the library. Go back to the lab list to pick one."
        action={
          <Link to="/labs" className="btn-ghost">
            Back to labs
          </Link>
        }
      />
    );
  }

  const subject = subjects.find((item) => item.slug === lab.subjectSlug);
  const siblings = subject.labs;
  const index = siblings.findIndex((item) => item.slug === lab.slug);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const isDone = done.includes(lab.slug);
  const isPython = !lab.language || lab.language === "python";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(lab.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <BackLink to={`/labs?subject=${lab.subjectSlug}`}>All labs</BackLink>

      <header className="mb-6">
        <p className="text-sm text-teal">
          {lab.subject} · {subject.code}
        </p>
        <h1 className="mt-2 max-w-[24ch] text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-[2.5rem]">
          {lab.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-soft">{lab.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="chip">
            <Clock size={12} aria-hidden="true" /> {lab.minutes} min
          </span>
          <span className="chip">{lab.parts} {lab.parts > 1 ? "parts" : "part"}</span>
          <span className="chip">{lab.level}</span>
          <button
            type="button"
            onClick={() => toggleDone(lab.slug)}
            className={`chip ${isDone ? "border-teal/50 text-teal" : ""}`}
            aria-pressed={isDone}
          >
            <Check size={12} aria-hidden="true" /> {isDone ? "Done" : "Mark done"}
          </button>
        </div>
      </header>

      {isPython ? (
        <PyLab initialCode={lab.code} expected={lab.output} height={420} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="glass overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <span className="font-mono text-[0.7rem] text-soft">{lab.language}</span>
              <button type="button" onClick={copyCode} className="text-[0.75rem] text-soft hover:text-mist">
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="code overflow-auto px-4 py-3.5 text-[#dfe6f7]" style={{ maxHeight: 460 }}>
              {lab.code}
            </pre>
            <p className="border-t border-white/10 px-4 py-2.5 text-[0.72rem] text-faint">
              This one needs a cloud account. Paste it in the console or CLI to try it.
            </p>
          </div>
          <div className="glass">
            <div className="border-b border-white/10 px-4 py-2.5 text-[0.72rem] text-soft">
              Expected result
            </div>
            <p className="px-4 py-3.5 text-sm leading-relaxed text-[#c3cde2]">{lab.output}</p>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel>
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <FlaskConical size={15} className="text-teal" aria-hidden="true" />
            Expected output
          </h2>
          {isPython ? (
            <pre className="code mt-3 whitespace-pre-wrap rounded-lg border border-white/10 bg-black/25 p-3.5 text-[0.78rem] text-[#a9b8d4]">
              {lab.output}
            </pre>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-soft">{lab.output}</p>
          )}
        </Panel>

        <Panel>
          <h2 className="text-sm font-semibold">What this teaches</h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-[1.75] text-[#c3cde2]">{lab.notes}</p>
        </Panel>
      </div>

      <nav className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm">
        {prev ? (
          <Link to={`/labs/${prev.slug}`} className="btn-ghost">
            <span aria-hidden="true">←</span> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/labs/${next.slug}`} className="btn-ghost">
            {next.title} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link to="/playground" className="btn-ghost">
            Try the Python bench
          </Link>
        )}
      </nav>
    </div>
  );
}
