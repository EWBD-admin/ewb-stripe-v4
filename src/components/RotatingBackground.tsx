// src/components/RotatingBackground.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  images: string[];           // absolute or site-root URLs
  intervalMs?: number;        // default 6000
  overlayClassName?: string;  // extra classes for the dark overlay if you want
};

export default function RotatingBackground({
  images,
  intervalMs = 6000,
  overlayClassName = "bg-black/50",
}: Props) {
  // sanitize list
  const safeImages = useMemo(
    () => (Array.isArray(images) ? images.filter(Boolean) : []),
    [images]
  );

  // If no images, render nothing
  if (safeImages.length === 0) return null;

  // Track current/previous index for crossfade
  const [idx, setIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  // Reduced motion (live) via matchMedia
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduceMotion(mq.matches);
    set();
    mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, []);

  // Preload current + next
  useEffect(() => {
    const preload = (url: string) => {
      const img = new Image();
      img.src = url;
    };
    preload(safeImages[idx]);
    preload(safeImages[(idx + 1) % safeImages.length]);
  }, [idx, safeImages]);

  // Advance interval (disabled if reduced motion)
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

  const current = safeImages[idx];
  const previous = prevIdx != null ? safeImages[prevIdx] : null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Previous image fades OUT */}
      {previous && (
        <div
          key={`prev-${prevIdx}`}
          className="absolute inset-0 bg-center bg-cover bg-fade-out"
          style={{ backgroundImage: `url(${previous})` }}
          aria-hidden
        />
      )}

      {/* Current image fades IN */}
      <div
        key={`cur-${idx}`}
        className="absolute inset-0 bg-center bg-cover bg-fade-in"
        style={{ backgroundImage: `url(${current})` }}
        aria-hidden
      />

      {/* Dark overlay so text remains readable */}
      <div className={`absolute inset-0 pointer-events-none ${overlayClassName}`} />
    </div>
  );
}
