import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { allDone, resetProgress } from "@/lib/progress";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [
      { title: "the final surprise 💌 — tillu baba" },
      { name: "description", content: "a tiny letter for shanya" },
    ],
  }),
  component: Surprise,
});

function Surprise() {
  const navigate = useNavigate();
  const [opened, setOpened] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!allDone()) {
      navigate({ to: "/hub" });
    } else {
      setReady(true);
    }
  }, [navigate]);

  function open() {
    setOpened(true);
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
    setTimeout(() => confetti({ particleCount: 120, angle: 60, spread: 70, origin: { x: 0 } }), 400);
    setTimeout(() => confetti({ particleCount: 120, angle: 120, spread: 70, origin: { x: 1 } }), 600);
  }

  if (!ready) return null;

  return (
    <main className="min-h-screen px-4 py-12 flex flex-col items-center">
      {!opened ? (
        <>
          <h1 className="font-script text-5xl text-[var(--burgundy)] text-center">your final surprise 💌</h1>
          <p className="font-serif italic text-foreground/70 mt-2">tap the envelope, tillu baba</p>
          <button onClick={open} className="mt-12 text-[10rem] sticker hover:scale-110 transition-transform">
            💌
          </button>
        </>
      ) : (
        <div className="paper-card mt-6 max-w-xl w-full p-10 relative" style={{ transform: "rotate(-1deg)" }}>
          <div className="absolute -top-6 -right-6 text-5xl floaty sticker">🌷</div>
          <div className="absolute -bottom-4 -left-4 text-4xl floaty sticker">🐻</div>

          <p className="font-script text-3xl text-[var(--burgundy)]">dear tillu baba,</p>
          <div className="font-serif text-foreground/85 text-lg leading-relaxed mt-5 space-y-4">
            <p>
              haan haan i know — a whole website? for you? main itni free hoon? 😤
              but yes. because you deserve more than a boring text.
            </p>
            <p>
              you're loud, drama-filled, smart, slightly mental, and 100% my favourite human on this planet.
              also annoying. let's not forget annoying. 🙄✨
            </p>
            <p>
              thanks for laughing at my dumb jokes, fighting with me over the last bite,
              and being the one person i can act fully pagal with. life would be way too quiet without you.
            </p>
            <p className="font-script text-2xl text-[var(--burgundy)]">
              love you forever, shanya 💖<br />
              — your favourite sibling 😎
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => { resetProgress(); navigate({ to: "/" }); }}
              className="btn-cute"
            >
              replay everything 🔁
            </button>
            <Link to="/hub" className="btn-cute">back to hub</Link>
          </div>
        </div>
      )}
    </main>
  );
}
