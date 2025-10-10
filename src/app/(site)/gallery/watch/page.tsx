// src/app/(site)/gallery/watch/page.tsx
export const revalidate = 60;

import { client } from "@/lib/sanity.client";
import { groq } from "next-sanity";

type SearchParams = { id?: string | string[] };
type Props = { searchParams?: Promise<SearchParams> };

type VideoDoc = {
  _id: string;
  title?: string;
  url: string | null;
  poster?: string | null;
  credit?: string | null;
};

const query = groq`*[_type=="galleryVideo" && _id==$id][0]{
  _id,
  title,
  "url": file.asset->url,
  "poster": poster.asset->url,
  credit
}`;

export default async function WatchPage(props: Props) {
  const params = await props.searchParams;
  const idParam = params?.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;

  if (!id) {
    return (
      <main className="min-h-screen grid place-items-center bg-black text-white">
        <p>Missing video id.</p>
      </main>
    );
  }

  const video = await client.fetch<VideoDoc>(query, { id }).catch(() => null);

  if (!video?.url) {
    return (
      <main className="min-h-screen grid place-items-center bg-black text-white">
        <p>Video not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-semibold mb-4">
          {video.title ?? "Found Footage"}
        </h1>
        <div className="aspect-video bg-black border border-white/10">
          <video
            src={video.url}
            poster={video.poster ?? undefined}
            controls
            preload="metadata"
            className="w-full h-full object-contain"
          />
        </div>
        {video.credit && (
          <p className="mt-3 text-sm text-white/70">{video.credit}</p>
        )}
      </section>
    </main>
  );
}
