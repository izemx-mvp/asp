import { motion } from "framer-motion";

import { DrawPath } from "@/components/motion/DrawPath";
import { site } from "@/config/site";
import { useCopy, useLocale } from "@/i18n";

import {
  INSET,
  MAP,
  insetPath,
  moroccoPath,
  referencePoints,
  zone,
  zonePoints,
} from "./morocco-map";

// Label side for each intervention city, in the order of site.zones.
const labelSide = ["start", "end", "start", "end", "start", "start"] as const;
const arabicReferences = ["الرباط", "القنيطرة", "العرائش", "تازة", "خنيفرة"];

const hub = zonePoints[0];

/** Real map of northern Morocco (Natural Earth outline) with the intervention zone highlighted. */
export function ZonesMap({ className }: { className?: string }) {
  const { copy } = useCopy();
  const locale = useLocale();
  const halo = { stroke: "white", strokeWidth: 5, paintOrder: "stroke" } as const;

  return (
    <svg
      viewBox={`0 0 ${MAP.width} ${MAP.height}`}
      preserveAspectRatio="xMidYMid slice"
      // Geographic layout: label anchors must stay physical, even on the Arabic site.
      direction="ltr"
      className={className}
      role="img"
      aria-label={copy.ui.mapLabel}
    >
      <defs>
        <pattern id="sea-lines" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <path d="M0 7H14" stroke="var(--brand-blue)" strokeOpacity=".09" strokeWidth="1.5" />
        </pattern>
        <radialGradient id="zone-glow">
          <stop offset="0" stopColor="var(--brand-orange)" stopOpacity=".35" />
          <stop offset="1" stopColor="var(--brand-orange)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sea */}
      <rect width={MAP.width} height={MAP.height} fill="color-mix(in oklab, var(--brand-blue) 9%, white)" />
      <rect width={MAP.width} height={MAP.height} fill="url(#sea-lines)" />

      {/* Land */}
      <path
        d={moroccoPath}
        fill="white"
        stroke="var(--brand-navy)"
        strokeOpacity=".35"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      <text x="96" y="190" transform="rotate(-62 96 190)" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="600" fill="var(--brand-blue)" fillOpacity=".65" letterSpacing="2">
        {copy.ui.mapSeas.atlantic}
      </text>
      <text x="470" y="34" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="600" fill="var(--brand-blue)" fillOpacity=".65" letterSpacing="2">
        {copy.ui.mapSeas.mediterranean}
      </text>

      {/* Reference cities, for orientation only */}
      {referencePoints.map((ref, index) => (
        <g key={ref.name} fill="var(--brand-navy)" fillOpacity=".45">
          <circle cx={ref.at[0]} cy={ref.at[1]} r="3.5" />
          <text x={ref.at[0] + 8} y={ref.at[1] + 4} fontSize="13" fontWeight="600" {...halo}>
            {locale === "ar" ? arabicReferences[index] : ref.name}
          </text>
        </g>
      ))}

      {/* Intervention zone */}
      <circle cx={zone.cx} cy={zone.cy} r="170" fill="url(#zone-glow)" />
      <motion.ellipse
        cx={zone.cx}
        cy={zone.cy}
        rx={zone.rx}
        ry={zone.ry}
        transform={`rotate(${zone.angle} ${zone.cx} ${zone.cy})`}
        fill="color-mix(in oklab, var(--brand-orange) 14%, transparent)"
        stroke="var(--brand-orange)"
        strokeWidth="2.5"
        strokeDasharray="7 6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      <text
        x={zone.cx + 10}
        y={zone.cy - zone.ry - 34}
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill="var(--brand-orange)"
        letterSpacing="1"
        {...halo}
      >
        {copy.ui.mapZone.toUpperCase()}
      </text>

      {/* Routes from the Meknès workshop */}
      {zonePoints.slice(1).map((point, index) => (
        <DrawPath
          key={index}
          d={`M${hub[0]} ${hub[1]}Q${(hub[0] + point[0]) / 2} ${(hub[1] + point[1]) / 2 - 18} ${point[0]} ${point[1]}`}
          stroke="var(--brand-blue)"
          strokeWidth="2"
          delay={0.4 + index * 0.12}
          duration={0.7}
        />
      ))}

      {/* Cities */}
      {zonePoints.map((point, index) => {
        const isHub = index === 0;
        const end = labelSide[index] === "start";
        const dx = end ? -14 : 14;
        return (
          <motion.g
            key={site.zones[index]}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
          >
            <circle
              cx={point[0]}
              cy={point[1]}
              r={isHub ? 16 : 11}
              fill={isHub ? "var(--brand-orange)" : "var(--brand-blue)"}
              className="map-pulse"
              style={{ animationDelay: `${index * 0.35}s` }}
            />
            <circle
              cx={point[0]}
              cy={point[1]}
              r={isHub ? 10 : 6.5}
              fill={isHub ? "var(--brand-orange)" : "var(--brand-blue)"}
              stroke="white"
              strokeWidth="3"
            />
            <text
              x={point[0] + dx}
              y={point[1] + 5}
              textAnchor={end ? "end" : "start"}
              fontSize={isHub ? 20 : 16}
              fontWeight={isHub ? 800 : 700}
              fill="var(--brand-navy)"
              {...halo}
            >
              {copy.zones.cities[index]}
            </text>
            {isHub && (
              <text
                x={point[0] + dx}
                y={point[1] + 24}
                textAnchor="end"
                fontSize="13"
                fontWeight="700"
                fill="var(--brand-orange)"
                {...halo}
              >
                {copy.ui.workshopPin}
              </text>
            )}
          </motion.g>
        );
      })}

    </svg>
  );
}

/** Whole-country locator, with the zoomed area framed. */
export function MoroccoInset({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${INSET.width} ${INSET.height}`} className={className} aria-hidden="true">
      <path
        d={insetPath}
        fill="color-mix(in oklab, var(--brand-navy) 14%, white)"
        stroke="var(--brand-navy)"
        strokeOpacity=".4"
        strokeWidth=".8"
      />
      <rect
        x={INSET.box[0]}
        y={INSET.box[1]}
        width={INSET.box[2]}
        height={INSET.box[3]}
        fill="none"
        stroke="var(--brand-blue)"
        strokeWidth="1.5"
        rx="3"
      />
      <circle cx={INSET.zone[0]} cy={INSET.zone[1]} r="5" fill="var(--brand-orange)" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}
