// LangToggle.jsx
import React from "react";
import { Button } from "@mui/material";

const FlagEN = () => (
  <svg viewBox="0 0 24 16" width="20" height="14" aria-hidden>
    <rect width="24" height="16" fill="#012169" />
    <path d="M0,0 24,16 M24,0 0,16" stroke="#fff" strokeWidth="4" />
    <path d="M0,0 24,16 M24,0 0,16" stroke="#C8102E" strokeWidth="2" />
    <path d="M12,0 v16 M0,8 h24" stroke="#fff" strokeWidth="6" />
    <path d="M12,0 v16 M0,8 h24" stroke="#C8102E" strokeWidth="4" />
  </svg>
);
const FlagDE = () => (
  <svg viewBox="0 0 24 16" width="20" height="14" aria-hidden>
    <rect width="24" height="16" fill="#000" />
    <rect y="5.333" width="24" height="5.333" fill="#DD0000" />
    <rect y="10.666" width="24" height="5.334" fill="#FFCE00" />
  </svg>
);

// wait until .goog-te-combo exists (poll up to ~5s)
function waitForCombo(maxMs = 5000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      const el = document.querySelector("select.goog-te-combo");
      if (el) return resolve(el);
      if (Date.now() - start >= maxMs) return reject(new Error("translate combo not ready"));
      requestAnimationFrame(tick);
    };
    tick();
  });
}

function fireChange(el) {
  try {
    el.dispatchEvent(new Event("change", { bubbles: true }));
  } catch {
    const ev = document.createEvent("HTMLEvents");
    ev.initEvent("change", true, false);
    el.dispatchEvent(ev);
  }
}

export default function LangToggle({ className = "" }) {
  const [lang, setLang] = React.useState(
    typeof window !== "undefined" ? localStorage.getItem("gt_lang") || "en" : "en"
  );
  const [busy, setBusy] = React.useState(false);

  const toggle = async () => {
    if (busy) return;
    setBusy(true);
    const next = lang === "en" ? "de" : "en";
    try {
      const combo = await waitForCombo();
      combo.value = next;
      fireChange(combo);
      setLang(next);
      document.documentElement.setAttribute("lang", next);
      localStorage.setItem("gt_lang", next);
    } catch {
      // no-op: widget not ready; try again on next click
    } finally {
      setBusy(false);
    }
  };

  const isEN = lang === "en";
  const Label = isEN ? "English" : "Deutsch";
  const Flag = isEN ? FlagEN : FlagDE;

  return (
    <Button
      
      onClick={toggle}
      disabled={busy}
      className={`inline-flex items-center gap-2 px-2 py-1 text-sm font-medium text-white
                  bg-transparent border-none focus:outline-none hover:opacity-80 transition-opacity
                  disabled:opacity-60 ${className}`}
      aria-label={`Switch language (current: ${Label})`}
      title={`Switch language (current: ${Label})`}
    >
      <Flag />
      <span>{Label}</span>
    </Button>
  );
}
