import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { markDone } from "@/lib/progress";
import usImg from "@/assets/us.png";

export const Route = createFileRoute("/scratch")({
  head: () => ({
    meta: [
      { title: "scratch the surprise 🪙 — tillu baba" },
      { name: "description", content: "scratch to reveal a memory" },
    ],
  }),
  component: Scratch,
});

function Scratch() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#f8c4d4");
    grad.addColorStop(1, "#e8a0bc");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#7a1a35";
    ctx.font = "italic 38px 'Caveat', cursive";
    ctx.textAlign = "center";
    ctx.fillText("scratch me, tillu baba 💅", w / 2, h / 2 - 10);
    ctx.font = "26px 'Caveat', cursive";
    ctx.fillText("(use your finger / mouse)", w / 2, h / 2 + 30);

    ctx.globalCompositeOperation = "destination-out";
  }, []);

  function pos(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  }

  function scratch(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    const { x, y } = pos(e);
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();
    checkReveal();
  }

  function checkReveal() {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 40) if (data[i] === 0) cleared++;
    if (cleared / (data.length / 40) > 0.35 && !revealed) {
      setRevealed(true);
      markDone("scratch");
    }
  }

  return (
    <main className="min-h-screen px-4 py-12 flex flex-col items-center">
      <h1 className="font-script text-5xl text-[var(--burgundy)] text-center">scratch & reveal 🪙</h1>
      <p className="font-serif italic text-foreground/70 mt-2 text-center">behna, ek yaad chhupi hai yahan 👇</p>

      <div className="paper-card mt-8 p-4 max-w-md w-full" style={{ transform: "rotate(-1.5deg)" }}>
        <div className="relative w-full overflow-hidden rounded" style={{ aspectRatio: "1 / 1" }}>
          <img src={usImg} alt="shanya & me being silly" className="absolute inset-0 w-full h-full object-cover" />
          <canvas
            ref={canvasRef}
            width={500}
            height={500}
            className="absolute inset-0 w-full h-full touch-none cursor-grab"
            onPointerDown={(e) => { drawing.current = true; (e.target as Element).setPointerCapture(e.pointerId); scratch(e); }}
            onPointerUp={() => { drawing.current = false; }}
            onPointerCancel={() => { drawing.current = false; }}
            onPointerMove={scratch}
            style={{ display: revealed ? "none" : "block", zIndex: 2 }}
          />
        </div>
        <p className="font-script text-2xl text-[var(--burgundy)] text-center mt-4">
          {revealed ? "aww my favourite behen 💖" : "rgad rgad ke scratch kar tillu 💅"}
        </p>
      </div>

      <div className="mt-8 flex gap-4">
        <Link to="/hub" className="btn-cute">{revealed ? "done ✨" : "back"}</Link>
      </div>
    </main>
  );
}
