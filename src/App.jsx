import Navbar from "./components/Navbar.jsx";
import Toasts from "./components/Toasts.jsx";
import Home from "./views/Home.jsx";
import Book from "./views/Book.jsx";
import Login from "./views/Login.jsx";
import Register from "./views/Register.jsx";
import Admin from "./views/Admin.jsx";
import { AppProvider } from "./lib/store.jsx";
import { useApp } from "./lib/app-context.js";

const YEAR = new Date().getFullYear();

function Shell() {
  const { stage } = useApp();
  if (stage === "book") return <Book />;
  if (stage === "login") return <Login />;
  if (stage === "register") return <Register />;
  if (stage === "admin") return <Admin />;
  return <Home />;
}

function Footer() {
  const { go } = useApp();

  return (
    <footer className="footer">
      <div className="shell footer-in">
        <span>© {YEAR} Rido · Front-end concept build</span>
        <nav className="footer-links">
          <a href="#how">How it works</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <button type="button" onClick={() => go("login")}>
            Admin sign in
          </button>
        </nav>
      </div>
    </footer>
  );
}

export default function App({ initialStage = "home" }) {
  return (
    <AppProvider initialStage={initialStage}>
      <div className="bg" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Shell />
      </main>
      <Footer />
      <Toasts />
    </AppProvider>
  );
}