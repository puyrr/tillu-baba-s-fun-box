export type GameKey = "scratch" | "match" | "spin";

const KEY = "tillu-progress-v1";

function read(): Record<GameKey, boolean> {
  if (typeof window === "undefined") return { scratch: false, match: false, spin: false };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { scratch: false, match: false, spin: false };
    return { scratch: false, match: false, spin: false, ...JSON.parse(raw) };
  } catch {
    return { scratch: false, match: false, spin: false };
  }
}

export function getProgress() {
  return read();
}

export function markDone(key: GameKey) {
  if (typeof window === "undefined") return;
  const p = read();
  p[key] = true;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}

export function allDone() {
  const p = read();
  return p.scratch && p.match && p.spin;
}
