import Icon from "./Icon.jsx";
import { Avatar, Stars } from "./bits.jsx";
import { inr } from "../lib/format.js";
import { useApp } from "../lib/app-context.js";

/** Post-payment receipt with the assigned driver. */
export default function RideConfirmed({ receipt }) {
  const { go, startOver } = useApp();
  const { driver, method, total, q, route } = receipt;

  return (
    <div className="confirm-panel">
      <span className="confirm-badge">
        <Icon name="check" size={22} strokeWidth={3} />
      </span>

      <h1>Ride confirmed</h1>
      <p className="lead" style={{ marginInline: "auto" }}>
        {driver.name} is on the way. Your fare is locked at {inr(total)}.
      </p>

      <div className="confirm-card">
        <div className="confirm-drv">
          <Avatar name={driver.name} tint={driver.tint} size={50} />
          <div>
            <strong>{driver.name}</strong>
            <Stars value={Math.round(driver.rating)} size={13} />
            <small>
              {driver.car} · {driver.plate}
            </small>
          </div>
        </div>

        <div className="divider" />

        <div className="sum-row">
          <span className="sum-dot" style={{ color: "var(--c-cyan)" }} />
          <div>
            <small>Pickup</small>
            <b>{route.from}</b>
          </div>
        </div>
        <div className="sum-row">
          <span className="sum-dot" style={{ color: "var(--c-fuchsia)" }} />
          <div>
            <small>Drop-off</small>
            <b>{route.to}</b>
          </div>
        </div>

        <div className="sum-meta">
          <div>
            <strong>{q.eta} min</strong>
            <small>ETA</small>
          </div>
          <div>
            <strong>{q.distance} km</strong>
            <small>Distance</small>
          </div>
          <div>
            <strong className="mono">{inr(total)}</strong>
            <small>Paid</small>
          </div>
        </div>

        <div className="confirm-actions">
          <button type="button" className="btn btn-ghost" onClick={startOver}>
            Book another
          </button>
          <button type="button" className="btn btn-primary" onClick={() => go("home")}>
            Back to home
            <Icon name="arrowRight" size={15} />
          </button>
        </div>
      </div>

      <p className="fare-note" style={{ justifyContent: "center" }}>
        <Icon name="lock" size={13} /> Paid with {method}
      </p>
    </div>
  );
}