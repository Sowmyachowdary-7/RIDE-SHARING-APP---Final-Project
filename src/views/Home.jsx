import Icon from "../components/Icon.jsx";
import RouteMap from "../components/RouteMap.jsx";
import {
  FEATURES,
  GUARANTEES,
  HERO_CITIES,
  MARQUEE_CITIES,
  QUOTES,
  STATS,
  STEPS,
} from "../lib/data.js";
import { useCountUp, useTypewriter } from "../lib/hooks.js";
import { useApp } from "../lib/app-context.js";

/* ---------- stat that counts up ---------- */
function Stat({ to, suffix = "", decimals = 0, label }) {
  const [ref, v] = useCountUp(to, { decimals });
  return (
    <div className="proof-item" ref={ref}>
      <strong className="mono">
        {v}
        {suffix}
      </strong>
      <small>{label}</small>
    </div>
  );
}

/* ---------- hero visual ---------- */
function HeroVisual() {
  return (
    <div className="hero-stage">
      <div className="hero-map float">
        <RouteMap seed="hero-demo" progress={0.4} from="Bandra West" to="Worli" eta={3} />
      </div>

      <div className="hero-chip hero-chip--fare float">
        <span className="hc-ic" style={{ color: "var(--c-cyan)" }}>
          <Icon name="wallet" size={16} />
        </span>
        <div>
          <small>Estimated fare</small>
          <strong className="mono">₹248</strong>
        </div>
        <span className="hc-delta">
          <Icon name="check" size={11} strokeWidth={3} /> locked
        </span>
      </div>

      <div className="hero-chip hero-chip--drv">
        <span className="avatar" style={{ width: 38, height: 38, fontSize: 13, background: "var(--c-cyan)" }}>
          PN
        </span>
        <div>
          <strong>Priya N.</strong>
          <small>4.97 · KA 03 MJ 4471</small>
        </div>
        <span className="hc-call">
          <Icon name="phone" size={14} />
        </span>
      </div>

      <div className="hero-chip hero-chip--seat float">
        <Icon name="seat" size={17} style={{ color: "var(--c-violet)" }} />
        <div>
          <strong className="mono">4</strong>
          <small>seats free</small>
        </div>
      </div>
    </div>
  );
}

/* ---------- scrolling city strip ---------- */
function Marquee() {
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-track">
        {[0, 1].map((k) => (
          <div className="mq-set" key={k}>
            {MARQUEE_CITIES.map((c) => (
              <span className="mq-item" key={c}>
                <Icon name="pin" size={13} />
                {c}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const { go, user } = useApp();
  const city = useTypewriter(HERO_CITIES);

  return (
    <div className="view">
      {/* ---------- hero ---------- */}
      <section className="hero shell">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">Live in 190+ cities</span>

            <h1 className="hero-title">
              Ride anywhere in
              <br />
              <span className="grad-text">
                {city}
                <i className="caret" />
              </span>
            </h1>

            <p className="lead">
              Book in three taps, watch your driver approach on a live map, and pay without
              reaching for cash. One locked fare, zero surprises.
            </p>

            <div className="hero-cta">
              <button className="btn btn-primary btn-lg" onClick={() => go("book")}>
                <Icon name="bolt" size={17} />
                {user ? `Book a ride, ${user.name.split(" ")[0]}` : "Book a ride"}
                <Icon name="arrowRight" size={16} />
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => document.querySelector("#how")?.scrollIntoView({ behavior: "smooth" })}>
                How it works
              </button>
            </div>

            <div className="hero-chips">
              <span className="chip">
                <Icon name="shield" size={14} /> Verified drivers
              </span>
              <span className="chip">
                <Icon name="lock" size={14} /> Fare locked
              </span>
              <span className="chip">
                <Icon name="leaf" size={14} /> EV options
              </span>
              <span className="chip">
                <Icon name="sos" size={14} /> 24×7 SOS
              </span>
            </div>
          </div>

          <HeroVisual />
        </div>

        <div className="proof-bar">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </section>

      <Marquee />

      {/* ---------- features ---------- */}
      <section className="section shell">
        <div className="sec-head sec-head--c">
          <span className="eyebrow">Why Rido</span>
          <h2 className="sec-title">
            Built for the part of the trip
            <br />
            <span className="grad-text">everyone else skips</span>
          </h2>
          <p className="lead">
            Booking a car is the easy bit. The hard part is knowing what you are paying for, where
            your car actually is, and who is getting in it.
          </p>
        </div>

        <div className="feat-grid">
          {FEATURES.map((f, i) => (
            <article key={f.title} className="feat" style={{ "--tint": f.tint }}>
              <span className="feat-ic">
                <Icon name={f.icon} size={21} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.copy}</p>
              <span className="feat-idx mono">{String(i + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- steps ---------- */}
      <section className="section shell" id="how">
        <div className="sec-head sec-head--c">
          <span className="eyebrow">How it works</span>
          <h2 className="sec-title">
            Three taps, <span className="grad-text">one locked fare</span>
          </h2>
        </div>

        <div className="steps">
          {STEPS.map((s, i) => (
            <div key={s.title}>
              <span className="step-num mono" style={{ color: s.tint }}>
                0{i + 1}
              </span>
              <span className="step-ic" style={{ color: s.tint }}>
                <Icon name={s.icon} size={24} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- showcase ---------- */}
      <section className="section shell">
        <div className="showcase">
          <div>
            <span className="eyebrow">Live trip view</span>
            <h2 className="showcase-title">
              See the car, <span className="grad-text">not just a dot</span>
            </h2>
            <p className="lead">
              Every active ride renders a real route with the vehicle, the road ahead, and an ETA
              that recalculates as traffic changes. Share the link and a friend can watch too.
            </p>

            <ul className="showcase-list">
              {[
                "Street-level route rendering",
                "ETA recalculated every few seconds",
                "Live driver contact and share-trip",
                "Fare breakdown that never shifts",
              ].map((t) => (
                <li key={t}>
                  <span>
                    <Icon name="check" size={13} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <button className="btn btn-primary" onClick={() => go("book")}>
              Plan a trip
              <Icon name="arrowRight" size={15} />
            </button>
          </div>

          <RouteMap seed="showcase" progress={0.68} from="Koramangala" to="Indiranagar" eta={2} />
        </div>
      </section>

      {/* ---------- guarantees ---------- */}
      <section className="section shell">
        <div className="sec-head sec-head--c">
          <span className="eyebrow">The promise</span>
          <h2 className="sec-title">What Rido commits to</h2>
        </div>

        <div className="guar-grid">
          {GUARANTEES.map((g) => (
            <div key={g.label} className="guar">
              <span className="guar-ic">
                <Icon name="check" size={15} strokeWidth={3} />
              </span>
              <div>
                <strong>{g.label}</strong>
                <small>{g.desc}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- quotes ---------- */}
      <section className="section shell">
        <div className="sec-head sec-head--c">
          <span className="eyebrow">Real riders</span>
          <h2 className="sec-title">What people say after a week</h2>
        </div>

        <div className="quotes">
          {QUOTES.map((q) => (
            <figure key={q.name} className="quote" style={{ "--tint": q.tint }}>
              <Icon name="quote" size={24} className="quote-mark" />
              <blockquote>{q.text}</blockquote>
              <figcaption>
                <span className="avatar" style={{ width: 38, height: 38, fontSize: 13, background: q.tint }}>
                  {q.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <strong>{q.name}</strong>
                <small>{q.role}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- cta ---------- */}
      <section className="section shell">
        <div className="cta-band">
          <h2>
            Your next ride is <span className="grad-text">two taps away</span>
          </h2>
          <p className="lead">
            No sign-up wall. Set two pins and see a real fare before you give us anything.
          </p>
          <div className="cta-btns">
            <button className="btn btn-primary btn-lg" onClick={() => go("book")}>
              <Icon name="bolt" size={17} />
              Get a fare
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => go("book")}>
              See the map
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}