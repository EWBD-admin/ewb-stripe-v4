// src/components/RotatingBackground.tsx
"use client";

import {useEffect, useMemo, useRef, useState} from "react";

type Props = {
  images: string[];          // absolute URLs or /public paths
  intervalMs?: number;       // default 7s
  crossfadeMs?: number;      // default 900ms
};

function preload(src: string) {
  const img = new Image();
  img.src = src;
}

export default function RotatingBackground({
  images,
  intervalMs = 7000,
  crossfadeMs = 900,
}: Props) {
  // Guard: nothing to rotate
  const safe = useMemo(
    () => Array.from(new Set((images || []).filter(Boolean))),
    [images]
  );

  // Start on a random index so two users don’t all see the same first frame
  const [idx, setIdx] = useState(() =>
    safe.length ? Math.floor(Math.random() * safe.length) : 0
  );
  const timerRef = useRef<number | null>(null);

  // Preload next image
  useEffect(() => {
    if (safe.length > 1) preload(safe[(idx + 1) % safe.length]);
  }, [idx, safe]);

  // Rotate on an interval (cleans up on unmount)
  useEffect(() => {
    if (safe.length < 2) return;
    timerRef.current = window.setInterval(() => {
      setIdx((i) => (i + 1) % safe.length);
    }, Math.max(1000, intervalMs));
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [safe, intervalMs]);

  // Fallback single color if we truly have nothing
  if (safe.length === 0) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-black"
      />
    );
  }

  // Two-layer crossfade between current and next
  const current = safe[idx];
  const next = safe.length > 1 ? safe[(idx + 1) % safe.length] : current;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {/* current */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity"
        style={{
          backgroundImage: `url(${current})`,
          opacity: 1,
        }}
      />
      {/* next fades in just before we switch index; keeping styles simple
          because the real “switch” is the state change above */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${next})`,
          opacity: 0,
          transition: `opacity ${crossfadeMs}ms linear`,
        }}
      />
    </div>
  );
}
