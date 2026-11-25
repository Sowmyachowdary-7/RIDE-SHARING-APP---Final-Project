import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icon.jsx";

/**
 * Text field with a filtered suggestion dropdown.
 * `options` is an array of { text, tag, icon }.
 */
export default function SuggestInput({
  id,
  icon,
  label,
  value,
  onChange,
  tag = "",
  onTagChange,
  placeholder = "Search…",
  options,
  accent = "var(--c-cyan)",
}) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    const onDown = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const list = useMemo(() => {
    const q = value.trim().toLowerCase();
    const pool = q ? options.filter((o) => o.text.toLowerCase().includes(q)) : options;
    return pool.slice(0, 6);
  }, [options, value]);

  const pick = (item) => {
    onChange(item.text);
    onTagChange(item.tag);
    setOpen(false);
  };

  return (
    <div className="sug" ref={box}>
      <span className="sug-pin" style={{ color: accent }}>
        <Icon name={icon} size={18} />
      </span>

      <div className="sug-field">
        <label className="sug-label" htmlFor={id}>
          {label}
          {tag && <b style={{ color: accent }}>{tag}</b>}
        </label>
        <input
          id={id}
          className="sug-input"
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck="false"
          onChange={(e) => {
            onChange(e.target.value);
            onTagChange("");
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && list[0]) {
              e.preventDefault();
              pick(list[0]);
            }
            if (e.key === "Escape") setOpen(false);
          }}
        />
      </div>

      {open && list.length > 0 && (
        <ul className="sug-list">
          {list.map((o) => (
            <li key={o.text}>
              <button
                type="button"
                className="sug-item"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(o)}
              >
                <Icon name={o.icon ?? "pin"} size={15} className="sug-item-ic" />
                <span>{o.text}</span>
                <b>{o.tag}</b>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}