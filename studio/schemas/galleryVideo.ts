import { defineType, defineField } from "sanity";

export default defineType({
  name: "galleryVideo",
  title: "Gallery Video",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: r => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "file", type: "file", options: { accept: "video/*" }, validation: r => r.required() }),
    defineField({ name: "poster", type: "image" }),
    defineField({ name: "credit", type: "string" })
  ],
});
