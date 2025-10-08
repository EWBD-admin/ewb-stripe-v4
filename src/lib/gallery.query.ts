import { groq } from "next-sanity";

export const galleryImages = groq`*[_type == "galleryImage"] | order(_createdAt desc){
  _id, title, "url": image.asset->url, credit
}`;

export const galleryVideos = groq`*[_type == "galleryVideo"] | order(_createdAt desc){
  _id, title, "url": file.asset->url, "poster": poster.asset->url, credit
}`;
