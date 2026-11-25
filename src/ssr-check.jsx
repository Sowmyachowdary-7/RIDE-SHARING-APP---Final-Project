import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import PaySheet from "./components/PaySheet.jsx";
import RideConfirmed from "./components/RideConfirmed.jsx";
import Admin from "./views/Admin.jsx";
import { AppProvider } from "./lib/store.jsx";
import { AppContext } from "./lib/app-context.js";
import { ACCOUNTS, RIDE_TYPES } from "./lib/data.js";
import { quote, seeded, validate, isEmail, isPhone } from "./lib/format.js";

/* ---- fare engine sanity ---- */
const from = "Flat 402, Sea Breeze Apartments";
const to = "Koramangala 5th Block, Bengaluru";
const distance = 4 + seeded(from + to) * 22;

for (const ride of RIDE_TYPES) {
  const q = quote({ to, ride, distance });
  const parts = q.base + q.distanceCost + q.timeCost + q.surgeCost;
  const ok = Math.abs(parts - q.fare) <= 5;
  console.log(
    `${ride.name.padEnd(12)} ${String(q.distance).padStart(5)}km ` +
      `${String(q.minutes).padStart(3)}min  x${q.mult}  ->  Rs ${q.fare}` +
      `   breakdown ${ok ? "OK" : `MISMATCH (${parts})`}`,
  );
  if (!ok) process.exitCode = 1;
}

/* deterministic quotes for the same route */
const a = quote({ to, ride: RIDE_TYPES[2], distance });
const b = quote({ to, ride: RIDE_TYPES[2], distance });
console.log(`\nstable quote  : ${a.fare === b.fare ? "OK" : "UNSTABLE"}`);
if (a.fare !== b.fare) process.exitCode = 1;

/* ---- auth validation ---- */
console.log("");
const authCases = [
  ["email good", isEmail("aarav@rido.app"), true],
  ["email bad", isEmail("aarav@rido"), false],
  ["phone good", isPhone("98765 43210"), true],
  ["phone +91", isPhone("+91 98765 43210"), true],
  ["phone short", isPhone("98765"), false],
  ["login needs pw", Boolean(validate({ email: "a@b.co" }, "login").password), true],
  ["register needs name", Boolean(validate({ email: "a@b.co", phone: "9876543210", password: "abcd1234", confirm: "abcd1234" }, "register").name), true],
  ["register short pw", Boolean(validate({ name: "Asha Rao", email: "a@b.co", phone: "9876543210", password: "abc", confirm: "abc" }, "register").password), true],
  ["register mismatch", Boolean(validate({ name: "Asha Rao", email: "a@b.co", phone: "9876543210", password: "abcd1234", confirm: "zzzz9999" }, "register").confirm), true],
  ["register clean", Object.keys(validate({ name: "Asha Rao", email: "a@b.co", phone: "9876543210", password: "abcd1234", confirm: "abcd1234" }, "register")).length, 0],
];

for (const [label, got, want] of authCases) {
  const ok = got === want;
  console.log(`auth   ${label.padEnd(20)} ${ok ? "OK" : `FAIL (got ${got}, want ${want})`}`);
  if (!ok) process.exitCode = 1;
}

const admins = Object.values(ACCOUNTS).filter((a) => a.role === "admin").length;
console.log(`auth   ${"admin accounts".padEnd(20)} ${admins > 0 ? "OK" : "FAIL (none defined)"}`);
if (admins === 0) process.exitCode = 1;

/* ---- render smoke test ---- */
const noop = () => {};
const receipt = {
  driver: { name: "Priya Nair", rating: 4.97, car: "Maruti Dzire", plate: "KA 03 MJ 4471", tint: "var(--c-cyan)" },
  method: "UPI · aarav@okhdfc",
  total: 389,
  q: quote({ to, ride: RIDE_TYPES[2], distance }),
  route: { from, to },
};

const cases = [
  ["home", () => <App initialStage="home" />],
  ["book", () => <App initialStage="book" />],
  ["login", () => <App initialStage="login" />],
  ["register", () => <App initialStage="register" />],
  ["admin", () => <App initialStage="admin" />],
  [
    "pay sheet",
    () => (
      <AppProvider>
        <PaySheet open onClose={noop} />
      </AppProvider>
    ),
  ],
  [
    "receipt",
    () => (
      <AppProvider>
        <RideConfirmed receipt={receipt} />
      </AppProvider>
    ),
  ],
];

console.log("");
for (const [name, make] of cases) {
  try {
    const html = renderToString(make());
    console.log(`render ${name.padEnd(10)} OK  (${html.length} chars)`);
  } catch (err) {
    console.log(`render ${name.padEnd(10)} FAILED: ${err.message}`);
    process.exitCode = 1;
  }
}

/* ---- the admin dashboard itself, with staff signed in ----
   SSR has no localStorage, so the provider always starts logged
   out. Feed Admin a context by hand to prove the charts, tables
   and fleet list actually render. */
const staff = { name: "Priya Nair", email: "ops@rido.app", role: "admin" };

try {
  const html = renderToString(
    <AppContext.Provider value={{ user: staff, isAdmin: true, go: noop }}>
      <Admin />
    </AppContext.Provider>,
  );

  const must = ["Trips today", "Gross revenue", "Trips per hour", "Fleet status", "RD-48213"];
  const missing = must.filter((m) => !html.includes(m));
  console.log(`render ${"dashboard".padEnd(10)} ${missing.length ? `FAILED (missing ${missing})` : `OK  (${html.length} chars)`}`);
  if (missing.length) process.exitCode = 1;
} catch (err) {
  console.log(`render ${"dashboard".padEnd(10)} FAILED: ${err.message}`);
  process.exitCode = 1;
}