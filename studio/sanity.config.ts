import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { visionTool } from "@sanity/vision";
import galleryImage from "./schemas/galleryImage";
import galleryVideo from "./schemas/galleryVideo";

export default defineConfig({
  name: "default",
  title: "Everything Will Be Destroyed",
  projectId: import.meta.env.SANITY_STUDIO_PROJECT_ID,
  dataset: import.meta.env.SANITY_STUDIO_DATASET,
  schema: { types: [galleryImage, galleryVideo] },
  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem().title("Gallery Images").schemaType("galleryImage").child(S.documentTypeList("galleryImage")),
            S.listItem().title("Gallery Videos").schemaType("galleryVideo").child(S.documentTypeList("galleryVideo")),
          ]),
    }),
    visionTool(),
  ],
});
