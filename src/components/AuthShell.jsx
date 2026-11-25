import { useState } from "react";
import Icon from "./Icon.jsx";
import { cx, strengthOf } from "../lib/format.js";

/* ---------------------------------------------------------------
   Form field with label, optional hint and error text
   --------------------------------------------------------------- */
export function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  hint,
  icon,
  autoComplete,
  placeholder,
  inputMode,
  children,
}) {
  return (
    <div className={cx("field", error && "has-error")}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>

      <div className="field-box">
        {icon && (
          <span className="field-ic">
            <Icon name={icon} size={17} />
          </span>
        )}
        <input
          id={id}
          className="field-input"
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e) => onChange(e.target.value)}
        />
        {children}
      </div>

      {error ? (
        <p className="field-err" id={`${id}-err`}>
          <Icon name="sos" size={13} />
          {error}
        </p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   Password input with a show / hide toggle
   --------------------------------------------------------------- */
export function PasswordField({ id, label, value, onChange, error, autoComplete = "current-password", placeholder }) {
  const [show, setShow] = useState(false);

  return (
    <Field
      id={id}
      label={label}
      type={show ? "text" : "password"}
      value={value}
      onChange={onChange}
      error={error}
      placeholder={placeholder}
      autoComplete={autoComplete}
      icon="lock"
    >
      <button
        type="button"
        className="field-eye"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "Hide password" : "Show password"}
      >
        <Icon name={show ? "close" : "locate"} size={16} />
      </button>
    </Field>
  );
}

/* ---------------------------------------------------------------
   Password strength meter (register only)
   --------------------------------------------------------------- */
const LABELS = ["Too short", "Weak", "Fair", "Strong", "Excellent"];
const TINTS = ["var(--c-pink)", "var(--c-pink)", "var(--c-amber)", "var(--c-lime)", "var(--c-lime)"];

export function StrengthMeter({ pw }) {
  const score = strengthOf(pw);
  if (!pw) return null;

  return (
    <div className="strength" aria-live="polite">
      <div className="strength-bars">
        {[0, 1, 2, 3].map((i) => (
          <i
            key={i}
            style={{ background: i < score ? TINTS[score] : "rgba(255,255,255,.1)" }}
          />
        ))}
      </div>
      <small style={{ color: TINTS[score] }}>{LABELS[score]}</small>
    </div>
  );
}

/* ---------------------------------------------------------------
   AuthShell — split layout: brand panel on the left, form on the right
   --------------------------------------------------------------- */
const PROMISES = [
  { icon: "lock", text: "Fare locked the moment you book" },
  { icon: "shield", text: "Police-verified drivers only" },
  { icon: "bolt", text: "Cashless trips in 190+ cities" },
];

export default function AuthShell({ title, sub, children, footer, switchTo }) {
  return (
    <div className="auth shell">
      <div className="auth-brand">
        <span className="eyebrow">Rido</span>
        <h1 className="auth-title">{title}</h1>
        <p className="lead">{sub}</p>

        <ul className="auth-promises">
          {PROMISES.map((p) => (
            <li key={p.text}>
              <span>
                <Icon name={p.icon} size={15} />
              </span>
              {p.text}
            </li>
          ))}
        </ul>

        <div className="auth-quote">
          <Icon name="quote" size={22} />
          <p>
            I stopped opening three apps to compare prices. Rido shows one number and it is the
            number I pay.
          </p>
          <small>Devika Rao · Bengaluru</small>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card">
          {children}
          {switchTo && <div className="auth-switch">{switchTo}</div>}
          {footer}
        </div>
      </div>
    </div>
  );
}