import {defineType, defineField} from "sanity";

const slugify = (input: string) =>
  (input || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // spaces & punct -> -
    .replace(/(^-|-$)+/g, "")    // trim -
    .slice(0, 96);

export default defineType({
  name: "galleryImage",
  title: "Image",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      validation: (r) => r.required(),
    }),

    defineField({
      name: "image",
      type: "image",
      title: "Image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alt text",
          description: "Describe the image for accessibility/SEO.",
        }),
      ],
      validation: (r) => r.required(),
    }),

    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      description: "Stable identifier for routes/links.",
      options: {
        // Prefer the title, otherwise fall back to the asset filename or id
        source: (doc: any) =>
          doc?.title ||
          doc?.image?.asset?._ref ||
          doc?._id ||
          "untitled",
        maxLength: 96,
        slugify,
      },
      validation: (r) => r.required(),
    }),

    defineField({
      name: "useAsBackground",
      type: "boolean",
      title: "Use as site background",
      initialValue: false,
    }),
  ],

  preview: {
    select: { title: "title", media: "image" },
  },
});
