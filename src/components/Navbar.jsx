import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { useApp } from "../lib/app-context.js";
import { cx } from "../lib/format.js";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function AccountMenu() {
  const { user, isAdmin, logout, go } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="acct" ref={ref}>
      <button
        className={cx("acct-btn", isAdmin && "is-admin")}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
      >
        <span className="avatar avatar-sm">{initials(user.name)}</span>
        <span className="acct-name">{user.name.split(" ")[0]}</span>
        <Icon name={open ? "close" : "chevronDown"} size={14} />
      </button>

      {open && (
        <div className="acct-menu" role="menu">
          <div className="acct-head">
            <span className="avatar">{initials(user.name)}</span>
            <div>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
              <span className={`role-tag${isAdmin ? " admin" : ""}`}>
                <Icon name={isAdmin ? "shield" : "user"} size={11} />
                {isAdmin ? "Administrator" : "Rider"}
              </span>
            </div>
          </div>

          {isAdmin ? (
            <>
              <button role="menuitem" onClick={() => { setOpen(false); go("admin"); }}>
                <Icon name="route" size={15} /> Operations dashboard
              </button>
              <button role="menuitem" onClick={() => { setOpen(false); go("book"); }}>
                <Icon name="sedan" size={15} /> Book a ride
              </button>
              <button role="menuitem" disabled>
                <Icon name="suv" size={15} /> Fleet management
              </button>
            </>
          ) : (
            <>
              <button role="menuitem" onClick={() => { setOpen(false); go("book"); }}>
                <Icon name="sedan" size={15} /> Book a ride
              </button>
              <button role="menuitem" disabled>
                <Icon name="clock" size={15} /> Trip history
              </button>
              <button role="menuitem" disabled>
                <Icon name="locate" size={15} /> Saved places
              </button>
            </>
          )}

          <hr />

          <button role="menuitem" className="danger" onClick={() => { setOpen(false); logout(); }}>
            <Icon name="close" size={15} /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { stage, go, user, isAdmin } = useApp();

  return (
    <header className="nav">
      <div className="shell nav-in">
        <button className="logo" onClick={() => go("home")} aria-label="Rido home">
          <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#22d3ee" />
                <stop offset=".55" stopColor="#8b8cf8" />
                <stop offset="1" stopColor="#d879f9" />
              </linearGradient>
            </defs>
            <path
              d="M16 2.6 4.2 16.8c-.6.7 0 1.8.9 1.7l6.4-.5c.4 0 .8.2 1 .6l3 5.4c.3.5 1 .5 1.3 0l3-5.4c.2-.4.6-.6 1-.6l6.4.5c.9.1 1.5-1 .9-1.7Z"
              fill="url(#lg)"
            />
          </svg>
          Rido
        </button>

        <nav className="nav-links" aria-label="Primary">
          <button
            className={cx("nav-link", stage === "home" && "is-on")}
            onClick={() => go("home")}
          >
            Home
          </button>
          <button
            className={cx("nav-link", stage === "book" && "is-on")}
            onClick={() => go("book")}
          >
            Book
          </button>
          {isAdmin && (
            <button
              className={cx("nav-link", stage === "admin" && "is-on")}
              onClick={() => go("admin")}
            >
              Admin
            </button>
          )}
        </nav>

        {user ? (
          <>
            <button className="btn btn-primary btn-sm nav-cta" onClick={() => go(isAdmin ? "admin" : "book")}>
              {isAdmin ? "Dashboard" : "Book a ride"}
              <Icon name="arrowRight" size={15} />
            </button>
            <AccountMenu />
          </>
        ) : (
          <>
            <button className="btn btn-ghost btn-sm nav-cta" onClick={() => go("login")}>
              Sign in
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => go("register")}>
              Get started
            </button>
          </>
        )}
      </div>
    </header>
  );
}