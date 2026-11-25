/* ---------- hero ---------- */
export const HERO_CITIES = ["Mumbai", "Bengaluru", "New Delhi", "Hyderabad", "Kochi"];

export const CITIES = [
  "Bandra Kurja Complex, Mumbai",
  "Andheri West, Mumbai",
  "Connaught Place, New Delhi",
  "Sector 18, Noida",
  "Koramangala 5th Block, Bengaluru",
  "Indiranagar 100ft Road, Bengaluru",
  "MG Road, Bengaluru",
  "Banjara Hills, Hyderabad",
  "Park Street, Kolkata",
  "Marine Drive, Kochi",
  "Satellite, Ahmedabad",
  "MG Road, Jaipur",
];

export const SAVED_PLACES = [
  { text: "Flat 402, Sea Breeze Apartments", tag: "Home", icon: "home" },
  { text: "Rido HQ, 7th Floor, Tech Park", tag: "Work", icon: "work" },
  { text: "T1 Terminal, International Departures", tag: "Airport", icon: "airport" },
  { text: "MG Road Metro, Green Line", tag: "Transit", icon: "metro" },
];

/* ---------- ride tiers ---------- */
export const RIDE_TYPES = [
  {
    id: "bike",
    name: "Rido Bike",
    sub: "Helmet included",
    icon: "bike",
    tint: "var(--c-lime)",
    base: 20,
    perKm: 6.5,
    perMin: 0.5,
    speed: 20,
    eta: 2,
    seats: 1,
  },
  {
    id: "lite",
    name: "Rido Lite",
    sub: "Everyday sedan",
    icon: "sedan",
    tint: "var(--c-cyan)",
    base: 45,
    perKm: 13.5,
    perMin: 1.2,
    speed: 19,
    eta: 3,
    seats: 4,
  },
  {
    id: "prime",
    name: "Rido Prime",
    sub: "Extra legroom",
    icon: "crown",
    tint: "var(--c-violet)",
    base: 70,
    perKm: 19,
    perMin: 1.6,
    speed: 20,
    eta: 6,
    seats: 4,
    top: true,
  },
  {
    id: "x",
    name: "Rido X",
    sub: "SUV, room for six",
    icon: "suv",
    tint: "var(--c-fuchsia)",
    base: 95,
    perKm: 25,
    perMin: 2.1,
    speed: 20,
    eta: 9,
    seats: 6,
  },
];

/* ---------- drivers ---------- */
export const DRIVERS = [
  { name: "Priya Nair", rating: 4.97, car: "Maruti Dzire", plate: "KA 03 MJ 4471", tint: "var(--c-cyan)" },
  { name: "Aarav Mehta", rating: 4.94, car: "Hyundai Aura", plate: "MH 04 RX 8821", tint: "var(--c-violet)" },
  { name: "Sana Fernandes", rating: 4.91, car: "Tata Nexon EV", plate: "MH 12 QE 1180", tint: "var(--c-lime)" },
];

/* ---------- payment ---------- */
export const PAY_METHODS = [
  { id: "upi", label: "UPI", sub: "aarav@okhdfc", icon: "wallet", tint: "var(--c-lime)" },
  { id: "visa", label: "Visa", sub: "•••• 9082", icon: "card", tint: "var(--c-violet)" },
  { id: "amex", label: "Amex", sub: "•••• 1007", icon: "card", tint: "var(--c-cyan)" },
  { id: "cash", label: "Cash", sub: "Pay at the end", icon: "wallet", tint: "var(--c-amber)" },
];

/* ---------- home content ---------- */
export const MARQUEE_CITIES = [
  "Mumbai",
  "Bengaluru",
  "New Delhi",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Kochi",
  "Goa",
  "Chandigarh",
];

export const STATS = [
  { to: 214, suffix: "M+", label: "Rides completed" },
  { to: 62, suffix: "K", label: "Verified drivers" },
  { to: 190, suffix: "+", label: "Cities live" },
  { to: 4.87, suffix: "", decimals: 2, label: "Average rating" },
];

export const FEATURES = [
  {
    icon: "lock",
    tint: "var(--c-cyan)",
    title: "Fare locked before you go",
    copy: "One honest number the moment you book. It does not move when traffic does.",
  },
  {
    icon: "locate",
    tint: "var(--c-lime)",
    title: "Live driver tracking",
    copy: "Watch the car approach street by street with an ETA that keeps recalculating.",
  },
  {
    icon: "shield",
    tint: "var(--c-violet)",
    title: "Verified drivers only",
    copy: "Police checks, masked phone numbers and a rating floor before onboarding.",
  },
  {
    icon: "card",
    tint: "var(--c-fuchsia)",
    title: "Cashless by default",
    copy: "UPI, cards and wallets. Split a fare across riders without the awkward maths.",
  },
  {
    icon: "star",
    tint: "var(--c-amber)",
    title: "Two-way ratings",
    copy: "Drivers rate riders too, which is exactly why punctuality stays high.",
  },
  {
    icon: "sos",
    tint: "var(--c-pink)",
    title: "SOS and trip sharing",
    copy: "One tap shares your live location with a contact. A 24×7 helpline stays open.",
  },
];

export const STEPS = [
  {
    icon: "pin",
    tint: "var(--c-cyan)",
    title: "Drop your two pins",
    copy: "Type an address or tap a saved place. We price the whole route instantly.",
  },
  {
    icon: "sedan",
    tint: "var(--c-violet)",
    title: "Pick a car and driver",
    copy: "Compare tiers, live ETAs and driver ratings side by side before committing.",
  },
  {
    icon: "nav",
    tint: "var(--c-lime)",
    title: "Track, ride, done",
    copy: "Follow the car in real time, pay digitally and rate the trip in one tap.",
  },
];

export const GUARANTEES = [
  { label: "On-time arrival", desc: "Free cancellation within 3 minutes" },
  { label: "No surge surprises", desc: "The quote you see is the quote you pay" },
  { label: "Verified drivers", desc: "Police-checked, ID-masked, trained" },
  { label: "24×7 support", desc: "Trip helpline plus in-app SOS" },
];

export const QUOTES = [
  {
    text: "The fare never changed once I was in. I ran three apps side by side for a month and this was the only one that did what it said.",
    name: "Devika Rao",
    role: "Product designer, Bengaluru",
    tint: "var(--c-cyan)",
  },
  {
    text: "Landed at 2am with a dead battery. The driver had a portable charger and never once mentioned it. That is the whole product.",
    name: "Kunal Batra",
    role: "Frequent flyer",
    tint: "var(--c-fuchsia)",
  },
  {
    text: "I split rides with my flatmates into a single fare. Small thing, but it removed every argument about who paid what.",
    name: "Aisha Menon",
    role: "Postgrad student, Kochi",
    tint: "var(--c-lime)",
  },
];
/* ==========================================================
   accounts
   ========================================================== */
/** email -> role lookup, so the login form knows what to expect */
export const ACCOUNTS = {
  "ops@rido.app": { name: "Priya Nair", role: "admin", password: "admin123" },
  "admin@rido.app": { name: "Karan Sethi", role: "admin", password: "admin123" },
};

export const DEMO = {
  user: { email: "aarav@rido.app", password: "rido1234" },
  admin: { email: "ops@rido.app", password: "admin123" },
};

/* ==========================================================
   admin dashboard data
   ========================================================== */
export const ADMIN_STATS = [
  { icon: "route", label: "Trips today", value: 1284, delta: 12.4, tint: "var(--c-cyan)" },
  { icon: "wallet", label: "Gross revenue", value: 984300, money: true, delta: 8.1, tint: "var(--c-lime)" },
  { icon: "suv", label: "Drivers online", value: 642, delta: -2.3, tint: "var(--c-violet)" },
  { icon: "star", label: "Avg rating", value: 4.7, oneDp: true, delta: 0.2, tint: "var(--c-amber)" },
];

/** trips completed per hour, 06:00 through 23:00 */
export const ADMIN_HOURLY = [
  { h: "06", v: 18 }, { h: "07", v: 34 }, { h: "08", v: 71 }, { h: "09", v: 88 },
  { h: "10", v: 62 }, { h: "11", v: 54 }, { h: "12", v: 79 }, { h: "13", v: 66 },
  { h: "14", v: 51 }, { h: "15", v: 58 }, { h: "16", v: 74 }, { h: "17", v: 96 },
  { h: "18", v: 88 }, { h: "19", v: 70 }, { h: "20", v: 59 }, { h: "21", v: 46 },
  { h: "22", v: 33 }, { h: "23", v: 22 },
];

export const ADMIN_TRIPS = [
  { id: "RD-48213", rider: "Aarav Mehta", from: "Koramangala", to: "Indiranagar", car: "Rido Prime", fare: 268, status: "Completed", when: "2 min ago" },
  { id: "RD-48212", rider: "Fatima Sheikh", from: "Bandra West", to: "Powai", car: "Rido X", fare: 412, status: "On trip", when: "4 min ago" },
  { id: "RD-48211", rider: "Vikram Iyer", from: "MG Road", to: "Whitefield", car: "Rido Lite", fare: 196, status: "Completed", when: "6 min ago" },
  { id: "RD-48210", rider: "Sneha Pillai", from: "Kochi Marine Dr", to: "Edappally", car: "Rido Bike", fare: 84, status: "Cancelled", when: "9 min ago" },
  { id: "RD-48209", rider: "Rohan Gupta", from: "Gurugram Cyber City", to: "Sector 29", car: "Rido Prime", fare: 233, status: "On trip", when: "12 min ago" },
];

export const ADMIN_FLEET = [
  { name: "Imran Qureshi", car: "Rido Prime", plate: "KA 05 MQ 4471", trips: 18, rating: 4.9, status: "On trip" },
  { name: "Lakshmi R", car: "Rido Bike", plate: "KA 03 LR 9028", trips: 24, rating: 4.8, status: "Available" },
  { name: "Dev Sharma", car: "Rido X", plate: "DL 08 DS 1156", trips: 11, rating: 4.6, status: "On trip" },
  { name: "Nikhil Thomas", car: "Rido Lite", plate: "MH 12 NT 7734", trips: 15, rating: 4.7, status: "Break" },
  { name: "Sameer Khan", car: "Rido Prime", plate: "TS 09 SK 2280", trips: 20, rating: 4.9, status: "Available" },
];
