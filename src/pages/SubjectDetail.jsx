import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Beaker } from "lucide-react";
import { subjectBySlug, subjects } from "../data/curriculum.js";
import { useStored } from "../lib/store.js";
import { BackLink, EmptyState, Meter, PageHead, Panel } from "../components/ui.jsx";

export default function SubjectDetail() {
  const { slug } = useParams();
  const subject = subjectBySlug(slug);
  const [read, setRead] = useStored("stacks.read", []);
  const [openId, setOpenId] = useState(subject?.modules[0]?.id ?? null);

  if (!subject) {
    return (
      <EmptyState
        title="Subject not found"
        body="The link points at a subject that does not exist in this library."
        action={
          <Link to="/subjects" className="btn-ghost">
            Back to subjects
          </Link>
        }
      />
    );
  }

  const percent = Math.round((subject.modules.filter((m) => read.includes(m.id)).length / subject.modules.length) * 100);

  function toggleRead(moduleId) {
    setRead((list) => (list.includes(moduleId) ? list.filter((id) => id !== moduleId) : [...list, moduleId]));
  }

  return (
    <div>
      <BackLink to="/subjects">All subjects</BackLink>

      <PageHead
        kicker={`${subject.code} · ${subject.modules.length} modules`}
        title={subject.name}
        lead={subject.tagline}
        actions={
          <>
            <Link to={`/labs?subject=${subject.slug}`} className="btn-primary">
              <Beaker size={16} aria-hidden="true" />
              {subject.labs.length} labs
            </Link>
            <span className="text-sm text-soft">{subject.faculty}</span>
          </>
        }
      />

      <Panel className="mb-8 max-w-xl">
        <Meter value={percent} tone={subject.accent} label="Modules marked read" />
      </Panel>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_0.9fr]">
        <div className="space-y-3">
          {subject.modules.map((module, index) => {
            const isOpen = openId === module.id;
            const isRead = read.includes(module.id);
            return (
              <article key={module.id} id={module.id} className="glass overflow-hidden">
                <div className="flex items-start gap-4 p-5">
                  <span
                    className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border font-mono text-[0.78rem] ${
                      isRead ? "border-teal/50 bg-teal/15 text-teal" : "border-white/12 bg-white/5 text-soft"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-semibold leading-snug">{module.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-soft">{module.summary}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : module.id)}
                        className="text-[0.8rem] text-teal hover:underline"
                        aria-expanded={isOpen}
                      >
                        {isOpen ? "Hide notes" : "Show notes and topics"}
                      </button>
                      <span className="text-white/15">|</span>
                      <button
                        type="button"
                        onClick={() => toggleRead(module.id)}
                        className="text-[0.8rem] text-soft hover:text-mist"
                        aria-pressed={isRead}
                      >
                        {isRead ? "Marked read" : "Mark as read"}
                      </button>
                    </div>

                    {isOpen ? (
                      <div className="mt-4 space-y-4 border-t border-white/10 pt-4">
                        <p className="max-w-[68ch] text-sm leading-[1.75] text-[#c3cde2]">{module.notes}</p>
                        <div>
                          <p className="mb-2 text-[0.72rem] text-faint">Topics in this module</p>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {module.topics.map((topic) => (
                              <li key={topic} className="flex gap-2 text-[0.82rem] leading-snug text-soft">
                                <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-teal" />
                                {topic}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="space-y-4">
          <Panel>
            <h2 className="text-sm font-semibold">Labs in this subject</h2>
            <ul className="mt-3 space-y-2">
              {subject.labs.map((lab, index) => (
                <li key={lab.slug}>
                  <Link
                    to={`/labs/${lab.slug}`}
                    className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm text-soft hover:bg-white/5 hover:text-mist"
                  >
                    <span className="font-mono text-[0.7rem] text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{lab.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel>
            <h2 className="text-sm font-semibold">Other subject</h2>
            <div className="mt-3 space-y-2">
              {subjects
                .filter((item) => item.slug !== subject.slug)
                .map((item) => (
                  <Link
                    key={item.slug}
                    to={`/subjects/${item.slug}`}
                    className="block rounded-lg border border-white/10 px-3 py-2 text-sm hover:border-violet/40"
                  >
                    {item.name}
                    <span className="mt-0.5 block text-[0.72rem] text-faint">
                      {item.modules.length} modules · {item.labs.length} labs
                    </span>
                  </Link>
                ))}
            </div>
          </Panel>
        </aside>
      </div>
    </div>
  );
}
