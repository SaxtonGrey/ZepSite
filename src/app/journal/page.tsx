import Link from "next/link";
import { getJournalPosts } from "@/content/repository";

export default async function JournalPage() {
  const posts = await getJournalPosts();
  return (
    <main className="container py-10 sm:py-16">
      <Link href="/" className="eyebrow">
        ← Return to base
      </Link>
      <header className="mb-12 mt-8 border-b border-white/10 pb-10 sm:mb-16 sm:mt-10 sm:pb-12">
        <p className="eyebrow">Personal transmissions / journal</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
          FIELD
          <br />
          <span className="text-[#ed3a3a]">NOTES.</span>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-[#9a9290] sm:mt-6 sm:text-lg sm:leading-8">
          Thoughts from between broadcasts. Life updates, game notes, and other
          signals from the operator.
        </p>
      </header>
      <div className="space-y-12">
        {posts.map((post) => (
          <article
            className="max-w-3xl border-l-2 border-[#ed3a3a] pl-4 sm:pl-6"
            key={post.id}
          >
            <p className="eyebrow">{post.publishedAt} / dispatch</p>
            <h2 className="mt-3 text-3xl font-bold">
              <Link
                href={`/journal/${post.slug}`}
                className="hover:text-[#ed3a3a]"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-4 text-base leading-7 text-[#9a9290] sm:text-lg sm:leading-8">
              {post.excerpt}
            </p>
            <Link
              href={`/journal/${post.slug}`}
              className="mt-6 inline-block text-xs font-bold uppercase tracking-[.16em] text-[#ed3a3a]"
            >
              Read dispatch ↗
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
