import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "hi tillu baba 🎀" },
      { name: "description", content: "a silly little surprise made just for shanya" },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  const navigate = useNavigate();
  const [noStyle, setNoStyle] = useState({ x: 0, y: 0, scale: 1 });

  function dodge() {
    const x = (Math.random() - 0.5) * 320;
    const y = (Math.random() - 0.5) * 220;
    setNoStyle({ x, y, scale: Math.max(0.5, noStyle.scale - 0.08) });
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="paper-card max-w-2xl w-full p-10 md:p-14 text-center relative">
        <div className="absolute -top-6 -left-6 text-5xl floaty sticker pointer-events-none">🌸</div>
        <div className="absolute -top-4 -right-8 text-5xl sticker pointer-events-none" style={{ transform: "rotate(15deg)" }}>🎀</div>
        <div className="absolute -bottom-6 -left-4 text-4xl floaty sticker pointer-events-none">🍓</div>

        <p className="font-script text-3xl text-[var(--burgundy)]/70">psst… meri behna</p>
        <h1 className="font-script text-6xl md:text-7xl text-[var(--burgundy)] mt-2 leading-none">
          hi tillu baba 🎀
        </h1>
        <p className="font-serif italic mt-6 text-lg md:text-xl text-foreground/80">
          oye behen, tere liye ek pura silly website bana diya 🤭<br />
          ready for your masti hour, shanya?
        </p>

        <div className="mt-10 flex items-center justify-center gap-6 relative h-20">
          <button className="btn-cute" onClick={() => navigate({ to: "/hub" })}>
            yes!! 💖
          </button>
          <button
            className="btn-cute"
            style={{
              transform: `translate(${noStyle.x}px, ${noStyle.y}px) scale(${noStyle.scale})`,
              transition: "transform 0.25s ease",
            }}
            onMouseEnter={dodge}
            onClick={dodge}
          >
            nope 🙄
          </button>
        </div>

        <p className="mt-8 font-script text-xl text-[var(--burgundy)]/60">
          (no button bhag raha hai, yes daba behna 😌)
        </p>
      </div>
    </main>
  );
}
