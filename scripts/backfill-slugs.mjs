// scripts/backfill-slugs.mjs
import sanityClient from '@sanity/client';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;   // e.g. "zr03einv"
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET;      // e.g. "production"
const token     = process.env.SANITY_WRITE_TOKEN;               // Editor or higher

if (!projectId || !dataset || !token) {
  console.error('Missing env vars: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_WRITE_TOKEN');
  process.exit(1);
}

const client = sanityClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  useCdn: false,
  token,
});

/** robust slugify (ascii fold, lowercase, dash-only) */
function slugify(input) {
  return (input || 'untitled')
    .toString()
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '') // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')                        // non-alnum -> dash
    .replace(/^-+|-+$/g, '')                            // trim dashes
    .slice(0, 96) || 'untitled';
}

async function main() {
  const docs = await client.fetch(
    `*[_type == "galleryImage" && !defined(slug.current)]{_id, title}`
  );

  if (!docs.length) {
    console.log('No galleryImage docs are missing slug.current í¾‰');
    return;
  }

  console.log(`Found ${docs.length} docs without slugs.`);

  // Patch in small batches to be gentle on API
  const batchSize = 50;
  for (let i = 0; i < docs.length; i += batchSize) {
    const slice = docs.slice(i, i + batchSize);
    const tx = client.transaction();
    for (const doc of slice) {
      const s = slugify(doc.title);
      tx.patch(doc._id, { set: { slug: { _type: 'slug', current: s } } });
      console.log(`â†’ ${doc._id}  slug = ${s}`);
    }
    await tx.commit();
  }

  console.log('Done. Slugs backfilled.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
