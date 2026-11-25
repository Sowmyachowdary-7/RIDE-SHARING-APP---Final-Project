import { useEffect, useRef, useState } from "react";

/* count a number up the first time it scrolls into view */
export function useCountUp(target, { decimals = 0, duration = 1500 } = {}) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let done = false;

    const run = () => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Number((target * eased).toFixed(decimals)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done) {
          done = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [decimals, duration, target]);

  return [ref, value];
}

/* cycle through phrases: type → hold → delete */
export function useTypewriter(phrases, { type = 70, del = 32, hold = 1700 } = {}) {
  const [s, setS] = useState({ text: "", i: 0, mode: "type" });

  useEffect(() => {
    const word = phrases[s.i % phrases.length];
    const timer = setTimeout(() => {
      if (s.mode === "hold") return setS((p) => ({ ...p, mode: "delete" }));
      if (s.mode === "delete") {
        if (!s.text) return setS((p) => ({ ...p, i: p.i + 1, mode: "type" }));
        return setS((p) => ({ ...p, text: p.text.slice(0, -1) }));
      }
      const next = word.slice(0, s.text.length + 1);
      if (next === word) return setS((p) => ({ ...p, mode: "hold" }));
      return setS((p) => ({ ...p, text: next }));
    }, s.mode === "hold" ? hold : s.mode === "delete" ? del : type);

    return () => clearTimeout(timer);
  }, [del, hold, phrases, s, type]);

  return s.text;
}

/* freeze page scroll while a modal is open */
export function useLockScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

/* call `onOut` when a click lands outside the returned ref */
export function useOutsideClick(onOut) {
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onOut();
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onOut]);
  return ref;
}

/* persist state to localStorage */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota errors */
    }
  }, [key, value]);

  return [value, setValue];
}