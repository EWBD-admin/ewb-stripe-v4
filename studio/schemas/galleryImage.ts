// /studio/schemas/galleryImage.ts
import {defineField, defineType} from "sanity";
import {ImageIcon} from "@sanity/icons";

export default defineType({
  name: "galleryImage",
  title: "Image",
  type: "document",
  icon: ImageIcon,

  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(1).max(120),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Generated from the title. Used in URLs/links.",
      options: {
        source: "title",
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)+/g, ""),
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe the image for accessibility and SEO.",
      validation: (Rule) => Rule.required().min(2).max(160),
    }),

    defineField({
      name: "useAsBackground",
      title: "Use as site background",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "date",
      title: "Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],

  orderings: [
    {
      name: "updatedDesc",
      title: "Updated (new → old)",
      by: [{ field: "_updatedAt", direction: "desc" }],
    },
  ],

  preview: {
    select: {
      title: "title",
      media: "image",
      subtitle: "slug.current",
      bg: "useAsBackground",
    },
    prepare({ title, media, subtitle, bg }) {
      return {
        title: title || "Untitled",
        media,
        subtitle: `${subtitle || "no-slug"}${bg ? " • background" : ""}`,
      };
    },
  },
});
