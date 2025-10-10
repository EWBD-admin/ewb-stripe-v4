// studio/schemas/galleryImage.ts
export default {
  name: "galleryImage",
  title: "Image",
  type: "document",
  fields: [
    { name: "title", type: "string" },
    { name: "image", type: "image", options: { hotspot: true } },
    // NEW:
    {
      name: "useAsBackground",
      title: "Use as site background",
      type: "boolean",
      initialValue: false,
    },
  ],
};
