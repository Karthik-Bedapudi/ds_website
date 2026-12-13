import { useState } from "react";
import { Pencil, RotateCcw } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons.jsx";
import { defaultProfile } from "../data/profile.js";
import { allLabs, subjects } from "../data/curriculum.js";
import { useProgress, useStored } from "../lib/store.js";
import { PageHead, Panel, SectionTitle } from "../components/ui.jsx";

const fields = [
  { key: "name", label: "Full name" },
  { key: "roll", label: "Roll number" },
  { key: "programme", label: "Programme" },
  { key: "department", label: "Department" },
  { key: "section", label: "Section" },
  { key: "college", label: "College" },
  { key: "faculty", label: "Faculty advisor" },
  { key: "facultyRole", label: "Faculty title" },
  { key: "email", label: "Email" },
  { key: "targetRole", label: "Target role" },
];

export default function About({ profile, setProfile }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [read] = useStored("stacks.read", []);
  const { done } = useProgress();

  const moduleCount = subjects.reduce((n, subject) => n + subject.modules.length, 0);

  function save(event) {
    event.preventDefault();
    setProfile({ ...profile, ...draft });
    setEditing(false);
  }

  function reset() {
    setProfile(defaultProfile);
    setDraft(defaultProfile);
    setEditing(false);
  }

  return (
    <div>
      <PageHead
        kicker="About"
        title="A working library, kept by hand."
        lead="Notes written from lectures, lab code that actually runs, and progress kept in this browser. Nothing here needs an account."
        actions={
          <>
            <button type="button" className="btn-primary" onClick={() => { setDraft(profile); setEditing((v) => !v); }}>
              <Pencil size={15} aria-hidden="true" />
              {editing ? "Close the form" : "Edit details"}
            </button>
            {profile.github ? (
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
                <GitHubIcon size={15} /> GitHub
              </a>
            ) : null}
            {profile.linkedin ? (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
                <LinkedInIcon size={15} /> LinkedIn
              </a>
            ) : null}
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <Panel>
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-violet/40 to-teal/20 text-base font-semibold">
                {profile.name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <div>
                <h2 className="text-lg font-semibold">{profile.name}</h2>
                <p className="text-sm text-soft">
                  {profile.programme} · Section {profile.section} · {profile.year}
                </p>
                <p className="mt-0.5 font-mono text-[0.72rem] text-faint">{profile.roll}</p>
              </div>
            </div>
            <p className="mt-4 max-w-[68ch] text-sm leading-[1.8] text-soft">{profile.pitch}</p>
            <dl className="mt-4 grid gap-3 border-t border-white/10 pt-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[0.7rem] text-faint">College</dt>
                <dd className="mt-0.5">{profile.college}</dd>
              </div>
              <div>
                <dt className="text-[0.7rem] text-faint">Department</dt>
                <dd className="mt-0.5">{profile.departmentLong}</dd>
              </div>
              <div>
                <dt className="text-[0.7rem] text-faint">Faculty advisor</dt>
                <dd className="mt-0.5">
                  {profile.faculty}, {profile.facultyRole}
                </dd>
              </div>
              {profile.email ? (
                <div>
                  <dt className="text-[0.7rem] text-faint">Email</dt>
                  <dd className="mt-0.5">{profile.email}</dd>
                </div>
              ) : null}
            </dl>
          </Panel>

          {editing ? (
            <Panel>
              <SectionTitle aside="Saved in this browser only">Edit details</SectionTitle>
              <form onSubmit={save} className="grid gap-3 sm:grid-cols-2">
                {fields.map((field) => (
                  <label key={field.key} className="block text-sm">
                    <span className="mb-1 block text-[0.75rem] text-soft">{field.label}</span>
                    <input
                      className="field"
                      value={draft[field.key] ?? ""}
                      onChange={(event) =>
                        setDraft((current) => ({ ...current, [field.key]: event.target.value }))
                      }
                    />
                  </label>
                ))}
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1 block text-[0.75rem] text-soft">Short intro</span>
                  <textarea
                    className="field min-h-[90px]"
                    value={draft.pitch ?? ""}
                    onChange={(event) => setDraft((current) => ({ ...current, pitch: event.target.value }))}
                  />
                </label>
                <div className="flex flex-wrap gap-2 sm:col-span-2">
                  <button type="submit" className="btn-primary">
                    Save details
                  </button>
                  <button type="button" className="btn-ghost" onClick={reset}>
                    <RotateCcw size={15} aria-hidden="true" /> Reset to default
                  </button>
                </div>
              </form>
            </Panel>
          ) : null}
        </div>

        <div className="space-y-4">
          <Panel>
            <SectionTitle>In this library</SectionTitle>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-soft">Subjects</dt>
                <dd className="font-mono text-xs">{subjects.length}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-soft">Modules</dt>
                <dd className="font-mono text-xs">
                  {moduleCount} · {read.length} read
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-soft">Labs</dt>
                <dd className="font-mono text-xs">
                  {allLabs.length} · {done.length} done
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-soft">Runtime</dt>
                <dd className="font-mono text-xs">Pyodide WASM</dd>
              </div>
            </dl>
          </Panel>

          <Panel>
            <SectionTitle>How it is built</SectionTitle>
            <p className="text-sm leading-relaxed text-soft">
              React and Vite on the front, Tailwind for the layout, and Pyodide for the Python
              bench. The site is static, so it can live on any file host.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
