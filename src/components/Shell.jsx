import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import CursorFx from "./CursorFx.jsx";
import {
  Beaker,
  BookOpen,
  Briefcase,
  Compass,
  GraduationCap,
  Home,
  IdCard,
  Layers,
  Menu,
  Sparkles,
  TerminalSquare,
  UserRound,
  X,
} from "lucide-react";

const nav = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/subjects", label: "Subjects", icon: BookOpen },
  { to: "/labs", label: "Labs", icon: Beaker },
  { to: "/playground", label: "Python", icon: TerminalSquare },
  { to: "/hackathons", label: "Hackathons", icon: Sparkles },
  { to: "/projects", label: "Projects", icon: Layers },
  { to: "/skilllearn", label: "Skills", icon: Compass },
  { to: "/careers", label: "Careers", icon: Briefcase },
  { to: "/id-card", label: "ID card", icon: IdCard },
  { to: "/about", label: "About", icon: UserRound },
];

function Brand({ compact = false }) {
  return (
    <NavLink to="/" className="flex items-center gap-3" aria-label="Stacks, home">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-violet/30 to-teal/20">
        <GraduationCap size={18} className="text-mist" aria-hidden="true" />
      </span>
      {compact ? null : (
        <span className="leading-tight">
          <span className="block text-[0.95rem] font-semibold tracking-tight">Stacks</span>
          <span className="block text-[0.68rem] text-faint">DS &amp; Cloud library</span>
        </span>
      )}
    </NavLink>
  );
}

export default function Shell({ profile, children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen">
      <div className="aurora" aria-hidden="true" />
      <CursorFx />

      {/* Desktop rail */}
      <aside className="fixed top-0 left-0 z-30 hidden h-screen w-[240px] flex-col gap-6 px-4 py-6 lg:flex">
        <Brand />
        <nav className="flex flex-1 flex-col gap-1" aria-label="Main">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className="rail-link">
              <Icon size={16} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="glass-dim p-3">
          <p className="text-[0.7rem] text-faint">Signed in as</p>
          <p className="mt-0.5 truncate text-sm font-medium">{profile.name}</p>
          <p className="truncate font-mono text-[0.7rem] text-soft">{profile.roll}</p>
        </div>
      </aside>

      {/* Mobile bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-night/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Brand />
        <button
          type="button"
          className="btn-ghost px-3 py-2"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </header>

      {open ? (
        <div id="mobile-nav" className="fixed inset-x-0 top-[57px] z-30 px-3 lg:hidden">
          <nav className="glass grid max-h-[70vh] grid-cols-2 gap-1 overflow-auto p-3" aria-label="Main">
            {nav.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className="rail-link"
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}

      <div className="lg:pl-[240px]">
        <main className="mx-auto w-full max-w-[1180px] px-4 pt-6 pb-16 sm:px-6 sm:pt-10 lg:px-10">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-[1180px] px-4 pb-10 sm:px-6 lg:px-10">
          <div className="rule mb-5" />
          <div className="flex flex-col gap-2 text-[0.78rem] text-faint sm:flex-row sm:items-center sm:justify-between">
            <p>
              {profile.college} · {profile.departmentLong}
            </p>
            <p>
              Stacks · notes and labs for Data Science and Cloud Computing. Python runs offline in
              your browser.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
