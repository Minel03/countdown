"use client";

import { useEffect, useState } from "react";

const units = [
  { label: "Days", milliseconds: 24 * 60 * 60 * 1000 },
  { label: "Hours", milliseconds: 60 * 60 * 1000 },
  { label: "Minutes", milliseconds: 60 * 1000 },
  { label: "Seconds", milliseconds: 1000 },
  { label: "Milliseconds", milliseconds: 1 },
];

function getTargetDate(now: Date) {
  let year = now.getFullYear();
  const target = new Date(year, 10, 30);

  if (now >= target) {
    year += 1;
  }

  return new Date(year, 10, 30);
}

export default function Home() {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const target = getTargetDate(new Date());
    const updateCountdown = () => {
      setRemaining(Math.max(0, target.getTime() - Date.now()));
    };

    updateCountdown();
    const interval = window.setInterval(updateCountdown, 10);

    return () => window.clearInterval(interval);
  }, []);

  let remainder = remaining;
  const values = units.map(({ milliseconds }) => {
    const value = Math.floor(remainder / milliseconds);
    remainder %= milliseconds;
    return value;
  });

  return (
    <main className="countdown-page">
      <section className="countdown" aria-label="Countdown to November 30">
        <p className="eyebrow">Counting down to</p>
        <h1>November 30</h1>
        <div className="countdown-grid" aria-live="off">
          {units.map(({ label }, index) => (
            <div className="time-unit" key={label}>
              <span className="time-value">
                {String(values[index]).padStart(index === 0 ? 1 : 2, "0")}
              </span>
              <span className="time-label">{label}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
