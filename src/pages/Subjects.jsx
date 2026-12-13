import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { subjects } from "../data/curriculum.js";
import { useProgress, useStored } from "../lib/store.js";
import { Meter, PageHead, Panel, SectionTitle } from "../components/ui.jsx";

export default function Subjects() {
  const { done } = useProgress();
  const [read] = useStored("stacks.read", []);

  return (
    <div>
      <PageHead
        kicker="Semester 5"
        title="Two subjects, ten modules."
        lead="Each module has the topic list and a short note that carries the idea. Mark a module as read and the progress rings follow you across the site."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {subjects.map((subject) => {
          const readCount = subject.modules.filter((module) => read.includes(module.id)).length;
          const doneCount = subject.labs.filter((lab) => done.includes(lab.slug)).length;
          const total = subject.modules.length + subject.labs.length;
          const percent = Math.round(((readCount + doneCount) / total) * 100);

          return (
            <Panel key={subject.slug} className="flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.72rem] text-teal">{subject.code}</p>
                  <h2 className="mt-1.5 text-2xl font-semibold tracking-tight">{subject.name}</h2>
                </div>
                <span className="chip">{subject.accent === "teal" ? "Cloud" : "Core"}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-soft">{subject.summary}</p>

              <div className="mt-5">
                <Meter value={percent} tone={subject.accent} label="Modules read and labs done" />
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-sm">
                <div>
                  <dt className="text-[0.7rem] text-faint">Modules</dt>
                  <dd className="mt-0.5 font-medium">{subject.modules.length}</dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] text-faint">Labs</dt>
                  <dd className="mt-0.5 font-medium">{subject.labs.length}</dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] text-faint">Faculty</dt>
                  <dd className="mt-0.5 truncate text-[0.8rem] text-soft">{subject.faculty}</dd>
                </div>
              </dl>

              <div className="mt-auto pt-5">
                <Link to={`/subjects/${subject.slug}`} className="btn-ghost w-full">
                  <BookOpen size={15} aria-hidden="true" />
                  Open {subject.modules.length} modules
                </Link>
              </div>
            </Panel>
          );
        })}
      </div>

      <section className="mt-10">
        <SectionTitle aside="Both subjects">Module list</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          {subjects.flatMap((subject) =>
            subject.modules.map((module) => {
              const isRead = read.includes(module.id);
              return (
                <Link
                  key={module.id}
                  to={`/subjects/${subject.slug}#${module.id}`}
                  className="glass-dim lift flex items-start gap-3 p-4"
                >
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border text-[0.7rem] font-mono ${
                      isRead
                        ? "border-teal/50 bg-teal/20 text-teal"
                        : "border-white/12 bg-white/5 text-soft"
                    }`}
                  >
                    {subject.modules.indexOf(module) + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-medium">
                      {module.title}
                      <ArrowUpRight size={13} className="text-faint" aria-hidden="true" />
                    </span>
                    <span className="mt-0.5 block truncate text-[0.78rem] text-soft">
                      {subject.name}
                    </span>
                  </span>
                </Link>
              );
            }),
          )}
        </div>
      </section>
    </div>
  );
}
