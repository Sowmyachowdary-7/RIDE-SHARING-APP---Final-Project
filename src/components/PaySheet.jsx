import { useState } from "react";
import Icon from "./Icon.jsx";
import Sheet from "./Sheet.jsx";
import { FareBreakdown } from "./bits.jsx";
import { PAY_METHODS } from "../lib/data.js";
import { cx, inr } from "../lib/format.js";
import { useApp } from "../lib/app-context.js";

const TIPS = [0, 50, 100, 200];

export default function PaySheet({ open, onClose }) {
  const { selected, confirmRide, toast } = useApp();
  const [method, setMethod] = useState(PAY_METHODS[0].id);
  const [tip, setTip] = useState(0);
  const [busy, setBusy] = useState(false);

  const total = selected.fare + tip;

  const pay = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      const label = PAY_METHODS.find((m) => m.id === method);
      confirmRide(`${label.label} · ${label.sub}`);
      toast(`Paid ${inr(total)} · fare locked`, { icon: "check", tint: "var(--c-lime)" });
      onClose();
    }, 900);
  };

  return (
    <Sheet
      open={open}
      onClose={busy ? () => {} : onClose}
      title="Review and pay"
      sub={`${selected.ride.name} · ${selected.eta} min away`}
    >
      <div className="pay-amount">
        <div>
          <small>Total payable</small>
          <strong className="mono">{inr(total)}</strong>
        </div>
        <div className="pay-eta">
          <span className="live-dot" />
          <b className="mono">{selected.eta}</b> min
        </div>
      </div>

      <p className="pay-label">Add a tip</p>
      <div className="pay-tips">
        {TIPS.map((t) => (
          <button
            key={t}
            type="button"
            className={cx("chip", tip === t && "is-on")}
            onClick={() => setTip(t)}
          >
            {t === 0 ? "No tip" : inr(t)}
          </button>
        ))}
      </div>

      <p className="pay-label">Pay with</p>
      <div className="pay-cards">
        {PAY_METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            className={cx("pay-card", method === m.id && "is-on")}
            style={{ "--tint": m.tint }}
            onClick={() => setMethod(m.id)}
          >
            <Icon name={m.icon} size={17} style={{ color: m.tint }} />
            <span>
              <b>{m.label}</b>
              <small>{m.sub}</small>
            </span>
            <i className="pay-radio" />
          </button>
        ))}
      </div>

      <div style={{ marginTop: 18 }}>
        <FareBreakdown q={selected} />
      </div>

      <button className="btn btn-primary btn-lg btn-block" style={{ marginTop: 16 }} onClick={pay} disabled={busy}>
        <Icon name="lock" size={16} />
        {busy ? "Authorising…" : `Pay ${inr(total)}`}
      </button>

      <p className="fare-note" style={{ justifyContent: "center" }}>
        <Icon name="shield" size={13} /> Encrypted payment. Card details are never stored on device.
      </p>
    </Sheet>
  );
}