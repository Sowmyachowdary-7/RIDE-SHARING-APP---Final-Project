# Rido — ride-sharing front end

A React front-end for a ride-sharing app. Two views: a landing page and a
working booking flow (route → car tier → payment → confirmation).

No backend. Fares, ETAs, drivers and routes are generated on the client from a
deterministic seed, so the same route always quotes the same price.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run lint     # oxlint
npm run build    # production bundle into dist/
npm run check    # fare-engine sanity check + server-side render smoke test
```

## What's in it

**Landing page** — hero with a typewriter headline and an animated route map,
count-up stats, city marquee, feature grid, three-step explainer, live-trip
showcase, service guarantees, testimonials and a closing CTA.

**Auth** — one login form with a Rider / Administrator role picker, plus a
rider-only register page. Riders self-register; admin accounts are invite-only
and validated against a fixed list of emails. Sign-in state persists to
`localStorage`, so a reload keeps you signed in.

**Booking flow** — two address fields with suggestion dropdowns and saved
places, four car tiers quoted side by side, a map that redraws per route, an
itemised fare breakdown, a payment sheet with tip and method selection, and a
post-payment confirmation showing the assigned driver. Booking requires a
signed-in rider — the Continue button sends anonymous visitors to login and
returns them to their quote afterwards.

**Admin dashboard** — staff-only page behind the admin role, with today's
trip and revenue stats, an hourly demand chart, driver fleet status, and
switchable tables for recent trips and riders.

### Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Rider | `aarav@rido.app` | `rido1234` |
| Administrator | `ops@rido.app` | `admin123` |

Both have a one-click "use demo account" button on the login form.

## Structure

```
src/
  App.jsx                 shell, nav, footer, view switch
  components/
    Navbar.jsx           top navigation + account menu
    AuthShell.jsx         split brand/form layout, Field, PasswordField,
                          StrengthMeter
    Icon.jsx             51 inline SVG icons, no icon dependency
    RouteMap.jsx         SVG map: streets, route, moving vehicle
    SuggestInput.jsx     address field with filtered dropdown
    Sheet.jsx            bottom sheet / centred dialog
    PaySheet.jsx         fare review, tip, payment method
    RideConfirmed.jsx    post-payment receipt
    bits.jsx             RideOption, FareBreakdown, Avatar, Stars
    Toasts.jsx           transient notifications
  lib/
    store.jsx            app state (auth, booking, quotes, receipt, toasts)
    app-context.js       context object + useApp hook
    format.js            fare engine, currency, SVG geometry, validators
    data.js              cities, ride tiers, drivers, accounts, page copy
    hooks.js             count-up, typewriter, scroll lock, outside click
  views/
    Home.jsx             landing page
    Book.jsx             booking flow
    Login.jsx            sign in, rider or admin
    Register.jsx         rider registration
    Admin.jsx            operations dashboard
  styles/
    tokens.css           colours, radii, layout variables
    base.css             reset and typography
    app.css              components and views
  ssr-check.jsx          smoke test used by npm run check
```

## Notes

- **Roles.** `user` and `admin` both pass `requireAuth`, but the booking gate
  is rider-facing while `/admin` refuses anyone without the admin role and
  shows a "Staff only" screen instead of the dashboard.
- **Deterministic quotes.** `format.js` hashes the route string into a stable
  distance, so a given pickup/drop-off pair always produces the same fare and
  ETA across all four tiers.
- **Fare tiers** differ by base fee, per-km rate, per-minute rate and average
  speed, so a bike quotes a shorter, cheaper trip than an SUV over the same
  distance.
- **No animation library.** Motion is plain CSS transitions and keyframes.
- **No password storage.** The demo accepts any password and never persists
  one; `validate()` in `format.js` checks shape only.
- **Accessibility.** Semantic landmarks, labelled form fields with
  `aria-invalid` / `aria-describedby`, `role="tablist"` on the role picker and
  dashboard tabs, `aria-pressed` on the car-tier toggles, focus-visible rings,
  and a reduced-motion block.