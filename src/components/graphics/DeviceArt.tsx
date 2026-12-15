import type { ReactNode } from "react";

import type { ServiceId } from "@/i18n/types";
import { cn } from "@/lib/utils";

const navy = "var(--brand-navy)";
const tint = "var(--tint)";
const soft = "var(--tint-soft)";
const outline = {
  stroke: navy,
  strokeWidth: 3,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;
const tinted = { stroke: tint, strokeWidth: 5, strokeLinecap: "round", fill: "none" } as const;

const gearTeeth = Array.from({ length: 8 }, (_, index) => index * 45);

const art: Record<ServiceId, ReactNode> = {
  climatisation: (
    <>
      <rect x="18" y="34" width="204" height="72" rx="16" fill="white" {...outline} />
      <path d="M18 78h204v12a16 16 0 0 1-16 16H34a16 16 0 0 1-16-16z" fill={soft} {...outline} />
      <path d="M44 92h152" stroke={navy} strokeWidth="5" strokeLinecap="round" />
      <path d="M38 54h58" stroke={navy} strokeOpacity=".18" strokeWidth="4" strokeLinecap="round" />
      <rect x="168" y="48" width="34" height="16" rx="5" fill={tint} />
      <path d="M176 56h10M192 56h2" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <path className="fx-air" d="M62 122c-9 12 9 20 0 34" {...tinted} />
      <path className="fx-air fx-d1" d="M98 122c-9 14 9 24 0 42" {...tinted} />
      <path className="fx-air fx-d2" d="M134 122c-9 12 9 20 0 34" {...tinted} />
      <g className="fx-spin" stroke={tint} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M186 124v48M165.2 136l41.6 24M165.2 160l41.6-24" />
        <path
          d="M180 129l6 6 6-6M180 167l6-6 6 6M166 144l8-2-2-8M206 152l-8 2 2 8M166 152l8 2-2 8M206 144l-8-2 2-8"
          strokeWidth="3"
        />
      </g>
    </>
  ),
  electromenager: (
    <>
      <path d="M78 186v6M150 186v6" {...outline} strokeWidth={7} />
      <rect x="62" y="10" width="104" height="176" rx="16" fill="white" {...outline} />
      <path d="M62 72V26a16 16 0 0 1 16-16h72a16 16 0 0 1 16 16v46z" fill={soft} {...outline} />
      <path d="M78 34v22M78 88v36" stroke={tint} strokeWidth="6" strokeLinecap="round" />
      <path
        d="M126 30h22"
        stroke={navy}
        strokeOpacity=".25"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M100 104h44M100 122h30"
        stroke={navy}
        strokeOpacity=".14"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="172" cy="150" r="33" fill="white" />
      <g className="fx-spin">
        {gearTeeth.map((angle) => (
          <rect
            key={angle}
            x="167"
            y="122"
            width="10"
            height="13"
            rx="2.5"
            fill={tint}
            transform={`rotate(${angle} 172 150)`}
          />
        ))}
        <circle cx="172" cy="150" r="19" fill={tint} />
        <circle cx="172" cy="150" r="8" fill="white" />
      </g>
    </>
  ),
  "machines-a-cafe": (
    <>
      <path d="M150 58h44v110h-44z" fill={soft} {...outline} />
      <rect x="42" y="30" width="158" height="46" rx="13" fill="white" {...outline} />
      <circle cx="66" cy="53" r="8" fill={tint} />
      <path d="M86 53h30" stroke={navy} strokeOpacity=".2" strokeWidth="5" strokeLinecap="round" />
      <circle cx="172" cy="53" r="10" fill="white" {...outline} />
      <path d="M172 53l4-5" {...outline} />
      <path d="M78 76h48v12a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8z" fill={navy} />
      <path d="M78 86H50" stroke={navy} strokeWidth="8" strokeLinecap="round" />
      <path d="M96 100v14M108 100v14" stroke={tint} strokeWidth="4" strokeLinecap="round" />
      <path d="M80 134h44v14a16 16 0 0 1-16 16H96a16 16 0 0 1-16-16z" fill="white" {...outline} />
      <path d="M124 139h6a7 7 0 0 1 0 14h-7" fill="none" {...outline} />
      <path d="M84 141h36" stroke={tint} strokeWidth="5" strokeLinecap="round" />
      <rect x="34" y="168" width="172" height="18" rx="8" fill={navy} />
      <path className="fx-steam" d="M78 22c-6-7 6-11 0-18" {...tinted} strokeWidth={4} />
      <path className="fx-steam fx-d1" d="M98 22c-6-7 6-11 0-18" {...tinted} strokeWidth={4} />
      <path className="fx-steam fx-d2" d="M118 22c-6-7 6-11 0-18" {...tinted} strokeWidth={4} />
    </>
  ),
  "electronique-tv": (
    <>
      <path d="M92 160l-14 24M148 160l14 24" {...outline} strokeWidth={6} />
      <rect x="14" y="22" width="212" height="138" rx="14" fill={navy} />
      <rect x="24" y="32" width="192" height="114" rx="7" fill={soft} />
      <g className="fx-flicker">
        <path d="M24 108h30l12-30 18 52 16-66 14 44h20l10-18 12 18h60" {...tinted} />
        <circle cx="190" cy="54" r="9" fill={tint} />
      </g>
      <path
        d="M38 48h38M38 60h22"
        stroke={navy}
        strokeOpacity=".2"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M112 153h16" stroke={tint} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};

/** Flat line-and-fill device illustration. Needs a tone-* class on itself or a parent. */
export function DeviceArt({
  id,
  className,
  live = false,
}: {
  id: ServiceId;
  className?: string;
  live?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={cn("h-auto overflow-visible", live && "fx-live", className)}
      aria-hidden="true"
    >
      {art[id]}
    </svg>
  );
}
