import {
  getTwitchChannel,
  getTwitchEmbedParent,
  getTwitchProfileUrl,
} from "@/lib/twitch";
import type { TwitchStream } from "@/lib/twitch";
import Image from "next/image";

function formatViewers(count: number) {
  return new Intl.NumberFormat("en-US").format(count);
}

function formatStartedAt(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(value));
}

export function TwitchLivePanel({ stream }: { stream: TwitchStream | null }) {
  const profileUrl = getTwitchProfileUrl();

  if (!stream) {
    return (
      <div className="noise scanlines relative aspect-auto min-w-0 w-full min-h-[260px] overflow-hidden border border-white/15 bg-[#161418] p-5 sm:aspect-video sm:min-h-75 sm:p-8">
        <div className="absolute inset-3 border border-[#ed3a3a]/30 sm:inset-5" />
        <div className="relative flex h-full min-h-0 flex-col justify-between sm:min-h-65">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[.12em] text-[#9a9290] sm:text-xs sm:tracking-[.16em]">
            <span>Live channel</span>
            <span className="text-[#9a9290]">● signal quiet</span>
          </div>
          <div>
            <p className="eyebrow">No active transmission</p>
            <h2 className="display mt-3 text-3xl font-bold sm:text-4xl">
              THE VOID IS QUIET.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#9a9290]">
              The next broadcast will appear here automatically when CosmicZep
              goes live.
            </p>
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block bg-[#ed3a3a] px-5 py-3 text-xs font-bold uppercase tracking-[.14em] transition hover:bg-white hover:text-black"
            >
              Visit Twitch ↗
            </a>
          </div>
        </div>
      </div>
    );
  }

  const playerUrl = new URL("https://player.twitch.tv/");
  playerUrl.searchParams.set("channel", getTwitchChannel());
  playerUrl.searchParams.set("parent", getTwitchEmbedParent());
  playerUrl.searchParams.set("autoplay", "false");
  playerUrl.searchParams.set("muted", "true");

  return (
    <div className="relative aspect-auto min-w-0 w-full min-h-[260px] overflow-hidden border border-[#ed3a3a]/60 bg-black sm:aspect-video sm:min-h-75">
      <Image
        src={stream.thumbnailUrl}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover opacity-50"
      />
      <iframe
        src={playerUrl.toString()}
        title="CosmicZep live on Twitch"
        allowFullScreen
        className="absolute inset-0 z-10 h-full w-full"
      />
      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 bg-[#ed3a3a] px-3 py-2 text-[10px] font-bold uppercase tracking-[.16em]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> Live
        now
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 to-transparent p-5 pt-12">
        <p className="text-xs uppercase tracking-[.16em] text-[#ed3a3a]">
          {stream.gameName} / {formatViewers(stream.viewerCount)} watching
        </p>
        <p className="mt-1 text-lg font-bold">{stream.title}</p>
        <p className="mt-1 text-xs uppercase tracking-[.12em] text-[#9a9290]">
          Started {formatStartedAt(stream.startedAt)}
        </p>
      </div>
    </div>
  );
}
