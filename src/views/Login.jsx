import { useState } from "react";
import AuthShell, { Field, PasswordField } from "../components/AuthShell.jsx";
import Icon from "../components/Icon.jsx";
import { validate } from "../lib/format.js";
import { DEMO } from "../lib/data.js";
import { useApp } from "../lib/app-context.js";

const ROLES = [
  {
    id: "user",
    icon: "user",
    label: "Rider",
    blurb: "Book rides and pay",
  },
  {
    id: "admin",
    icon: "shield",
    label: "Administrator",
    blurb: "Trips, fleet and revenue",
  },
];

export default function Login() {
  const { login, go, authReturn } = useApp();

  const [role, setRole] = useState("user");
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const isAdmin = role === "admin";
  const demo = isAdmin ? DEMO.admin : DEMO.user;

  const set = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const pickRole = (id) => {
    setRole(id);
    setErrors({});
  };

  const submit = (e) => {
    e.preventDefault();

    const found = validate(form, "login");
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    setBusy(true);
    setTimeout(() => {
      const res = login(form.email, role);
      if (!res.ok) {
        setBusy(false);
        setErrors({ email: res.error });
      }
    }, 800);
  };

  const fillDemo = () => {
    setForm({ email: demo.email, password: demo.password });
    setErrors({});
  };

  return (
    <AuthShell
      title={isAdmin ? "Operations sign in" : "Welcome back"}
      sub={
        isAdmin
          ? "Monitor live trips, manage the driver fleet and reconcile today's revenue."
          : "Sign in to book rides, save places and keep your fare history in one place."
      }
      switchTo={
        isAdmin ? (
          <>
            Booking a ride?{" "}
            <button type="button" onClick={() => pickRole("user")}>
              Switch to rider sign in
            </button>
          </>
        ) : (
          <>
            New to Rido?{" "}
            <button type="button" onClick={() => go("register")}>
              Create an account
            </button>
          </>
        )
      }
    >
      <div className="role-pick" role="tablist" aria-label="Account type">
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={role === r.id}
            className={`role-card${role === r.id ? " is-on" : ""}`}
            onClick={() => pickRole(r.id)}
          >
            <span className="role-ic">
              <Icon name={r.icon} size={18} />
            </span>
            <strong>{r.label}</strong>
            <small>{r.blurb}</small>
          </button>
        ))}
      </div>

      {authReturn && !isAdmin && (
        <div className="auth-note">
          <Icon name="lock" size={15} />
          <span>Sign in to continue with your booking.</span>
        </div>
      )}

      {isAdmin && (
        <div className="auth-note auth-note-info">
          <Icon name="lock" size={15} />
          <span>Staff access is invite-only. Try the demo admin credentials below.</span>
        </div>
      )}

      <form className="auth-form" onSubmit={submit} noValidate>
        <Field
          id="email"
          label="Email"
          type="email"
          icon="message"
          placeholder={isAdmin ? "ops@rido.app" : "you@example.com"}
          autoComplete="email"
          inputMode="email"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
        />

        <PasswordField
          id="password"
          label="Password"
          placeholder="••••••••"
          value={form.password}
          onChange={set("password")}
          error={errors.password}
        />

        {!isAdmin && (
          <div className="auth-row">
            <label className="check">
              <input type="checkbox" defaultChecked />
              <span>Keep me signed in</span>
            </label>
            <button
              type="button"
              className="linkish"
              onClick={() => setErrors({ password: "Password reset is not wired up in this demo" })}
            >
              Forgot password?
            </button>
          </div>
        )}

        <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
          {busy ? (
            <>
              <Icon name="lock" size={16} />
              Signing in…
            </>
          ) : (
            <>
              {isAdmin ? "Open dashboard" : "Sign in"}
              <Icon name="arrowRight" size={16} />
            </>
          )}
        </button>

        <button type="button" className="btn btn-ghost btn-block" onClick={fillDemo}>
          <Icon name="sparkle" size={15} />
          Use demo {isAdmin ? "admin" : "rider"} account
        </button>
      </form>

      <p className="auth-fine">
        <Icon name="shield" size={13} />
        {isAdmin
          ? "Admin sessions are logged and read-only in this build."
          : "We never sell your data. Demo builds skip password checks."}
      </p>
    </AuthShell>
  );
}