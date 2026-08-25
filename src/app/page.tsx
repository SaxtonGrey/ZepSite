import Link from "next/link";
import Image from "next/image";
import { ClipCard } from "@/components/ClipCard";
import { TwitchLivePanel } from "@/components/TwitchLivePanel";
import { getFeaturedClips } from "@/content/repository";
import { getTwitchStream } from "@/lib/twitch";

export default async function Home() {
  const [featuredClips, twitchStream] = await Promise.all([
    getFeaturedClips(),
    getTwitchStream(),
  ]);
  return (
    <main>
      <nav className="container flex min-h-24 flex-wrap items-center justify-between gap-4 border-b border-white/10 py-4">
        <Link href="/" className="display text-xl font-black tracking-tight">
          <span className="mr-3 inline-flex h-9 w-9 overflow-hidden rounded-full border border-[#ed3a3a] align-middle">
            <Image
              src="/ZepPFP.jpg"
              alt=""
              width={36}
              height={36}
              className="object-cover"
            />
          </span>
          <span className="text-[#ed3a3a]">✦</span> COSMICZEP
        </Link>
        <div className="hidden items-center gap-9 text-xs font-bold uppercase tracking-[.16em] text-[#9a9290] md:flex">
          <Link className="hover:text-white" href="/journal">
            Journal
          </Link>
          <a className="hover:text-white" href="#clips">
            Clips
          </a>
          <a className="hover:text-white" href="#about">
            About
          </a>
        </div>
        <a
          href="https://discord.gg/CdXMZhEYf"
          className="shrink-0 border border-[#ed3a3a] px-3 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#ed3a3a] transition hover:bg-[#ed3a3a] hover:text-white sm:px-4 sm:text-xs sm:tracking-[.14em]"
        >
          Join the signal ↗
        </a>
      </nav>
      <section className="container grid min-h-150 items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.08fr_.92fr]">
        <div className="relative z-10 text-center lg:text-left">
          <p className="eyebrow mb-7">Transmission 001 / online</p>
          <h1 className="mx-auto max-w-3xl text-[clamp(3.35rem,15vw,8.8rem)] font-black leading-[.84] tracking-[-.06em] lg:mx-0">
            <span className="whitespace-nowrap text-[clamp(1.8rem,10vw,8.8rem)] lg:text-[clamp(3.35rem,6vw,6rem)]">
              WELCOME
            </span>
            <br />
            <span className="text-[#ed3a3a]">TO THE</span>
            <br />
            VOID<span className="text-[#ed3a3a]">.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-md text-base leading-7 text-[#9a9290] sm:mt-9 sm:text-lg sm:leading-8 lg:mx-0">
            I&apos;m CosmicZep. I stream strange games, chase darker stories,
            and broadcast the best moments back from the other side.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4 lg:justify-start">
            <a
              href="https://twitch.tv"
              className="bg-[#ed3a3a] px-4 py-3 text-[11px] font-bold uppercase tracking-[.12em] transition hover:bg-white hover:text-black sm:px-6 sm:py-4 sm:text-sm sm:tracking-[.14em]"
            >
              Watch the stream ↗
            </a>
            <a
              href="#clips"
              className="border border-white/20 px-4 py-3 text-[11px] font-bold uppercase tracking-[.12em] transition hover:border-[#ed3a3a] hover:text-[#ed3a3a] sm:px-6 sm:py-4 sm:text-sm sm:tracking-[.14em]"
            >
              Explore clips ↓
            </a>
          </div>
        </div>
        <div className="w-full min-w-0 max-w-2xl justify-self-center lg:max-w-none">
          <TwitchLivePanel stream={twitchStream} />
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#111012] py-6">
        <div className="container flex flex-col items-center justify-between gap-3 text-center text-[10px] font-bold uppercase tracking-[.14em] text-[#9a9290] sm:flex-row sm:gap-4 sm:text-left sm:text-[11px] sm:tracking-[.18em]">
          <span>Currently transmitting from // Earth</span>
          <span className="text-[#ed3a3a]">● All systems nominal</span>
          <span>Next broadcast // Friday 8PM EST</span>
        </div>
      </section>
      <section id="clips" className="container py-20 sm:py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Recovered footage</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Featured clips
            </h2>
          </div>
          <a
            className="hidden text-xs font-bold uppercase tracking-[.16em] text-[#ed3a3a] hover:text-white sm:block"
            href="/clips"
          >
            View all transmissions ↗
          </a>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {featuredClips.slice(0, 3).map((clip) => (
            <ClipCard clip={clip} key={clip.id} />
          ))}
        </div>
      </section>
      <section id="about" className="border-t border-white/10 py-24">
        <div className="container grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
          <div className="grid justify-items-center gap-7 text-center sm:grid-cols-[180px_1fr] sm:items-center sm:justify-items-start sm:text-left lg:block">
            <div className="relative aspect-square w-full max-w-[180px] overflow-hidden rounded-full border border-[#ed3a3a]/70 bg-[#161418] p-2 shadow-[0_0_45px_rgba(237,58,58,.12)] lg:max-w-[220px]">
              <Image
                src="/ZepPFP.jpg"
                alt="CosmicZep wearing a gaming headset"
                fill
                sizes="(max-width: 640px) 180px, 220px"
                className="rounded-full object-cover"
              />
            </div>
            <div className="sm:self-center lg:mt-10">
              <p className="eyebrow">About the operator</p>
              <h2 className="mt-4 text-5xl font-bold">
                Pleasantly
                <br />
                <span className="text-[#ed3a3a]">unwell.</span>
              </h2>
            </div>
          </div>
          <div className="max-w-xl text-base leading-7 text-[#9a9290] sm:text-lg sm:leading-8">
            <p>
              CosmicZep is a late-night gaming transmission for people who like
              their stories haunted and their chat a little feral. Find me live
              on Twitch, in the Discord bunker, or leaving notes from the road.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 sm:justify-start">
              <a
                className="border border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-[.14em] hover:border-[#ed3a3a]"
                href="https://twitch.tv/cosmic_zep"
              >
                Twitch ↗
              </a>
              <a
                className="border border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-[.14em] hover:border-[#ed3a3a]"
                href="https://www.tiktok.com/@cosmiczep67"
              >
                TikTok ↗
              </a>
              <a
                className="border border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-[.14em] hover:border-[#ed3a3a]"
                href="https://www.instagram.com/cosmic_zep/"
              >
                Instagram ↗
              </a>
              <a
                className="border border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-[.14em] hover:border-[#ed3a3a]"
                href="https://www.youtube.com/@cosmicZep"
              >
                YouTube ↗
              </a>
              <a
                className="border border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-[.14em] hover:border-[#ed3a3a]"
                href="https://discord.gg/CdXMZhEYf"
              >
                Discord ↗
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer
        id="transmissions"
        className="container flex flex-col justify-between gap-5 border-t border-white/10 py-8 text-xs uppercase tracking-[.16em] text-[#9a9290] sm:flex-row"
      >
        <span>© 2026 CosmicZep</span>
        <span>Stay strange / stay tuned</span>
        <a className="text-[#ed3a3a]" href="mailto:hello@cosmiczep.com">
          Send a signal ↗
        </a>
      </footer>
    </main>
  );
}
