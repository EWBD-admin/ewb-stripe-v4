// src/app/(site)/page.tsx
export const dynamic = "force-dynamic";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen grid place-items-center p-8">
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          Everything Will Be Destroyed
        </h1>
        <p className="text-lg opacity-80">
          The site is alive — and this is just the beginning.
        </p>
        <Link href="/gallery/watch" className="underline">
          Enter the Found Footage
        </Link>
      </div>
    </main>
  );
}
