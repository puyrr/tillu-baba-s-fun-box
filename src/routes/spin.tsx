import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { markDone } from "@/lib/progress";

export const Route = createFileRoute("/spin")({
  head: () => ({
    meta: [
      { title: "spin the wheel 🎡 — tillu baba" },
      { name: "description", content: "spin to get a tillu baba certified message" },
    ],
  }),
  component: Spin,
});

const MSGS = [
  "you're my favourite drama queen 👑",
  "tillu baba = certified pagal 🤪",
  "best sister in the multiverse 🌌",
  "okay fine, you're slightly cool 😤",
  "10/10 would annoy again 🫶",
  "your hair > my hair 😩",
  "smartest tillu i know 🧠",
  "main character energy 🌟",
  "bestest masti partner 🍿",
  "tu meri jaan hai (haan haan) 💖",
];

const COLORS = ["#f8c4d4", "#fde2b3", "#fcd5ce", "#f4a7c0", "#fff0d6", "#f9b7d0", "#f7cad0", "#fce1e4", "#f4a7c0", "#fde2b3"];

function Spin() {
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const slice = 360 / MSGS.length;

  function spin() {
    if (spinning) return;
    setResult(null);
    setSpinning(true);
    const idx = Math.floor(Math.random() * MSGS.length);
    const target = 360 * 6 + (360 - idx * slice - slice / 2);
    const next = angle + target;
    setAngle(next);
    setTimeout(() => {
      setResult(MSGS[idx]);
      setSpinning(false);
      markDone("spin");
    }, 4200);
  }

  // Build conic gradient
  const gradient = `conic-gradient(${MSGS.map((_, i) => `${COLORS[i]} ${i * slice}deg ${(i + 1) * slice}deg`).join(", ")})`;

  return (
    <main className="min-h-screen px-4 py-12 flex flex-col items-center">
      <h1 className="font-script text-5xl text-[var(--burgundy)]">wheel of masti 🎡</h1>
      <p className="font-serif italic text-foreground/70 mt-2">spin for a tillu baba certified verdict</p>

      <div className="relative mt-10" style={{ width: 320, height: 320 }}>
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 text-4xl z-10"
          style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.3))" }}
        >
          🔻
        </div>
        <div
          className="w-full h-full rounded-full border-8 border-[var(--burgundy)] shadow-xl relative overflow-hidden"
          style={{
            background: gradient,
            transform: `rotate(${angle}deg)`,
            transition: "transform 4s cubic-bezier(0.17, 0.67, 0.21, 1)",
          }}
        >
          {MSGS.map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 origin-left text-[var(--burgundy)] font-script text-xl"
              style={{ transform: `rotate(${i * slice + slice / 2}deg) translateX(40px)` }}
            >
              ✨
            </div>
          ))}
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[var(--burgundy)] text-white font-script text-xl flex items-center justify-center shadow-lg">
          tillu
        </div>
      </div>

      <button onClick={spin} className="btn-cute mt-10 text-2xl" disabled={spinning}>
        {spinning ? "spinning..." : "spin 🎯"}
      </button>

      {result && (
        <div className="paper-card mt-8 px-8 py-5 text-center max-w-md" style={{ transform: "rotate(-1.5deg)" }}>
          <p className="font-script text-3xl text-[var(--burgundy)]">{result}</p>
        </div>
      )}

      <div className="mt-8">
        <Link to="/hub" className="btn-cute">back</Link>
      </div>
    </main>
  );
}
