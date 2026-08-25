import Link from "next/link";
import { ClipCard } from "@/components/ClipCard";
import { getClips } from "@/content/repository";

export default async function ClipsPage() {
  const clips = await getClips();
  return (
    <main className="container py-10 sm:py-16">
      <Link href="/" className="eyebrow">
        ← Return to base
      </Link>
      <header className="mb-12 mt-8 border-b border-white/10 pb-10 sm:mb-16 sm:mt-10 sm:pb-12">
        <p className="eyebrow">Recovered footage / archive</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
          THE CLIP
          <br />
          <span className="text-[#ed3a3a]">VAULT.</span>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-[#9a9290] sm:mt-6 sm:text-lg sm:leading-8">
          The moments that survived the transmission. New fragments extracted
          after every broadcast.
        </p>
      </header>
      <div className="grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {clips.map((clip) => (
          <ClipCard clip={clip} key={clip.id} />
        ))}
      </div>
    </main>
  );
}
