import { useApp } from "../lib/app-context.js";
import Icon from "./Icon.jsx";

export default function Toasts() {
  const { toasts, dismiss } = useApp();

  if (!toasts.length) return null;

  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <button key={t.id} className="toast" onClick={() => dismiss(t.id)}>
          <span className="toast-ic" style={{ color: t.tint }}>
            <Icon name={t.icon} size={15} />
          </span>
          <span>{t.message}</span>
        </button>
      ))}
    </div>
  );
}