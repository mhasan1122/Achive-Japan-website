import { useId, type ReactElement } from "react";

export type FlagCode = "gb" | "bd" | "jp";

type FlagIconProps = {
  code: FlagCode;
  className?: string;
  title?: string;
};

function JapanFlag() {
  return (
    <svg viewBox="0 0 900 600" className="h-full w-full" aria-hidden>
      <rect width="900" height="600" fill="#ffffff" />
      <circle cx="450" cy="300" r="180" fill="#bc002d" />
    </svg>
  );
}

function BangladeshFlag() {
  return (
    <svg viewBox="0 0 500 300" className="h-full w-full" aria-hidden>
      <rect width="500" height="300" fill="#006a4e" />
      <circle cx="200" cy="150" r="90" fill="#f42a41" />
    </svg>
  );
}

function UkFlag() {
  const id = useId();
  const clipMain = `${id}-main`;
  const clipCross = `${id}-cross`;

  return (
    <svg viewBox="0 0 60 30" className="h-full w-full" aria-hidden>
      <clipPath id={clipMain}>
        <path d="M0 0v30h60V0z" />
      </clipPath>
      <clipPath id={clipCross}>
        <path d="M30 15h30v15zv15H30zH0v-15zV0h30z" />
      </clipPath>
      <g clipPath={`url(#${clipMain})`}>
        <path d="M0 0v30h60V0z" fill="#012169" />
        <path d="M0 0 60 30M60 0 0 30" stroke="#ffffff" strokeWidth="6" />
        <path
          d="M0 0 60 30M60 0 0 30"
          clipPath={`url(#${clipCross})`}
          stroke="#c8102e"
          strokeWidth="4"
        />
        <path d="M30 0v30M0 15h60" stroke="#ffffff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
      </g>
    </svg>
  );
}

const flagComponents: Record<FlagCode, () => ReactElement> = {
  jp: JapanFlag,
  bd: BangladeshFlag,
  gb: UkFlag,
};

export function localeToFlag(locale: string): FlagCode {
  if (locale === "bn") return "bd";
  if (locale === "jp") return "jp";
  return "gb";
}

export default function FlagIcon({ code, className = "", title }: FlagIconProps) {
  const Flag = flagComponents[code];

  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-sm border border-black/10 shadow-sm ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <Flag />
    </span>
  );
}
