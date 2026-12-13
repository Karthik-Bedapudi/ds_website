import { Link } from "react-router-dom";
import {
  Beaker,
  BookOpen,
  Briefcase,
  Compass,
  IdCard,
  Layers,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { allLabs, findLabBySlug, subjects } from "../data/curriculum.js";
import { careers, skillTracks } from "../data/extras.js";
import { useProgress, useStored } from "../lib/store.js";
import { AuroraRing, Meter, Panel, SectionTitle, StatusDot } from "../components/ui.jsx";

function LauncherCard({ to, icon: Icon, title, body, meta, tone = "violet" }) {
  const ring = tone === "teal" ? "from-teal/25" : "from-violet/25";
  return (
    <Link to={to} className="glass lift group flex flex-col p-5">
      <span
        className={`grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-gradient-to-br ${ring} to-transparent`}
      >
        <Icon size={18} className="text-mist" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-soft">{body}</p>
      <p className="mt-4 font-mono text-[0.7rem] text-faint">{meta}</p>
    </Link>
  );
}

export default function Home({ profile }) {
  const { done } = useProgress();
  const [read] = useStored("stacks.read", []);
  const [lastLab] = useStored("stacks.lastLab", null);
  const [targetRole] = useStored("stacks.targetRole", profile.targetRole);

  const moduleCount = subjects.reduce((n, subject) => n + subject.modules.length, 0);
  const labCount = allLabs.length;
  const overall = moduleCount + labCount ? ((read.length + done.length) / (moduleCount + labCount)) * 100 : 0;

  const perSubject = subjects.map((subject) => {
    const readCount = subject.modules.filter((module) => read.includes(module.id)).length;
    const doneCount = subject.labs.filter((lab) => done.includes(lab.slug)).length;
    const total = subject.modules.length + subject.labs.length;
    return {
      ...subject,
      percent: Math.round(((readCount + doneCount) / total) * 100),
    };
  });

  const last = lastLab ? findLabBySlug(lastLab.slug) : null;
  const roles = targetRole ? careers.find((career) => career.role === targetRole) : null;
  const solved = done.length;

  return (
    <div className="space-y-10">
      <section className="glass relative overflow-hidden p-6 sm:p-9">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="text-sm text-teal">
              Digital library · {profile.primarySubjectCode} · {profile.department}
            </p>
            <h1 className="mt-3 max-w-[19ch] text-[2.35rem] leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-[3.4rem]">
              Notes, labs and progress for Data Science.
            </h1>
            <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-soft">
              Ten modules and sixteen experiments across two subjects. Read the notes, open a lab,
              and run the Python in this page, with no install and no account.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/playground" className="btn-primary">
                <TerminalSquare size={16} aria-hidden="true" />
                Open the Python bench
              </Link>
              <Link to="/subjects/data-science" className="btn-ghost">
                <BookOpen size={16} aria-hidden="true" />
                Read the modules
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-faint">
              <StatusDot />
              {solved} of {labCount} labs marked done · {read.length} of {moduleCount} modules read
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <AuroraRing value={overall} label="Syllabus progress" />
            <div className="w-full max-w-[220px] space-y-3">
              {perSubject.map((subject) => (
                <Meter
                  key={subject.slug}
                  value={subject.percent}
                  tone={subject.accent}
                  label={subject.name}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <LauncherCard
          to="/subjects"
          icon={BookOpen}
          title="Modules"
          body="Lecture notes for both subjects, with the topics and the short version of each idea."
          meta={`${moduleCount} modules · DS + Cloud`}
        />
        <LauncherCard
          to="/labs"
          icon={Beaker}
          title="Lab experiments"
          body="Code, expected output and notes for every experiment in the lab record."
          meta={`${labCount} labs · ${allLabs.reduce((n, lab) => n + lab.parts, 0)} parts`}
          tone="teal"
        />
        <LauncherCard
          to="/playground"
          icon={TerminalSquare}
          title="Python bench"
          body="Write your own script and see prints and plots. numpy, pandas and scikit-learn are ready."
          meta="Runs in the browser · offline after load"
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <Panel>
          <SectionTitle aside={<Link to="/labs" className="text-teal hover:underline">All labs</Link>}>
            Pick up again
          </SectionTitle>
          {last ? (
            <Link to={`/labs/${last.slug}`} className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/5 font-mono text-sm text-teal">
                {String(last.parts).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-sm font-medium">{last.title}</span>
                <span className="mt-1 block text-sm text-soft">
                  {last.subject} · {last.minutes} minutes
                </span>
                <span className="mt-2 block text-[0.75rem] text-faint">Open the experiment</span>
              </span>
            </Link>
          ) : (
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/5">
                <Beaker size={18} className="text-teal" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium">No lab opened yet</p>
                <p className="mt-1 text-sm text-soft">
                  Start with NumPy arrays. It runs in about five seconds.
                </p>
                <Link to="/labs/numpy-arrays" className="btn-ghost mt-3 py-1.5 text-[0.82rem]">
                  Open the first lab
                </Link>
              </div>
            </div>
          )}

          <div className="rule my-5" />

          <SectionTitle aside="This semester">Active subjects</SectionTitle>
          <ul className="space-y-4">
            {perSubject.map((subject) => (
              <li key={subject.slug}>
                <Link to={`/subjects/${subject.slug}`} className="group block">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium group-hover:text-teal">{subject.name}</span>
                    <span className="font-mono text-[0.7rem] text-faint">
                      {subject.modules.length} modules · {subject.labs.length} labs
                    </span>
                  </div>
                  <div className="mt-2">
                    <Meter value={subject.percent} tone={subject.accent} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="space-y-4">
          <Panel>
            <SectionTitle aside={<Link to="/careers" className="text-teal hover:underline">Change</Link>}>
              Target role
            </SectionTitle>
            {roles ? (
              <div>
                <div className="flex items-center gap-2">
                  <Briefcase size={16} className="text-violet" aria-hidden="true" />
                  <p className="text-base font-semibold">{roles.role}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-soft">{roles.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {roles.skills.slice(0, 4).map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
                <Link to="/hackathons" className="mt-4 inline-flex items-center gap-2 text-sm text-teal hover:underline">
                  <Sparkles size={14} aria-hidden="true" /> Hackathons that fit this role
                </Link>
              </div>
            ) : (
              <p className="text-sm text-soft">
                Pick a target role in Careers to match hackathons and skill tracks to it.
              </p>
            )}
          </Panel>

          <Panel>
            <SectionTitle aside={<Link to="/skilllearn" className="text-teal hover:underline">Open</Link>}>
              Skill tracks
            </SectionTitle>
            <ul className="space-y-3">
              {skillTracks.slice(0, 3).map((track) => (
                <li key={track.name}>
                  <Meter value={track.level} tone={track.colour} label={track.name} />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-faint">
              {solved} challenges solved in this browser. Progress stays on this device.
            </p>
          </Panel>
        </div>
      </section>

      <section className="glass flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-gradient-to-br from-violet/40 to-teal/20 text-sm font-semibold">
            {profile.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </span>
          <div>
            <p className="text-sm font-medium">{profile.name}</p>
            <p className="text-xs text-soft">
              {profile.roll} · Section {profile.section} · {profile.programme}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/id-card" className="btn-ghost py-1.5 text-[0.82rem]">
            <IdCard size={15} aria-hidden="true" /> ID card
          </Link>
          <Link to="/projects" className="btn-ghost py-1.5 text-[0.82rem]">
            <Layers size={15} aria-hidden="true" /> Projects
          </Link>
          <Link to="/about" className="btn-ghost py-1.5 text-[0.82rem]">
            <Compass size={15} aria-hidden="true" /> About
          </Link>
        </div>
      </section>
    </div>
  );
}
