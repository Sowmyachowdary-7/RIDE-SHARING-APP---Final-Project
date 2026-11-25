/* ---------- formatting ---------- */
export const inr = (n) => "\u20B9" + Math.round(n).toLocaleString("en-IN");

export const cx = (...parts) => parts.filter(Boolean).join(" ");

/* ---------- validation ---------- */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
export const PHONE_RE = /^[6-9]\d{9}$/;

export const isEmail = (s) => EMAIL_RE.test(s.trim());
/** accepts 10-digit Indian mobile, with or without +91 / separators */
export const isPhone = (s) => PHONE_RE.test(s.replace(/[\s-]/g, "").replace(/^(\+91|91|0)/, ""));

/* ---------- password strength ---------- */
/** 0-4, used by the register form's meter */
export function strengthOf(pw = "") {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (pw.length >= 12) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^\w\s]/.test(pw)) score += 1;
  return Math.min(score, 4);
}

export function validate({ name = "", email = "", phone = "", password = "", confirm = "" }, mode) {
  const e = {};

  if (mode === "register") {
    if (!name.trim()) e.name = "Tell us what to call you";
    else if (name.trim().length < 2) e.name = "That looks too short";

    if (!phone.trim()) e.phone = "We need a number to reach you on";
    else if (!isPhone(phone)) e.phone = "Enter a 10-digit mobile number";
  }

  if (!email.trim()) e.email = "Email is required";
  else if (!isEmail(email)) e.email = "That email does not look right";

  if (!password) e.password = "Password is required";
  else if (mode === "register" && password.length < 8) e.password = "Use at least 8 characters";

  if (mode === "register" && confirm !== password) e.confirm = "Passwords do not match";

  return e;
}

/* ---------- deterministic random from a seed ---------- */
export function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
}

/* ---------- fare engine ---------- */
function surgeFor(km_) {
  if (km_ <= 18) return 1;
  if (km_ <= 32) return 1.15;
  if (km_ <= 48) return 1.32;
  return 1.48;
}

/**
 * Fare for one route + tier. Distances stay stable across renders
 * so every tier quotes a consistent distance.
 */
export function quote({ to, ride, distance }) {
  const minutes = Math.round((distance / ride.speed) * 60 + 2);
  const mult = surgeFor(distance);
  const raw = ride.base + distance * ride.perKm + minutes * ride.perMin;
  const fare = Math.round((raw * mult) / 5) * 5;

  return {
    distance: Number(distance.toFixed(1)),
    minutes,
    mult,
    fare,
    base: ride.base,
    distanceCost: Math.round(distance * ride.perKm),
    timeCost: Math.round(minutes * ride.perMin),
    surgeCost: Math.max(0, fare - Math.round(raw)),
    eta: ride.eta + Math.round(seeded(to) * 6),
  };
}

/* ---------- svg route ---------- */
const W = 600;
const H = 320;

export const MAP_W = W;
export const MAP_H = H;

export function routePath(seed) {
  const pts = 7;
  let d = "";
  for (let i = 0; i <= pts; i += 1) {
    const t = i / pts;
    const x = 44 + t * (W - 92) + (seeded(seed + "x" + i) - 0.5) * 44;
    const y = H - 48 - Math.sin(t * Math.PI) * (H * 0.44) + (seeded(seed + "y" + i) - 0.5) * 32;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

export function pointAt(seed, t) {
  const pts = 7;
  const f = Math.min(Math.max(t, 0), 1) * pts;
  const i = Math.min(Math.floor(f), pts - 1);
  const local = f - i;
  const at = (k) => [
    44 + (k / pts) * (W - 92) + (seeded(seed + "x" + k) - 0.5) * 44,
    H - 48 - Math.sin((k / pts) * Math.PI) * (H * 0.44) + (seeded(seed + "y" + k) - 0.5) * 32,
  ];
  const [ax, ay] = at(i);
  const [bx, by] = at(i + 1);
  return [ax + (bx - ax) * local, ay + (by - ay) * local];
}