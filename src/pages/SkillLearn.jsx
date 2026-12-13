import { Check } from "lucide-react";
import { challenges, skillTracks } from "../data/extras.js";
import { useProgress, useStored } from "../lib/store.js";
import { Meter, PageHead, Panel, SectionTitle } from "../components/ui.jsx";

const levelTone = { Easy: "text-teal", Medium: "text-amber", Hard: "text-violet" };

export default function SkillLearn() {
  const [solved, setSolved] = useStored("stacks.challenges", []);
  const { done } = useProgress();

  const byTrack = challenges.reduce((map, item) => {
    map[item.track] = (map[item.track] || 0) + 1;
    return map;
  }, {});

  function toggle(id) {
    setSolved((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  }

  return (
    <div>
      <PageHead
        kicker="SkillLearn"
        title="Practice that follows the syllabus."
        lead="Five tracks, each tied to modules you are already reading. Tick a challenge when you can explain the answer without notes."
      />

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel>
          <SectionTitle aside={`${solved.length} of ${challenges.length} solved`}>Skill tracks</SectionTitle>
          <ul className="space-y-4">
            {skillTracks.map((track) => (
              <li key={track.name}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium">{track.name}</span>
                  <span className="text-[0.72rem] text-faint">{track.next}</span>
                </div>
                <div className="mt-2">
                  <Meter value={track.level} tone={track.colour} />
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {track.topics.map((topic) => (
                    <span key={topic} className="chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="space-y-4">
          <Panel>
            <SectionTitle>This browser</SectionTitle>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[0.72rem] text-faint">Challenges solved</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">
                  {solved.length}
                  <span className="text-sm font-normal text-faint"> /{challenges.length}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[0.72rem] text-faint">Labs done</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">{done.length}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-faint">
              All progress is saved in this browser. Clearing site data resets it.
            </p>
          </Panel>

          <Panel>
            <SectionTitle>Challenges by track</SectionTitle>
            <ul className="space-y-2 text-sm">
              {Object.entries(byTrack).map(([track, count]) => (
                <li key={track} className="flex items-center justify-between text-soft">
                  <span>{track}</span>
                  <span className="font-mono text-[0.72rem] text-faint">{count}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <section className="mt-8">
        <SectionTitle aside="Tick when you can explain it">Challenge board</SectionTitle>
        <div className="grid gap-2 sm:grid-cols-2">
          {challenges.map((challenge) => {
            const isSolved = solved.includes(challenge.id);
            return (
              <button
                key={challenge.id}
                type="button"
                onClick={() => toggle(challenge.id)}
                aria-pressed={isSolved}
                className={`glass-dim flex items-start gap-3 p-3.5 text-left transition-colors ${
                  isSolved ? "border-teal/40 bg-teal/5" : "hover:border-white/20"
                }`}
              >
                <span
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border ${
                    isSolved ? "border-teal/60 bg-teal/20 text-teal" : "border-white/15 text-transparent"
                  }`}
                >
                  <Check size={12} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className={`block text-sm leading-snug ${isSolved ? "text-soft line-through" : ""}`}>
                    {challenge.title}
                  </span>
                  <span className="mt-1 flex gap-2 text-[0.7rem]">
                    <span className="text-faint">{challenge.track}</span>
                    <span className={levelTone[challenge.level] || "text-soft"}>{challenge.level}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
