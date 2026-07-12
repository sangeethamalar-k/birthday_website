import { useMemo } from "react";

export function FloatingHearts({ count = 20, color }: { count?: number; color?: string }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 24,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 10,
        drift: (Math.random() - 0.5) * 200,
        opacity: 0.4 + Math.random() * 0.5,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="animate-float-up absolute bottom-0"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            color: color ?? "oklch(0.65 0.22 15)",
            opacity: h.opacity,
            ["--drift" as never]: `${h.drift}px`,
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}

export function FallingPetals({ count = 18 }: { count?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 16,
        duration: 10 + Math.random() * 12,
        delay: Math.random() * 12,
        drift: (Math.random() - 0.5) * 300,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="animate-petal-fall absolute"
          style={{
            left: `${p.left}%`,
            top: 0,
            fontSize: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ["--drift" as never]: `${p.drift}px`,
          }}
        >
          🌸
        </span>
      ))}
    </div>
  );
}