import Link from "next/link";
import { getJournalPost, getJournalPosts } from "@/content/repository";

export async function generateStaticParams() {
  return (await getJournalPosts()).map((post) => ({ slug: post.slug }));
}

export default async function JournalPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getJournalPost(slug);
  if (!post)
    return (
      <main className="container py-16 sm:py-24">
        <p className="eyebrow">Signal lost</p>
        <h1 className="mt-4 text-5xl font-bold">
          This dispatch does not exist.
        </h1>
        <Link href="/journal" className="mt-8 inline-block text-[#ed3a3a]">
          Back to the journal ↗
        </Link>
      </main>
    );
  return (
    <main className="container max-w-3xl py-10 sm:py-16">
      <Link href="/journal" className="eyebrow">
        ← All dispatches
      </Link>
      <article className="mt-12 sm:mt-16">
        <p className="eyebrow">08.24.26 / dispatch 001</p>
        <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
          {post.title}
          <span className="text-[#ed3a3a]">.</span>
        </h1>
        <p className="mt-7 text-lg leading-8 text-[#9a9290] sm:mt-8 sm:text-xl sm:leading-9">
          {post.excerpt}
        </p>
        <div className="mt-10 space-y-6 text-base leading-8 text-[#d0c9c7] sm:mt-14 sm:text-lg sm:leading-9">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
