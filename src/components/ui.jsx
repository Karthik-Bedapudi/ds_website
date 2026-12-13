import { Link } from "react-router-dom";

// Shared pieces used by every page.

export function Panel({ className = "", children, as: Tag = "div", ...rest }) {
  return (
    <Tag className={`glass p-5 sm:p-6 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function PageHead({ kicker, title, lead, actions }) {
  return (
    <header className="mb-8 max-w-3xl">
      {kicker ? (
        <p className="mb-2 text-sm text-teal">{kicker}</p>
      ) : null}
      <h1 className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem]">
        {title}
      </h1>
      {lead ? <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-soft">{lead}</p> : null}
      {actions ? <div className="mt-5 flex flex-wrap items-center gap-3">{actions}</div> : null}
    </header>
  );
}

export function SectionTitle({ children, aside }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h2 className="text-lg font-semibold tracking-[-0.02em] sm:text-xl">{children}</h2>
      {aside ? <div className="text-sm text-soft">{aside}</div> : null}
    </div>
  );
}

export function Meter({ value, tone = "violet", label }) {
  const fill =
    tone === "teal"
      ? "linear-gradient(90deg,#35d6bd,#8f7dff)"
      : tone === "amber"
        ? "linear-gradient(90deg,#f2b874,#8f7dff)"
        : "linear-gradient(90deg,#8f7dff,#35d6bd)";

  return (
    <div>
      {label ? (
        <div className="mb-1.5 flex items-center justify-between text-xs text-soft">
          <span>{label}</span>
          <span className="font-mono text-[0.7rem] text-mist">{Math.round(value)}%</span>
        </div>
      ) : null}
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
      >
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: fill }}
        />
      </div>
    </div>
  );
}

// The one bold element on the site: an aurora ring used for overall progress.
export function AuroraRing({ value, size = 168, label = "Syllabus read" }) {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.max(0, Math.min(100, value)) / 100);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#35d6bd" />
            <stop offset="55%" stopColor="#8f7dff" />
            <stop offset="100%" stopColor="#f2b874" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ring-gradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 900ms cubic-bezier(.2,.7,.2,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold tracking-tight">{Math.round(value)}%</span>
        <span className="mt-0.5 px-6 text-center text-[0.7rem] leading-tight text-soft">{label}</span>
      </div>
    </div>
  );
}

export function StatusDot({ tone = "teal" }) {
  const colour = tone === "amber" ? "bg-amber" : tone === "soft" ? "bg-soft" : "bg-teal";
  return (
    <span className="relative flex h-2 w-2">
      <span className={`absolute inline-flex h-full w-full rounded-full ${colour} opacity-60`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${colour}`} />
    </span>
  );
}

export function BackLink({ to, children }) {
  return (
    <Link
      to={to}
      className="mb-5 inline-flex items-center gap-2 text-sm text-soft transition-colors hover:text-mist"
    >
      <span aria-hidden="true">←</span> {children}
    </Link>
  );
}

export function EmptyState({ title, body, action }) {
  return (
    <Panel className="text-center">
      <h3 className="text-base font-semibold">{title}</h3>
      {body ? <p className="mx-auto mt-2 max-w-md text-sm text-soft">{body}</p> : null}
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </Panel>
  );
}
