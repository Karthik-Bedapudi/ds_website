import { Link } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { careers } from "../data/extras.js";
import { useStored } from "../lib/store.js";
import { PageHead, Panel, SectionTitle } from "../components/ui.jsx";

export default function Careers({ profile }) {
  const [role, setRole] = useStored("stacks.targetRole", profile.targetRole);
  const chosen = careers.find((career) => career.role === role);

  return (
    <div>
      <PageHead
        kicker="Careers"
        title="Pick the role, plan the gap."
        lead="Four common starting roles for this background, with the skills each one asks for and the next practical step. Your pick filters hackathons on the site."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {careers.map((career) => {
          const isActive = career.role === role;
          return (
            <Panel key={career.role} className={isActive ? "border-violet/45 bg-violet/5" : ""}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold">{career.role}</h2>
                  <p className="mt-0.5 text-[0.78rem] text-soft">Starting range {career.start}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setRole(career.role)}
                  className={`chip shrink-0 ${isActive ? "border-violet/60 text-white" : ""}`}
                  aria-pressed={isActive}
                >
                  {isActive ? "Selected" : "Select"}
                </button>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#c3cde2]">{career.summary}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {career.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-[0.78rem] text-faint">{career.growth}</p>
            </Panel>
          );
        })}
      </div>

      {chosen ? (
        <section className="mt-8">
          <SectionTitle aside={`${chosen.role} · next 12 months`}>Roadmap</SectionTitle>
          <Panel>
            <ol className="space-y-4">
              {chosen.steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-teal/40 bg-teal/10 font-mono text-[0.7rem] text-teal">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#c3cde2]">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              <Link to="/hackathons" className="btn-primary">
                <Sparkles size={15} aria-hidden="true" /> Matched hackathons
              </Link>
              <Link to="/skilllearn" className="btn-ghost">
                <Check size={15} aria-hidden="true" /> Practice the gap
              </Link>
            </div>
          </Panel>
        </section>
      ) : (
        <p className="mt-8 text-sm text-soft">Select a role to see its roadmap.</p>
      )}
    </div>
  );
}
