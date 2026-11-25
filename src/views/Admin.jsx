import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { ADMIN_FLEET, ADMIN_HOURLY, ADMIN_STATS, ADMIN_TRIPS } from "../lib/data.js";
import { inr } from "../lib/format.js";
import { useApp } from "../lib/app-context.js";

const STATUS_TINT = {
  Completed: "var(--c-lime)",
  "On trip": "var(--c-cyan)",
  Available: "var(--c-violet)",
  Break: "var(--c-amber)",
  Cancelled: "var(--c-pink)",
};

function Badge({ children }) {
  return (
    <span className="badge" style={{ "--tint": STATUS_TINT[children] ?? "var(--t-mid)" }}>
      {children}
    </span>
  );
}

function StatCard({ stat }) {
  const shown =
    stat.money
      ? inr(stat.value)
      : stat.oneDp
        ? stat.value.toFixed(1)
        : stat.value.toLocaleString("en-IN");

  const up = stat.delta >= 0;

  return (
    <article className="stat" style={{ "--tint": stat.tint }}>
      <span className="stat-ic">
        <Icon name={stat.icon} size={17} />
      </span>
      <strong className="mono">{shown}</strong>
      <small>{stat.label}</small>
      <span className={`stat-delta${up ? " up" : " down"}`}>
        <Icon name={up ? "arrowRight" : "arrowLeft"} size={12} />
        {Math.abs(stat.delta)}% vs yesterday
      </span>
    </article>
  );
}

export default function Admin() {
  const { user, isAdmin, go } = useApp();
  const [tab, setTab] = useState("trips");

  /* nobody should be looking at this without staff access */
  if (!user || !isAdmin) {
    return (
      <div className="view shell locked">
        <Icon name="lock" size={26} />
        <h1>Staff only</h1>
        <p>You need an administrator account to open the operations dashboard.</p>
        <button className="btn btn-primary" onClick={() => go("login")}>
          Sign in as admin
          <Icon name="arrowRight" size={15} />
        </button>
      </div>
    );
  }

  const peak = Math.max(...ADMIN_HOURLY.map((h) => h.v));

  return (
    <div className="view shell admin">
      <header className="admin-head">
        <div>
          <span className="eyebrow">Operations</span>
          <h1>Good to see you, {user.name.split(" ")[0]}</h1>
          <p className="lead">
            Live view of trips, driver supply and today&rsquo;s takings across all Rido cities.
          </p>
        </div>

        <div className="admin-head-cta">
          <span className="badge" style={{ "--tint": "var(--c-lime)" }}>
            <Icon name="dot" size={10} /> Systems normal
          </span>
          <button className="btn btn-ghost btn-sm" onClick={() => go("home")}>
            <Icon name="home" size={15} /> Back to site
          </button>
        </div>
      </header>

      <div className="admin-stats">
        {ADMIN_STATS.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <div className="admin-split">
        <section className="panel chart-panel">
          <div className="panel-head">
            <h2 className="panel-title">
              <Icon name="route" size={16} /> Trips per hour
            </h2>
            <small className="panel-sub">Peak {peak} at {ADMIN_HOURLY.find((h) => h.v === peak).h}:00</small>
          </div>

          <div className="chart" role="img" aria-label={`Trips per hour, peaking at ${peak} trips.`}>
            {ADMIN_HOURLY.map((h) => (
              <div className="chart-col" key={h.h} title={`${h.h}:00 — ${h.v} trips`}>
                <i style={{ height: `${(h.v / peak) * 100}%` }} />
                <small>{h.h}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">
              <Icon name="suv" size={16} /> Fleet status
            </h2>
            <small className="panel-sub">5 of 642 shown</small>
          </div>

          <ul className="fleet">
            {ADMIN_FLEET.map((d) => (
              <li key={d.plate}>
                <span className="avatar avatar-sm" style={{ background: "var(--grad-brand)" }}>
                  {d.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <div className="fleet-id">
                  <strong>{d.name}</strong>
                  <small>{d.car} · {d.plate}</small>
                </div>
                <span className="fleet-rating">
                  <Icon name="star" size={13} />
                  {d.rating.toFixed(1)}
                </span>
                <Badge>{d.status}</Badge>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="panel">
        <div className="panel-head">
          <div className="tabs" role="tablist" aria-label="Dashboard tables">
            <button role="tab" aria-selected={tab === "trips"} className={tab === "trips" ? "is-on" : ""} onClick={() => setTab("trips")}>
              Recent trips
            </button>
            <button role="tab" aria-selected={tab === "users"} className={tab === "users" ? "is-on" : ""} onClick={() => setTab("users")}>
              Riders
            </button>
          </div>
          <small className="panel-sub">Updated just now</small>
        </div>

        {tab === "trips" ? (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Trip</th>
                  <th>Rider</th>
                  <th>Route</th>
                  <th>Car</th>
                  <th>Fare</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {ADMIN_TRIPS.map((t) => (
                  <tr key={t.id}>
                    <td className="mono">{t.id}</td>
                    <td>
                      <strong>{t.rider}</strong>
                      <small>{t.when}</small>
                    </td>
                    <td>
                      {t.from} <Icon name="arrowRight" size={12} /> {t.to}
                    </td>
                    <td>{t.car}</td>
                    <td className="mono">{inr(t.fare)}</td>
                    <td>
                      <Badge>{t.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Rider</th>
                  <th>Account</th>
                  <th>Rides</th>
                  <th>Spend</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {ADMIN_TRIPS.map((t, i) => (
                  <tr key={t.rider}>
                    <td>
                      <strong>{t.rider}</strong>
                      <small>Joined {["Mar 2024", "Jul 2024", "Jan 2025", "Nov 2024", "Feb 2025"][i]}</small>
                    </td>
                    <td>Rider</td>
                    <td className="mono">{[42, 17, 8, 3, 61][i]}</td>
                    <td className="mono">{inr([9840, 3120, 1460, 420, 15300][i])}</td>
                    <td>
                      <Badge>{i === 3 ? "Break" : "Available"}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}