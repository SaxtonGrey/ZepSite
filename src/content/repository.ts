import { seedClips, seedJournalPosts } from "./seed";
import type { Clip, JournalPost } from "./types";

const sanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
  process.env.NEXT_PUBLIC_SANITY_DATASET,
);

async function querySanity<T>(query: string): Promise<T> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  const version = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-01-01";
  const url = `https://${projectId}.api.sanity.io/v${version}/data/query/${dataset}?query=${encodeURIComponent(query)}`;
  const response = await fetch(url, {
    next: { revalidate: 60, tags: ["cosmiczep-content"] },
  });
  if (!response.ok)
    throw new Error(`Sanity query failed with ${response.status}`);
  return (await response.json()).result as T;
}

export async function getClips(): Promise<Clip[]> {
  if (!sanityConfigured) return seedClips;
  try {
    const clips = await querySanity<Clip[]>(
      `*[_type == "clip"] | order(publishedAt desc) { "id": _id, title, game, mood, duration, "thumbnailUrl": thumbnail.asset->url, links, featured }`,
    );
    return clips.length ? clips : seedClips;
  } catch {
    return seedClips;
  }
}

export async function getFeaturedClips(): Promise<Clip[]> {
  return (await getClips()).filter((clip) => clip.featured);
}

export async function getJournalPosts(): Promise<JournalPost[]> {
  if (!sanityConfigured) return seedJournalPosts;
  try {
    const posts = await querySanity<JournalPost[]>(
      `*[_type == "journalPost"] | order(publishedAt desc) { "id": _id, "slug": slug.current, title, excerpt, publishedAt, tags, "body": body[].children[].text }`,
    );
    return posts.length ? posts : seedJournalPosts;
  } catch {
    return seedJournalPosts;
  }
}

export async function getJournalPost(
  slug: string,
): Promise<JournalPost | undefined> {
  const posts = await getJournalPosts();
  return posts.find((post) => post.slug === slug);
}
