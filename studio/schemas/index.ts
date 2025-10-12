import galleryImage from "./galleryImage";
import galleryVideo from "./galleryVideo"; // if you have one

// Export all document types here so Sanity sees them
export const schemaTypes = [
  galleryImage,
  galleryVideo, // safe to leave here even if missing
];
