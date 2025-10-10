// src/app/(site)/page.tsx
export const dynamic = "force-dynamic";

import Link from "next/link";
import RotatingBackground from "@/components/RotatingBackground";
import { groq } from "next-sanity";
import { client } from "@/lib/sanity.client";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);
import type { SanityImageSource } from "@sanity/image-url";

const urlFor = (src: SanityImageSource) =>
  builder.image(src).width(2200).quality(75).auto("format").url();
const data = await client.fetch<{ image: SanityImageSource }[]>(bgQuery);


const bgQuery = groq`*[
  _type == "galleryImage" &&
  defined(image.asset) &&
  useAsBackground == true
]|order(_updatedAt desc)[0...12]{
  image
}`;

export default async function HomePage() {
  // Fetch up to 12 images tagged as backgrounds
  const data = await client
    .fetch<{ image: any }[]>(bgQuery)
    .catch(() => [] as { image: any }[]);

  // Turn Sanity image refs into absolute URLs
  const bgUrls = data?.map((d) => urlFor(d.image)).filter(Boolean) ?? [];

  // Fallback if none are tagged yet
  const fallback = ["/vercel.svg"];
  const images = bgUrls.length ? bgUrls : fallback;

  return (
    <main className="relative min-h-screen grid place-items-center p-8 text-white">
      {/* Rotating, full-bleed background */}
      <RotatingBackground images={images} />

      {/* Foreground content */}
      <div className="relative z-10 text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          Everything Will Be Destroyed
        </h1>
        <p className="text-lg opacity-90">
          The site is alive — and this is just the beginning.
        </p>
        <Link href="/gallery/watch" className="underline">
          Enter the Found Footage
        </Link>
      </div>
    </main>
  );
}
