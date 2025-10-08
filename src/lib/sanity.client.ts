import { createClient } from "next-sanity";

export const sanity = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!, // zr03einv
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,      // production
  apiVersion: process.env.SANITY_API_VERSION || "2025-01-01",
  useCdn: true, // public read-only
});
