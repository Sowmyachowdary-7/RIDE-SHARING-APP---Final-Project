import { useMemo } from "react";
import Icon from "./Icon.jsx";
import { cx, MAP_H, MAP_W, pointAt, routePath } from "../lib/format.js";

/** Static-ish city map with a route and a vehicle marker at `progress`. */
export default function RouteMap({
  seed = "rido",
  progress = 0.3,
  from = "Pickup",
  to = "Destination",
  eta,
  className = "",
}) {
  const d = useMemo(() => routePath(seed), [seed]);
  const [carX, carY] = pointAt(seed, progress);
  const [nextX, nextY] = pointAt(seed, Math.min(progress + 0.02, 1));
  const angle = (Math.atan2(nextY - carY, nextX - carX) * 180) / Math.PI;
  const arrived = progress > 0.995;

  return (
    <div className={cx("map", className)}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="map-svg" role="img" aria-label={`Route from ${from} to ${to}`}>
        <defs>
          <linearGradient id="rg" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset=".55" stopColor="#8b8cf8" />
            <stop offset="1" stopColor="#d879f9" />
          </linearGradient>
          <radialGradient id="mg" cx=".5" cy=".4" r=".75">
            <stop offset="0" stopColor="#0e1533" />
            <stop offset="1" stopColor="#080d1f" />
          </radialGradient>
        </defs>

        <rect width={MAP_W} height={MAP_H} fill="url(#mg)" />

        {/* blocks */}
        {[
          [70, 58, 78, 48],
          [420, 200, 96, 56],
          [250, 236, 72, 42],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} rx="10" fill="rgba(163,230,53,.05)" stroke="rgba(163,230,53,.1)" />
        ))}

        {/* streets */}
        <g stroke="rgba(150,165,225,.11)" strokeWidth="1.6" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => {
            const y = 26 + i * 34;
            return <line key={`h${i}`} x1={16 + i * 7} y1={y} x2={MAP_W - 22 - i * 5} y2={y} />;
          })}
          {Array.from({ length: 14 }, (_, i) => {
            const x = 22 + i * 42;
            return <line key={`v${i}`} x1={x} y1={14 + i * 4} x2={x} y2={MAP_H - 16 - i * 2} />;
          })}
        </g>

        {/* route */}
        <path d={d} fill="none" stroke="rgba(6,9,22,.7)" strokeWidth="12" strokeLinecap="round" />
        <path d={d} fill="none" stroke="url(#rg)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={d}
          fill="none"
          stroke="rgba(255,255,255,.75)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 16"
          className="map-flow"
        />
        {/* distance already covered */}
        <path
          d={d}
          fill="none"
          stroke="rgba(255,255,255,.3)"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - progress}
          style={{ transition: "stroke-dashoffset .4s linear" }}
        />

        {/* pickup pin */}
        <g transform="translate(44 272)">
          <circle r="14" fill="none" stroke="rgba(34,211,238,.5)" strokeWidth="1.5" className="pin-pulse" />
          <circle r="5" fill="#22d3ee" />
        </g>

        {/* dropoff pin */}
        <g transform="translate(556 48)">
          <circle r="9" fill="rgba(216,121,249,.18)" />
          <path d="M0 -5.4 4.6 3.4h-9.2Z" fill="#d879f9" />
        </g>

        {/* vehicle */}
        <g transform={`translate(${carX} ${carY}) rotate(${angle})`} style={{ transition: "transform .4s linear" }}>
          <circle r="14" fill="#0c1228" stroke="rgba(255,255,255,.3)" />
          <g transform="translate(-6 -6) scale(.5)">
            <path d="M3 8 6 2.5h12L21 8v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" fill="#fff" />
            <rect x="4.5" y="8.5" width="15" height="5" rx="1.4" fill="#0c1228" />
            <circle cx="6" cy="19.4" r="2.2" fill="#fff" />
            <circle cx="18" cy="19.4" r="2.2" fill="#fff" />
          </g>
        </g>
      </svg>

      {eta !== undefined && (
        <span className="map-badge">
          <span className={arrived ? "live-dot is-done" : "live-dot"} />
          {arrived ? "Arrived" : `${eta} min away`}
        </span>
      )}

      <span className="map-badge map-badge--right">
        <Icon name="pin" size={12} />
        {arrived ? to : from}
      </span>
    </div>
  );
}