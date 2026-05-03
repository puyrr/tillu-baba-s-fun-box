import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { markDone } from "@/lib/progress";

export const Route = createFileRoute("/match")({
  head: () => ({
    meta: [
      { title: "memory match 🐱 — tillu baba" },
      { name: "description", content: "flip the cute cards and find pairs" },
    ],
  }),
  component: Match,
});

const SYMBOLS = ["🐻", "🐼", "🐱", "🌸", "🍓", "🌈"];

type Card = { id: number; sym: string; flipped: boolean; matched: boolean };

function shuffle(): Card[] {
  const deck = [...SYMBOLS, ...SYMBOLS]
    .map((s, i) => ({ id: i, sym: s, flipped: false, matched: false }))
    .sort(() => Math.random() - 0.5)
    .map((c, i) => ({ ...c, id: i }));
  return deck;
}

function Match() {
  const [cards, setCards] = useState<Card[]>(() => shuffle());
  const [pick, setPick] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const won = useMemo(() => cards.every((c) => c.matched), [cards]);

  useEffect(() => {
    if (won) {
      markDone("match");
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
    }
  }, [won]);

  function flip(idx: number) {
    if (pick.length === 2) return;
    setCards((cs) => cs.map((c, i) => (i === idx && !c.matched && !c.flipped ? { ...c, flipped: true } : c)));
    const next = [...pick, idx];
    setPick(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      setTimeout(() => {
        setCards((cs) => {
          const [a, b] = next;
          if (cs[a].sym === cs[b].sym) {
            return cs.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c));
          }
          return cs.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c));
        });
        setPick([]);
      }, 700);
    }
  }

  function reset() {
    setCards(shuffle());
    setPick([]);
    setMoves(0);
  }

  return (
    <main className="min-h-screen px-4 py-12 flex flex-col items-center">
      <h1 className="font-script text-5xl text-[var(--burgundy)] text-center">match the cuties 🐱</h1>
      <p className="font-serif italic text-foreground/70 mt-2">behna, jodi milao — moves: {moves}</p>

      <div className="grid grid-cols-4 gap-3 md:gap-4 mt-8 max-w-md w-full">
        {cards.map((c, i) => {
          const shown = c.flipped || c.matched;
          return (
            <button
              key={c.id}
              onClick={() => flip(i)}
              disabled={shown || pick.length === 2}
              className="aspect-square paper-card text-4xl md:text-5xl flex items-center justify-center transition-all"
              style={{
                background: shown ? "#fff8f4" : "#f4a7c0",
                opacity: c.matched ? 0.6 : 1,
              }}
            >
              {shown ? c.sym : "🎀"}
            </button>
          );
        })}
      </div>

      {won && (
        <div className="paper-card mt-8 px-8 py-5 text-center" style={{ transform: "rotate(-1.5deg)" }}>
          <p className="font-script text-3xl text-[var(--burgundy)]">tillu behna, dimaag tez hai tera 🧠✨</p>
        </div>
      )}

      <div className="mt-8 flex gap-4">
        <button className="btn-cute" onClick={reset}>shuffle 🔀</button>
        <Link to="/hub" className="btn-cute">back</Link>
      </div>
    </main>
  );
}
