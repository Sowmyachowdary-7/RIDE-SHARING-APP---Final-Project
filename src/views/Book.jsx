import { useState } from "react";
import Icon from "../components/Icon.jsx";
import PaySheet from "../components/PaySheet.jsx";
import RideConfirmed from "../components/RideConfirmed.jsx";
import RouteMap from "../components/RouteMap.jsx";
import SuggestInput from "../components/SuggestInput.jsx";
import { FareBreakdown, RideOption } from "../components/bits.jsx";
import { CITIES, SAVED_PLACES } from "../lib/data.js";
import { cx, inr } from "../lib/format.js";
import { useApp } from "../lib/app-context.js";

const DESTINATIONS = CITIES.map((c) => ({ text: c, tag: "", icon: "pin" }));

export default function Book() {
  const { booking, patch, swapEnds, chooseRide, quotes, selected, hasRoute, receipt, user, requireAuth } =
  useApp();
  const [paying, setPaying] = useState(false);

  /* ---------------- confirmation ---------------- */
  if (receipt) {
    return (
      <div className="book shell">
        <RideConfirmed receipt={receipt} />
      </div>
    );
  }

  const cheapest = quotes.reduce((a, b) => (b.fare < a.fare ? b : a));

  return (
    <div className="book shell">
      <div className="book-top">
        <h1>Book a ride</h1>
        <p>Set two pins and pick a car. Nothing is charged until you confirm.</p>
      </div>

      <div className="book-cols">
        {/* ---------- left column ---------- */}
        <div>
          <section className="panel">
            <h2 className="panel-title">
              Route <span>both fields required</span>
            </h2>

            <div className="route-fields">
              <SuggestInput
                id="from"
                icon="dot"
                label="Pickup"
                value={booking.from}
                tag={booking.fromTag}
                onChange={(v) => patch({ from: v })}
                onTagChange={(t) => patch({ fromTag: t })}
                options={SAVED_PLACES}
                accent="var(--c-cyan)"
              />
              <SuggestInput
                id="to"
                icon="pin"
                label="Drop-off"
                value={booking.to}
                tag={booking.toTag}
                onChange={(v) => patch({ to: v })}
                onTagChange={(t) => patch({ toTag: t })}
                options={DESTINATIONS}
                placeholder="Where to?"
                accent="var(--c-fuchsia)"
              />
            </div>

            <div className="quick-places">
              {SAVED_PLACES.map((p) => (
                <button
                  key={p.text}
                  type="button"
                  className={cx("chip", booking.to === p.text && "is-on")}
                  onClick={() => patch({ to: p.text, toTag: p.tag })}
                >
                  <Icon name={p.icon} size={13} />
                  {p.tag}
                </button>
              ))}
              <button type="button" className="chip" onClick={swapEnds} disabled={!booking.to}>
                <Icon name="history" size={13} />
                Swap ends
              </button>
            </div>
          </section>

          <section className="panel">
            <h2 className="panel-title">
              Choose a car <span>{quotes.length} options</span>
            </h2>

            <div className="opt-list">
              {quotes.map((q) => (
                <RideOption
                  key={q.ride.id}
                  q={q}
                  selected={q.ride.id === booking.rideId}
                  cheapest={q.ride.id === cheapest.ride.id}
                  onSelect={() => chooseRide(q.ride.id)}
                />
              ))}
            </div>
          </section>
        </div>

        {/* ---------- right column ---------- */}
        <aside className="summary">
          <section className="panel">
            <RouteMap
              seed={booking.from + booking.to || "preview"}
              progress={hasRoute ? 0.45 : 0.15}
              from={booking.fromTag || "Pickup"}
              to={booking.toTag || booking.to || "Drop-off"}
              eta={selected.eta}
            />

            <div className="sum-meta">
              <div>
                <strong>{selected.eta} min</strong>
                <small>Pickup ETA</small>
              </div>
              <div>
                <strong>{selected.distance} km</strong>
                <small>Distance</small>
              </div>
              <div>
                <strong className="mono">{inr(selected.fare)}</strong>
                <small>Fare</small>
              </div>
            </div>

            <FareBreakdown q={selected} />

            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              style={{ marginTop: 16 }}
              disabled={!hasRoute}
              onClick={() => {
                if (requireAuth("book")) setPaying(true);
              }}
            >
              <Icon name={user ? "lock" : "user"} size={16} />
              {hasRoute
                ? user
                  ? `Continue · ${inr(selected.fare)}`
                  : `Sign in to book · ${inr(selected.fare)}`
                : "Add a drop-off to continue"}
            </button>

            {!hasRoute && (
              <p className="fare-note" style={{ justifyContent: "center" }}>
                <Icon name="pin" size={13} /> Pick a drop-off above to see a real fare.
              </p>
            )}

            {hasRoute && !user && (
              <p className="fare-note" style={{ justifyContent: "center" }}>
                <Icon name="lock" size={13} /> Your fare is ready. Sign in or create an account to confirm.
              </p>
            )}
          </section>

          <section className="panel">
            <h2 className="panel-title">
              <Icon name="shield" size={16} />
              Every trip includes
            </h2>
            <ul className="inc-list">
              {[
                "Police-verified drivers",
                "Fare locked at booking",
                "Free cancellation in 3 min",
                "24×7 trip support",
              ].map((t) => (
                <li key={t}>
                  <Icon name="check" size={13} strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {paying && hasRoute && <PaySheet open onClose={() => setPaying(false)} />}
    </div>
  );
}