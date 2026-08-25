import type { Clip } from "@/content/types";
import Image from "next/image";

export function ClipCard({ clip }: { clip: Clip }) {
  const watchUrl =
    clip.links.youtube ?? clip.links.tiktok ?? clip.links.instagram ?? "#";

  return (
    <article className="group">
      <a
        href={watchUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Watch ${clip.title}`}
      >
        <div className="clip-art noise relative aspect-video overflow-hidden border border-white/15 p-5 transition group-hover:border-[#ed3a3a]">
          {clip.thumbnailUrl && (
            <Image
              src={clip.thumbnailUrl}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
          <span className="absolute right-4 top-4 bg-[#ed3a3a] px-2 py-1 text-[9px] font-bold uppercase">
            {clip.duration}
          </span>
          <span className="absolute bottom-5 left-5 text-5xl text-white/80">
            ▶
          </span>
        </div>
      </a>
      <p className="mt-4 text-xs uppercase tracking-[.16em] text-[#ed3a3a]">
        {clip.game} / {clip.mood}
      </p>
      <h2 className="mt-2 text-xl font-bold">{clip.title}</h2>
      <div className="mt-3 flex gap-3 text-[10px] font-bold uppercase tracking-[.14em] text-[#9a9290]">
        {Object.entries(clip.links).map(
          ([platform, url]) =>
            url && (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                {platform} ↗
              </a>
            ),
        )}
      </div>
    </article>
  );
}
