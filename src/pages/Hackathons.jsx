import { Link } from "react-router-dom";
import { CalendarDays, Users } from "lucide-react";
import { hackathons } from "../data/extras.js";
import { useStored } from "../lib/store.js";
import { PageHead, Panel, StatusDot } from "../components/ui.jsx";

const tone = (status) =>
  status === "Open" ? "teal" : status === "Rolling" ? "teal" : status === "Coming soon" ? "amber" : "soft";

export default function Hackathons({ profile }) {
  const [role] = useStored("stacks.targetRole", profile.targetRole);

  const sorted = [...hackathons].sort((a, b) => {
    if (!role) return 0;
    return b.fits.includes(role) - a.fits.includes(role);
  });

  return (
    <div>
      <PageHead
        kicker={role ? `Matched to ${role}` : "Competitions"}
        title="Six places to test the work."
        lead="Events that take student teams, with what you need ready before the clock starts. The list moves the ones that fit your target role to the top."
        actions={
          <Link to="/careers" className="btn-ghost">
            Change target role
          </Link>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {sorted.map((event) => {
          const fits = role && event.fits.includes(role);
          return (
            <Panel key={event.name} className={fits ? "border-teal/30" : ""}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-semibold leading-snug">{event.name}</h2>
                  <p className="mt-0.5 text-[0.8rem] text-soft">{event.host}</p>
                </div>
                <span className="chip shrink-0">
                  <StatusDot tone={tone(event.status)} /> {event.status}
                </span>
              </div>

              <dl className="mt-4 grid gap-2 text-[0.82rem] text-soft">
                <div className="flex items-center gap-2">
                  <CalendarDays size={14} className="text-faint" aria-hidden="true" />
                  {event.when}
                </div>
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-faint" aria-hidden="true" />
                  {event.mode}
                </div>
              </dl>

              <p className="mt-3 text-sm leading-relaxed text-[#c3cde2]">{event.note}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {event.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[0.78rem]">
                <span className="text-soft">{event.prize}</span>
                {fits ? <span className="text-teal">Fits {role}</span> : null}
              </div>
            </Panel>
          );
        })}
      </div>

      <section className="mt-8 glass p-5 sm:p-6">
        <h2 className="text-sm font-semibold">Before the clock starts</h2>
        <div className="mt-3 grid gap-3 text-sm text-soft sm:grid-cols-2">
          <p>
            Keep a boilerplate repository with auth, a database connection and one deploy script.
            Most of the first hour is usually setup.
          </p>
          <p>
            Decide the demo in hour one. A working narrow path beats a wide half-build, and the
            judges see the demo, not the branches.
          </p>
        </div>
      </section>
    </div>
  );
}
