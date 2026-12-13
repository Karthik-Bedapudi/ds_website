import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { allLabs, subjects } from "../data/curriculum.js";
import { useProgress } from "../lib/store.js";
import { Meter, PageHead, Panel, SectionTitle } from "../components/ui.jsx";

export default function Labs() {
  const [params, setParams] = useSearchParams();
  const active = params.get("subject") || "all";
  const { done, toggleDone } = useProgress();
  const [level, setLevel] = useState("all");

  const levels = useMemo(() => ["all", ...new Set(allLabs.map((lab) => lab.level))], []);

  const labs = allLabs.filter(
    (lab) => (active === "all" || lab.subjectSlug === active) && (level === "all" || lab.level === level),
  );

  const doneCount = allLabs.filter((lab) => done.includes(lab.slug)).length;
  const parts = allLabs.reduce((n, lab) => n + lab.parts, 0);

  return (
    <div>
      <PageHead
        kicker="Lab record"
        title="Sixteen experiments, ready to run."
        lead="Each experiment has the code, the output it should give and a note on why it works. Python labs run in the page. Cloud labs show the command and the expected state."
      />

      <Panel className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-xs">
          <Meter value={(doneCount / allLabs.length) * 100} label={`${doneCount} of ${allLabs.length} labs done`} />
          <p className="mt-2 text-xs text-faint">{parts} parts across both subjects</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setParams({})}
            className={`chip ${active === "all" ? "border-violet/50 text-white" : ""}`}
          >
            All subjects
          </button>
          {subjects.map((subject) => (
            <button
              key={subject.slug}
              type="button"
              onClick={() => setParams({ subject: subject.slug })}
              className={`chip ${active === subject.slug ? "border-violet/50 text-white" : ""}`}
            >
              {subject.name}
            </button>
          ))}
        </div>
      </Panel>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {levels.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setLevel(item)}
            className={`chip ${level === item ? "border-teal/50 text-white" : ""}`}
          >
            {item === "all" ? "Every level" : item}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {labs.map((lab) => {
          const isDone = done.includes(lab.slug);
          return (
            <article key={lab.slug} className="glass lift flex flex-col p-4">
              <div className="flex items-start justify-between gap-3">
                <Link to={`/labs/${lab.slug}`} className="group min-w-0">
                  <h2 className="text-[0.95rem] font-medium leading-snug group-hover:text-teal">
                    {lab.title}
                  </h2>
                  <p className="mt-1 text-[0.78rem] text-soft">
                    {lab.subject} · {lab.parts} {lab.parts > 1 ? "parts" : "part"} · {lab.minutes} min
                  </p>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleDone(lab.slug)}
                  aria-pressed={isDone}
                  aria-label={isDone ? `Mark ${lab.title} as not done` : `Mark ${lab.title} as done`}
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors ${
                    isDone
                      ? "border-teal/60 bg-teal/20 text-teal"
                      : "border-white/15 bg-white/5 text-faint hover:text-mist"
                  }`}
                >
                  <Check size={14} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-2 text-[0.82rem] leading-relaxed text-soft">{lab.summary}</p>

              <div className="mt-3 flex items-center gap-2">
                <span className="chip">{lab.level}</span>
                <span className="chip">{lab.language && lab.language !== "python" ? lab.language : "Python"}</span>
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-10">
        <SectionTitle aside="Run any of these in the bench">Short on time?</SectionTitle>
        <Link to="/playground" className="glass flex items-center justify-between gap-4 p-5 hover:border-violet/40">
          <span>
            <span className="block text-sm font-medium">Open the Python bench</span>
            <span className="mt-1 block text-sm text-soft">
              Start from a lab or from an empty file. Load numpy, pandas, matplotlib and scikit-learn.
            </span>
          </span>
          <span className="chip">No install</span>
        </Link>
      </section>
    </div>
  );
}
