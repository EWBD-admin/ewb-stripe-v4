import { sanity } from "@/lib/sanity.client";

export const revalidate = 60;

export default async function Watch({ searchParams }: { searchParams: { id?: string } }) {
  const id = searchParams.id;
  if (!id) return <div>Missing id.</div>;

  const v = await sanity.fetch(
    `*[_type=="galleryVideo" && _id==$id][0]{ title, "url": file.asset->url, "poster": poster.asset->url }`,
    { id }
  );
  if (!v) return <div>Not found.</div>;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">{v.title}</h1>
      <video controls playsInline className="w-full max-w-4xl border border-white/10"
             src={v.url} poster={v.poster || undefined}/>
      <p className="text-white/70 text-sm">Press play to hear sound.</p>
    </div>
  );
}
