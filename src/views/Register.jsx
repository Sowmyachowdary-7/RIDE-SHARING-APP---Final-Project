import { useState } from "react";
import AuthShell, { Field, PasswordField, StrengthMeter } from "../components/AuthShell.jsx";
import Icon from "../components/Icon.jsx";
import { strengthOf, validate } from "../lib/format.js";
import { useApp } from "../lib/app-context.js";

const EMPTY = { name: "", email: "", phone: "", password: "", confirm: "" };

export default function Register() {
  const { register, go, authReturn } = useApp();

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [agree, setAgree] = useState(false);

  const set = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();

    const found = validate(form, "register");
    if (!agree) found.agree = "Please accept the terms to continue";
    setErrors(found);

    if (Object.keys(found).length) return;

    setBusy(true);
    setTimeout(() => register(form), 900);
  };

  const strong = strengthOf(form.password) >= 3;

  return (
    <AuthShell
      title="Create your account"
      sub="One account for every city, every car and every fare. It takes about forty seconds."
      switchTo={
        <>
          Already have an account?{" "}
          <button type="button" onClick={() => go("login")}>
            Sign in
          </button>
        </>
      }
    >
      <div className="auth-note auth-note-info">
        <Icon name="user" size={15} />
        <span>Rider account. Administrator access is granted internally.</span>
      </div>
      {authReturn && (
        <div className="auth-note">
          <Icon name="lock" size={15} />
          <span>Sign up to continue with your booking.</span>
        </div>
      )}

      <form className="auth-form" onSubmit={submit} noValidate>
        <Field
          id="name"
          label="Full name"
          icon="user"
          placeholder="Aarav Mehta"
          autoComplete="name"
          value={form.name}
          onChange={set("name")}
          error={errors.name}
        />

        <Field
          id="phone"
          label="Mobile number"
          icon="phone"
          placeholder="98765 43210"
          autoComplete="tel"
          inputMode="tel"
          value={form.phone}
          onChange={set("phone")}
          error={errors.phone}
          hint="Used only for trip updates and driver contact."
        />

        <Field
          id="email"
          label="Email"
          type="email"
          icon="message"
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
        />

        <div>
          <PasswordField
            id="password"
            label="Password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={form.password}
            onChange={set("password")}
            error={errors.password}
          />
          <StrengthMeter pw={form.password} />
        </div>

        <PasswordField
          id="confirm"
          label="Confirm password"
          placeholder="Repeat it"
          autoComplete="new-password"
          value={form.confirm}
          onChange={set("confirm")}
          error={errors.confirm}
        />

        <div className={errors.agree ? "has-error" : ""}>
          <label className="check">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>
              I agree to the <button type="button" className="linkish">terms</button> and{" "}
              <button type="button" className="linkish">privacy policy</button>.
            </span>
          </label>
          {errors.agree && (
            <p className="field-err">
              <Icon name="sos" size={13} />
              {errors.agree}
            </p>
          )}
        </div>

        <button
          className="btn btn-primary btn-lg btn-block"
          type="submit"
          disabled={busy || !strong}
        >
          {busy ? (
            <>
              <Icon name="sparkle" size={16} />
              Creating account…
            </>
          ) : (
            <>
              Create account
              <Icon name="arrowRight" size={16} />
            </>
          )}
        </button>

        {!strong && form.password.length > 0 && (
          <p className="auth-hint-warn">
            <Icon name="lock" size={13} /> Add a mix of letters, numbers or symbols to continue.
          </p>
        )}
      </form>

      <p className="auth-fine">
        <Icon name="shield" size={13} /> Your number stays masked until a trip is confirmed.
      </p>
    </AuthShell>
  );
}