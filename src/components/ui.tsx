"use client";

import { useEffect, useState, type ReactNode } from "react";
import { hours } from "@/content/site";

const TOTAL = String(hours.length).padStart(2, "0");

/** "03 / 09 · SIGNATURES" on the left, the hour this section stands for on the right. */
export function SectionHead({ n, label, right }: { n: number; label: string; right?: ReactNode }) {
  return (
    <div className="shead mono">
      <span>
        {String(n).padStart(2, "0")} / {TOTAL} · {label}
      </span>
      <span>{right ?? hours[n - 1]}</span>
    </div>
  );
}

/** Live time in Abuja. Renders a placeholder on the server, then ticks on the client. */
export function AbujaClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Lagos",
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{now ?? "--:--"}</span>;
}

export function Pin() {
  return (
    <svg className="pin" width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
      <path d="M7 15s5.5-5 5.5-9a5.5 5.5 0 10-11 0c0 4 5.5 9 5.5 9z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="7" cy="6" r="1.9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
