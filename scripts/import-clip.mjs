import { createClient } from "@sanity/client";

const args = parseArgs(process.argv.slice(2));
const youtubeUrl = args.youtube;
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_TOKEN;

if (!youtubeUrl || !projectId || !token) {
  console.error(
    "Usage: npm run import:clip -- --youtube <url> [--game <name>] [--mood <category>] [--instagram <url>] [--tiktok <url>] [--featured]",
  );
  console.error("Set SANITY_API_TOKEN in .env.local before importing.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-01-01",
  token,
  useCdn: false,
});
const normalizedYoutubeUrl = normalizeYoutubeUrl(youtubeUrl);
const metadata = await fetchJson(
  `https://www.youtube.com/oembed?url=${encodeURIComponent(normalizedYoutubeUrl)}&format=json`,
);
const existing = await client.fetch(
  `*[_type == "clip" && links.youtube == $youtube][0]{_id, title}`,
  { youtube: normalizedYoutubeUrl },
);

if (existing) {
  console.error(
    `A clip already exists for this YouTube URL: ${existing.title} (${existing._id})`,
  );
  process.exit(1);
}

const imageResponse = await fetch(metadata.thumbnail_url);
if (!imageResponse.ok)
  throw new Error(
    `Could not download YouTube thumbnail (${imageResponse.status})`,
  );
const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());
const asset = await client.assets.upload("image", imageBuffer, {
  filename: `${slugify(metadata.title)}.jpg`,
  contentType: imageResponse.headers.get("content-type") ?? "image/jpeg",
});
const clip = await client.create({
  _type: "clip",
  title: args.title ?? metadata.title,
  game: args.game ?? "Add game in Studio",
  mood: args.mood ?? "NEW",
  duration: args.duration ?? "",
  publishedAt: new Date().toISOString(),
  thumbnail: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
  links: {
    youtube: normalizedYoutubeUrl,
    instagram: args.instagram,
    tiktok: args.tiktok,
  },
  featured: args.featured === "true" || args.featured === true,
});

console.log(`Created clip ${clip._id}: ${clip.title}`);
console.log(
  "Thumbnail uploaded and linked. Add or edit any missing fields in Studio.",
);

function parseArgs(values) {
  const parsed = {};
  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];
    if (!value.startsWith("--")) continue;
    const key = value.slice(2);
    parsed[key] =
      values[index + 1]?.startsWith("--") || values[index + 1] === undefined
        ? true
        : values[++index];
  }
  return parsed;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(`YouTube metadata request failed (${response.status})`);
  return response.json();
}

function normalizeYoutubeUrl(value) {
  const url = new URL(value);
  if (url.hostname === "youtu.be")
    return `https://www.youtube.com/watch?v=${url.pathname.slice(1)}`;
  if (!url.hostname.endsWith("youtube.com"))
    throw new Error("--youtube must be a YouTube URL");
  return `https://www.youtube.com/watch?v=${url.searchParams.get("v") ?? url.pathname.split("/").pop()}`;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}
