import Icon from "./Icon.jsx";
import { cx, inr } from "../lib/format.js";

/* ---------- ride tier tile ---------- */
export function RideOption({ q, selected, onSelect, cheapest }) {
  return (
    <button
      type="button"
      className={cx("ride-opt", selected && "is-sel")}
      style={{ "--tint": q.ride.tint }}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className="ride-opt-ic" style={{ color: q.ride.tint }}>
        <Icon name={q.ride.icon} size={28} />
      </span>

      <span className="ride-opt-body">
        <span className="ride-opt-top">
          <strong>{q.ride.name}</strong>
          {q.ride.top && <b className="tag tag--top">Popular</b>}
          {cheapest && <b className="tag">Cheapest</b>}
        </span>
        <span className="ride-opt-sub">{q.ride.sub}</span>
        <span className="ride-opt-meta">
          <span>
            <Icon name="clock" size={13} /> {q.eta} min
          </span>
          <span>
            <Icon name="seat" size={13} /> {q.ride.seats}
          </span>
          {q.mult > 1 && (
            <span style={{ color: "var(--c-amber)" }}>
              <Icon name="bolt" size={13} /> {q.mult}×
            </span>
          )}
        </span>
      </span>

      <span className="ride-opt-price">
        <strong className="mono">{inr(q.fare)}</strong>
        <small>{q.distance} km · {q.minutes} min</small>
      </span>

      <span className="ride-opt-check">
        <Icon name="check" size={13} strokeWidth={3} />
      </span>
    </button>
  );
}

/* ---------- itemised fare ---------- */
export function FareBreakdown({ q }) {
  if (!q) return null;
  return (
    <div className="fare">
      <div className="fare-row">
        <span>Base fare</span>
        <b className="mono">{inr(q.base)}</b>
      </div>
      <div className="fare-row">
        <span>Distance · {q.distance} km</span>
        <b className="mono">{inr(q.distanceCost)}</b>
      </div>
      <div className="fare-row">
        <span>Time · {q.minutes} min</span>
        <b className="mono">{inr(q.timeCost)}</b>
      </div>
      {q.mult > 1 && (
        <div className="fare-row">
          <span>Demand multiplier · {q.mult}×</span>
          <b className="mono">{inr(q.surgeCost)}</b>
        </div>
      )}

      <div className="divider" style={{ margin: "9px 0" }} />

      <div className="fare-row fare-row--total">
        <span>
          Total
          {q.mult > 1 && <b className="tag tag--warn">Surge {q.mult}×</b>}
        </span>
        <strong className="mono">{inr(q.fare)}</strong>
      </div>

      <p className="fare-note">
        <Icon name="lock" size={12} /> Locked at booking. No hidden charges.
      </p>
    </div>
  );
}

/* ---------- monogram avatar ---------- */
export function Avatar({ name, tint = "var(--c-violet)", size = 40 }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: size * 0.36, background: tint }}
    >
      {initials}
    </span>
  );
}

/* ---------- 1–5 star row ---------- */
export function Stars({ value = 0, size = 14, onChange }) {
  const readOnly = typeof onChange !== "function";

  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="star"
          disabled={readOnly}
          onClick={() => onChange?.(n)}
          aria-label={`${n} of 5`}
        >
          <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            <path
              d="m12 3.2 2.72 5.51 6.08.89-4.4 4.29 1.04 6.05L12 17.13l-5.44 2.81 1.04-6.05-4.4-4.29 6.08-.89Z"
              fill={n <= value ? "var(--c-amber)" : "rgba(255,255,255,.14)"}
              stroke="none"
            />
          </svg>
        </button>
      ))}
    </span>
  );
}