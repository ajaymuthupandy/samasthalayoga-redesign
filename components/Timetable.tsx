"use client";

import { useEffect, useState } from "react";
import { schedule } from "@/lib/site";

function baliNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return { minutes: (h % 24) * 60 + m, label: `${String(h % 24).padStart(2, "0")}:${String(m).padStart(2, "0")}` };
}

/**
 * The shala's day as a timetable, live: the current Bali time and the session happening now are
 * marked. Server-rendered without the live line, so it reads the same without script.
 */
/** `row` is the fill for each line: white on tinted sections, mist on white ones, so rows always read. */
export default function Timetable({ tone = "light", row = "bg-white" }: { tone?: "light" | "dark"; row?: string }) {
  const [now, setNow] = useState<{ minutes: number; label: string } | null>(null);

  useEffect(() => {
    const tick = () => setNow(baliNow());
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);

  const current = now ? schedule.find((s) => now.minutes >= s.start && now.minutes < s.end) : undefined;
  const next = now ? schedule.find((s) => s.start > now.minutes) ?? schedule[0] : undefined;
  const dark = tone === "dark";

  return (
    <div>
      <p className={`t-h3 min-h-[2.5em] font-normal ${dark ? "text-white" : "text-brand"}`} aria-live="polite">
        {now ? (
          <>
            It is {now.label} in Selemadeg.{" "}
            {current ? <>The group is at {current.what.toLowerCase()}.</> : <>Next: {next!.what.toLowerCase()} at {next!.time}.</>}
          </>
        ) : (
          <>All times are Bali time.</>
        )}
      </p>
      <ol className="mt-4 grid gap-1">
        {schedule.map((s) => {
          const isNow = current === s;
          return (
            <li
              key={s.time}
              className={`grid grid-cols-[4rem_1fr] gap-3 px-4 py-2.5 transition-colors duration-500 ${
                isNow ? (dark ? "bg-white text-brand" : "bg-brand text-white") : dark ? "bg-white/10 text-white" : row
              }`}
            >
              <span className={`tabular-nums ${isNow ? "" : dark ? "text-azure" : "text-brand"}`}>{s.time}</span>
              <span>{s.what}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
