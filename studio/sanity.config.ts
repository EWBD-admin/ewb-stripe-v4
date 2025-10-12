// /studio/sanity.config.ts
import {defineConfig} from "sanity";
import {deskTool} from "sanity/desk";
import {visionTool} from "@sanity/vision"; // optional, handy while building
import {schemaTypes} from "./schemas";     // <- index.ts that re-exports your types

export default defineConfig({
  name: "ewb_studio",
  title: "Everything Will Be Destroyed",

  // Read from env, but keep sane fallbacks so CLI works locally
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "zr03einv",
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET     || "production",

  // No basePath here — this is a standalone Studio (you deploy via `sanity deploy`)
  // If you ever embed the Studio inside Next.js, that’s when you’d use basePath.

  plugins: [
    deskTool(),
    visionTool(), // remove if you don’t want Vision
  ],

  schema: {
    types: schemaTypes,
  },
});
