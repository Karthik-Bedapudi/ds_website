import { Link } from "react-router-dom";
import { Printer } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons.jsx";
import { BackLink, PageHead } from "../components/ui.jsx";

export default function IdCard({ profile }) {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  const card = {
    name: profile.name,
    roll: profile.roll,
    programme: profile.programme,
    department: profile.department,
    section: profile.section,
    college: profile.college,
    faculty: profile.faculty,
    valid: "2024 – 2028",
  };

  return (
    <div>
      <BackLink to="/">Home</BackLink>

      <PageHead
        kicker="Identity"
        title="Your campus ID, clean copy."
        lead="A printable card for the department record. Update your details on the About page and this card follows."
        actions={
          <button type="button" className="btn-primary print:hidden" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" /> Print card
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="max-w-[430px] [perspective:1100px]">
          <div className="id-card glass overflow-hidden p-0">
            <div className="relative bg-gradient-to-br from-violet/35 via-transparent to-teal/25 px-6 pt-5 pb-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[0.66rem] tracking-[0.18em] text-white/70">{card.college}</p>
                  <p className="mt-1 text-sm font-semibold">{card.department} · B.Tech</p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/25 bg-white/10 text-[0.6rem] font-semibold">
                  MBU
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-xl border border-white/25 bg-night/60 text-lg font-semibold">
                  {initials}
                </span>
                <div>
                  <p className="text-[0.66rem] text-white/60">Name</p>
                  <p className="text-lg leading-tight font-semibold">{card.name}</p>
                  <p className="mt-0.5 font-mono text-[0.72rem] text-teal">{card.roll}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 px-6 py-5 text-sm">
              <div>
                <p className="text-[0.66rem] text-faint">Programme</p>
                <p className="mt-0.5">{card.programme}</p>
              </div>
              <div>
                <p className="text-[0.66rem] text-faint">Section</p>
                <p className="mt-0.5">{card.section}</p>
              </div>
              <div>
                <p className="text-[0.66rem] text-faint">Faculty advisor</p>
                <p className="mt-0.5">{card.faculty}</p>
              </div>
              <div>
                <p className="text-[0.66rem] text-faint">Valid</p>
                <p className="mt-0.5 font-mono text-[0.8rem]">{card.valid}</p>
              </div>
            </div>

            <div className="border-t border-white/10 px-6 py-3">
              <div className="flex items-end gap-[3px]" aria-hidden="true">
                {Array.from({ length: 54 }).map((_, index) => (
                  <span
                    key={index}
                    className="barcode-bar bg-white/70"
                    style={{
                      width: index % 7 === 0 ? 4 : index % 3 === 0 ? 2 : 1.5,
                      height: 26,
                      opacity: index % 5 === 0 ? 0.4 : 0.85,
                    }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[0.62rem] text-faint">
                {card.roll} · {card.college}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-faint print:hidden">
            Tip: turn on background graphics in the print dialog, or the card prints white.
          </p>
        </div>

        <div className="space-y-4">
          <div className="glass p-5">
            <h2 className="text-sm font-semibold">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {profile.email ? (
                <li className="flex items-center gap-2 text-soft">
                  <span className="text-faint">Email</span>
                  <a href={`mailto:${profile.email}`} className="truncate hover:text-teal">
                    {profile.email}
                  </a>
                </li>
              ) : null}
              {profile.linkedin ? (
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-soft hover:text-teal"
                  >
                    <LinkedInIcon size={14} /> LinkedIn
                  </a>
                </li>
              ) : null}
              {profile.github ? (
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-soft hover:text-teal"
                  >
                    <GitHubIcon size={14} /> GitHub
                  </a>
                </li>
              ) : null}
              {!profile.email && !profile.github && !profile.linkedin ? (
                <li className="text-faint">Add your email and links on the About page.</li>
              ) : null}
            </ul>
          </div>

          <div className="glass p-5">
            <h2 className="text-sm font-semibold">Wrong details?</h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">
              The card reads from the profile on the About page. Change it there and this card
              updates in the same visit.
            </p>
            <Link to="/about" className="btn-ghost mt-3 py-1.5 text-[0.82rem]">
              Edit profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
