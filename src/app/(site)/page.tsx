// src/app/(site)/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center bg-black text-white">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Everything Will Be Destroyed</h1>
        <p className="opacity-70">The site is alive — and this is just the beginning.</p>
        <a href="/gallery/watch" className="underline hover:text-red-500">
          Enter the Found Footage
        </a>
      </div>
    </main>
  );
}
