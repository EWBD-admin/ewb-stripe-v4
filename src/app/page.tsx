// src/app/page.tsx
// Explicit wrapper so Next registers the root (/) route

import SitePage, { revalidate as siteRevalidate } from "./(site)/page";

// If your (site)/page.tsx doesn't export revalidate, delete this line.
export const revalidate = siteRevalidate;

export default function RootPage() {
  // No props needed; render the (site) page directly
  return <SitePage />;
}
