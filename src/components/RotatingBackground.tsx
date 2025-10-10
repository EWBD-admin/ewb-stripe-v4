// src/components/RotatingBackground.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  images: string[];
  intervalMs?: number;
  overlayClassName?: string;
};

export default function RotatingBackground({
  images,
  intervalMs = 6000,
  overlayClassName = "bg-black/50",
}: Props) {
  const safeImages = useMemo(
    () => (Array.isArray(images) ? images.filter(Boolean) : []),
    [images]
  );

  const [idx, setIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduceMotion(mq.matches);
    set();
    mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, []);

  useEffect(() => {
    const preload = (url: string) => {
      const img = new Image();
      img.src = url;
    };
    if (safeImages[idx]) preload(safeImages[idx]);
    if (safeImages[(idx + 1) % safeImages.length]) preload(safeImages[(idx + 1) % safeImages.length]);
  }, [idx, safeImages]);

  useEffect(() => {
    if (reduceMotion || safeImages.length < 2) return;
    timerRef.current = window.setInterval(() => {
      setPrevIdx(idx);
      setIdx((i) => (i + 1) % safeImages.length);
    }, intervalMs);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [idx, intervalMs, reduceMotion, safeImages.length]);

  // ✅ Early return moved *after* hooks
  if (safeImages.length === 0) return null;

  const current = safeImages[idx];
  const previous = prevIdx != null ? safeImages[prevIdx] : null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {previous && (
        <div
          key={`prev-${prevIdx}`}
          className="absolute inset-0 bg-center bg-cover bg-fade-out"
          style={{ backgroundImage: `url(${previous})` }}
          aria-hidden
        />
      )}
      <div
        key={`cur-${idx}`}
        className="absolute inset-0 bg-center bg-cover bg-fade-in"
        style={{ backgroundImage: `url(${current})` }}
        aria-hidden
      />
      <div className={`absolute inset-0 pointer-events-none ${overlayClassName}`} />
    </div>
  );
}
