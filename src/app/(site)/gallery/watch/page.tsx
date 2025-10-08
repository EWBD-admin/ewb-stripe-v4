import { sanity } from "@/lib/sanity.client";
import { groq } from "next-sanity";

export const revalidate = 60;

type SearchParams = { id?: string | string[] };
type Props = { searchParams?: Promise<SearchParams> };

type VideoDoc = {
  _id: string;
  title?: string;
  url: string;
  poster?: string;
  credit?: string;
};

const query = groq`*[_type=="galleryVideo" && _id==$id][0]{
  _id,
  title,
  "url": file.asset->url,
  "poster": poster.asset->url,
  credit
}`;

export default async function WatchPage(props: Props) {
  const resolvedParams = await props.searchParams;
  const idParam = resolvedParams?.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;

  if (!id) {
    return (
      <main className="min-h-screen grid place-items-center bg-black text-white">
        <p>Missing video id.</p>
      </main>
    );
  }

  const video = await sanity.fetch<VideoDoc>(query, { id });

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
        <h1 className="text-2xl font-semibold mb-4">{video.title ?? "Found Footage"}</h1>
        <div className="aspect-video bg-black border border-white/10">
          <video
            src={video.url}
            poster={video.poster}
            controls
            preload="metadata"
            className="w-full h-full object-contain"
          />
        </div>
        {video.credit && <p className="mt-3 text-sm text-white/70">{video.credit}</p>}
      </section>
    </main>
  );
}

