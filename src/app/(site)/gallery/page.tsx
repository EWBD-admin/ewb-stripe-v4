import { sanity } from "@/lib/sanity.client";
import { galleryImages, galleryVideos } from "@/lib/gallery.query";

export const revalidate = 60;

export default async function Gallery(){
  const [imgs, vids] = await Promise.all([
    sanity.fetch(galleryImages),
    sanity.fetch(galleryVideos),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Weird Gallery</h1>

      <section>
        <h2 className="text-xl font-semibold mb-3">Images</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {imgs.map((it: any) => (
            <figure key={it._id} className="border border-white/10 overflow-hidden">
              <img src={it.url} alt={it.title} className="w-full h-full object-cover" />
              {it.credit && (
                <figcaption className="text-[10px] text-white/60 p-1 text-right">
                  {it.credit}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Found Footage</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vids.map((v: any) => (
            <a key={v._id} href={`/gallery/watch?id=${encodeURIComponent(v._id)}`}
               className="border border-white/10 block">
              <video src={v.url} muted playsInline preload="metadata"
                     className="w-full aspect-video object-cover" />
              <div className="p-3 text-sm">{v.title}</div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
