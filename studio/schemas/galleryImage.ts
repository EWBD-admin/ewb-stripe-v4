import { defineType, defineField } from "sanity";

export default defineType({
  name: "galleryImage",
  title: "Gallery Image",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: r => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "image", type: "image", options: { hotspot: true }, validation: r => r.required() }),
    defineField({ name: "credit", type: "string" })
  ],
});
