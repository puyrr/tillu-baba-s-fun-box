import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getProgress, allDone } from "@/lib/progress";

export const Route = createFileRoute("/hub")({
  head: () => ({
    meta: [
      { title: "surprise hub 💌 — tillu baba" },
      { name: "description", content: "pick a tiny game to play, tillu baba" },
    ],
  }),
  component: Hub,
});

const games = [
  { to: "/scratch" as const, title: "scratch me", emoji: "🪙", note: "a hidden pic" },
  { to: "/match" as const, title: "match me", emoji: "🐱", note: "memory time" },
  { to: "/spin" as const, title: "spin me", emoji: "🎡", note: "wheel of masti" },
];

function Hub() {
  const [progress, setProgress] = useState({ scratch: false, match: false, spin: false });
  useEffect(() => { setProgress(getProgress()); }, []);
  const unlocked = allDone() || (progress.scratch && progress.match && progress.spin);

  return (
    <main className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-script text-5xl md:text-6xl text-[var(--burgundy)]">your masti menu 🍓</h1>
        <p className="font-serif italic text-foreground/70 mt-2">
          play all three to unlock the final surprise, tillu baba
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-12 grid gap-8 md:grid-cols-3">
        {games.map((g, i) => {
          const done = progress[g.to.slice(1) as "scratch" | "match" | "spin"];
          return (
            <Link
              key={g.to}
              to={g.to}
              className="paper-card p-8 text-center block hover:-translate-y-1 transition-transform relative"
              style={{ transform: `rotate(${[-2, 1, -1][i]}deg)` }}
            >
              {done && (
                <div className="absolute -top-3 -right-3 bg-[var(--burgundy)] text-white font-script text-xl rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                  ✓
                </div>
              )}
              <div className="text-6xl floaty sticker">{g.emoji}</div>
              <h2 className="font-script text-4xl text-[var(--burgundy)] mt-4">{g.title}</h2>
              <p className="font-serif italic text-foreground/70 mt-1">{g.note}</p>
              <div className="mt-5">
                <span className="btn-cute pointer-events-none">open 💌</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="max-w-3xl mx-auto mt-14 text-center">
        {unlocked ? (
          <Link to="/surprise" className="btn-cute text-2xl">
            open final surprise 💌✨
          </Link>
        ) : (
          <div className="paper-card inline-block px-8 py-4">
            <p className="font-script text-2xl text-[var(--burgundy)]/70">
              finish all 3 games first, baba 🙈
            </p>
          </div>
        )}
      </div>

      <div className="text-center mt-10">
        <Link to="/" className="font-script text-[var(--burgundy)]/60 underline">← back</Link>
      </div>
    </main>
  );
}
