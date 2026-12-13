import { useState } from "react";
import { projects } from "../data/extras.js";
import { PageHead, Panel } from "../components/ui.jsx";

const filters = ["All", "Course project", "Hackathon build", "Self study", "Mini research", "Tool", "Data story"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((project) => filter === "All" || project.kind === filter);

  return (
    <div>
      <PageHead
        kicker="Portfolio"
        title="Small projects, real data."
        lead="Six things built alongside the syllabus. Each one started with a question I could not answer in a single afternoon."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`chip ${filter === item ? "border-violet/50 text-white" : ""}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {shown.map((project) => (
          <Panel key={project.name} className="flex flex-col">
            <p className="text-[0.72rem] text-teal">{project.kind}</p>
            <h2 className="mt-1.5 text-base font-semibold leading-snug">{project.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">{project.summary}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tool) => (
                <span key={tool} className="chip font-mono text-[0.68rem]">
                  {tool}
                </span>
              ))}
            </div>

            <p className="mt-auto border-t border-white/10 pt-3 text-[0.82rem] text-[#c3cde2]">
              {project.result}
            </p>
          </Panel>
        ))}
      </div>

      {shown.length === 0 ? <p className="text-sm text-soft">Nothing in this category yet.</p> : null}
    </div>
  );
}
