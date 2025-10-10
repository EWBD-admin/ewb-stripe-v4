// src/app/(site)/page.tsx
export const dynamic = "force-dynamic";

import Link from "next/link";
import RotatingBackground from "@/components/RotatingBackground";
import {groq} from "next-sanity";
import {client} from "@/lib/sanity.client";
import imageUrlBuilder from "@sanity/image-url";

// Build Sanity image URLs (infer param type from builder, no external types needed)
const builder = imageUrlBuilder(client);
type BuilderImageParam = Parameters<(typeof builder)["image"]>[0];
const urlFor = (src: BuilderImageParam) =>
  builder.image(src).width(2200).quality(75).auto("format").url();

// Up to 12 images tagged for backgrounds (newest first)
const bgQuery = groq`*[
  _type == "galleryImage" &&
  defined(image.asset) &&
  useAsBackground == true
]|order(_updatedAt desc)[0...12]{ image }`;

type BgDoc = {image: BuilderImageParam};

// tiny utility
const shuffle = <T,>(arr: T[]) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export default async function HomePage() {
  const data = await client.fetch<BgDoc[]>(bgQuery).catch(() => []);
  const urls = (data ?? [])
    .map((d) => urlFor(d.image))
    .filter(Boolean);

  // Deduplicate, shuffle, and keep a sane cap
  const images = shuffle(Array.from(new Set(urls))).slice(0, 12);

  // Fallback if none yet tagged in Studio
  const safeImages = images.length ? images : ["/vercel.svg"];

  return (
    <main className="relative min-h-screen grid place-items-center p-8 text-white">
      <RotatingBackground images={safeImages} intervalMs={7000} />

      <div className="relative z-10 text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          Everything Will Be Destroyed
        </h1>
        <p className="text-lg opacity-90">
          The site is alive — and this is just the beginning.
        </p>
        <Link href="/gallery/watch" className="underline">
          Enter the Destruction
        </Link>
      </div>
    </main>
  );
}
