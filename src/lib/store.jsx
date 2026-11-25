import { useCallback, useMemo, useRef, useState } from "react";
import { ACCOUNTS, DRIVERS, RIDE_TYPES, SAVED_PLACES } from "./data.js";
import { quote, seeded } from "./format.js";
import { useLocalStorage } from "./hooks.js";
import { AppContext } from "./app-context.js";

const DEFAULT_PICKUP = SAVED_PLACES[0].text;

export function AppProvider({ children, initialStage = "home" }) {
  const [stage, setStage] = useState(initialStage);
  const [toasts, setToasts] = useState([]);
  const [receipt, setReceipt] = useState(null);
  const [user, setUser] = useLocalStorage("rido.user", null);
  const [authReturn, setAuthReturn] = useState(null);
  const timers = useRef(new Map());
  const seq = useRef(0);

  const [booking, setBooking] = useState({
    from: DEFAULT_PICKUP,
    fromTag: "Home",
    to: "",
    toTag: "",
    rideId: "prime",
  });

  /* ---------------- toasts ---------------- */
  const dismiss = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
  }, []);

  const toast = useCallback(
    (message, { icon = "check", tint = "var(--c-lime)" } = {}) => {
      seq.current += 1;
      const id = seq.current;
      setToasts((t) => [...t.slice(-2), { id, message, icon, tint }]);
      timers.current.set(id, setTimeout(() => dismiss(id), 3800));
    },
    [dismiss],
  );

  /* ---------------- quotes ---------------- */
  const hasRoute = Boolean(booking.to.trim());

  /** one distance per route keeps every tier on the same journey */
  const distance = useMemo(
    () => (hasRoute ? 4 + seeded(booking.from + booking.to) * 22 : 9.4),
    [booking.from, booking.to, hasRoute],
  );

  const quotes = useMemo(
    () =>
      RIDE_TYPES.map((ride) => ({
        ride,
        ...quote({ to: booking.to || "destination", ride, distance }),
      })),
    [booking.to, distance],
  );

  const selected = quotes.find((q) => q.ride.id === booking.rideId) ?? quotes[0];

  const patch = useCallback((p) => {
    setReceipt(null);
    setBooking((b) => ({ ...b, ...p }));
  }, []);

  const swapEnds = useCallback(() => {
    setReceipt(null);
    setBooking((b) => ({
      ...b,
      from: b.to || b.from,
      fromTag: b.toTag || "Pickup",
      to: "",
      toTag: "",
    }));
  }, []);

  const chooseRide = useCallback((id) => {
    setReceipt(null);
    setBooking((b) => ({ ...b, rideId: id }));
  }, []);

  /* ---------------- booking confirm ---------------- */
  const confirmRide = useCallback(
    (method) => {
      const driver = DRIVERS[Math.floor(seeded(booking.from + booking.to) * 100) % DRIVERS.length];
      setReceipt({ driver, method, total: selected.fare, q: selected, route: { ...booking } });
      toast(`${driver.name.split(" ")[0]} is ${selected.eta} min away`, {
        icon: "nav",
        tint: "var(--c-cyan)",
      });
    },
    [booking, selected, toast],
  );

  const startOver = useCallback(() => {
    setReceipt(null);
    setBooking((b) => ({ ...b, to: "", toTag: "" }));
  }, []);

  const go = useCallback((next) => {
    setStage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  /* ---------------- auth ---------------- */
  const nameFromEmail = (email) => {
    const local = email.split("@")[0].replace(/[._-]+/g, " ");
    return local.replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const finishAuth = useCallback(
    (next) => {
      const dest = authReturn ?? next ?? "home";
      setAuthReturn(null);
      setStage(dest);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [authReturn],
  );

  const login = useCallback(
    (email, role = "user") => {
      const known = ACCOUNTS[email.trim().toLowerCase()];
      const isAdmin = role === "admin";

      /* an admin email is required on the admin form */
      if (isAdmin && known?.role !== "admin") {
        return { ok: false, error: "No administrator account with that email" };
      }

      const account = isAdmin
        ? { name: known.name, email, role: "admin", since: Date.now() }
        : { name: nameFromEmail(email), email, role: "user", since: Date.now() };

      setUser(account);

      if (isAdmin) {
        toast(`Signed in as ${account.name}`, { icon: "shield", tint: "var(--c-amber)" });
        setAuthReturn(null);
        setStage("admin");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return { ok: true };
      }

      toast(`Welcome back, ${account.name.split(" ")[0]}`, { icon: "check" });
      finishAuth("book");
      return { ok: true };
    },
    [finishAuth, setUser, toast],
  );

  const register = useCallback(
    ({ name, email, phone }) => {
      setUser({ name: name.trim(), email, phone, role: "user", since: Date.now() });
      toast(`Account created — welcome, ${name.trim().split(" ")[0]}`, { icon: "sparkle" });
      finishAuth("book");
    },
    [finishAuth, setUser, toast],
  );

  const logout = useCallback(() => {
    setUser(null);
    go("home");
    toast("Signed out", { icon: "check", tint: "var(--c-violet)" });
  }, [go, setUser, toast]);

  /**
   * Guards anything that needs an account. Returns true when the
   * visitor is allowed through, otherwise sends them to sign in
   * and remembers where they were headed.
   */
  const requireAuth = useCallback(
    (next = "book", role = "user") => {
      if (user && (user.role === role || user.role === "admin")) return true;
      setAuthReturn(next);
      setStage("login");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return false;
    },
    [user],
  );

  /** true when an administrator is signed in */
  const isAdmin = user?.role === "admin";

  const value = useMemo(
    () => ({
      stage,
      go,
      booking,
      patch,
      swapEnds,
      chooseRide,
      quotes,
      selected,
      hasRoute,
      receipt,
      confirmRide,
      startOver,
      toasts,
      toast,
      dismiss,
      user,
      isAdmin,
      login,
      register,
      logout,
      requireAuth,
      authReturn,
    }),
    [authReturn, booking, chooseRide, confirmRide, dismiss, go, hasRoute, isAdmin, login, logout, patch, quotes, receipt, register, requireAuth, selected, stage, startOver, swapEnds, toast, toasts, user],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}