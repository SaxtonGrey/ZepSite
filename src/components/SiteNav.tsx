"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <nav className="container border-b border-white/10">
      <div className="flex min-h-24 items-center justify-between gap-4 py-4">
        <Link
          href="/"
          className="display text-xl font-black tracking-tight"
          onClick={closeMenu}
        >
          <span className="mr-3 inline-flex h-9 w-9 overflow-hidden rounded-full border border-[#ed3a3a] align-middle">
            <Image
              src="/ZepPFP.jpg"
              alt=""
              width={36}
              height={36}
              className="object-cover"
            />
          </span>
          <span className="text-white">COSMICZEP</span>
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
          className="hidden shrink-0 border border-[#ed3a3a] px-3 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#ed3a3a] transition hover:bg-[#ed3a3a] hover:text-white sm:px-4 sm:text-xs sm:tracking-[.14em] md:inline-flex"
        >
          Join the signal ↗
        </a>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#ed3a3a] md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
          </span>
        </button>
      </div>
      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 py-4 md:hidden"
        >
          <div className="flex flex-col items-stretch text-xs font-bold uppercase tracking-[.16em] text-[#9a9290]">
            <Link
              className="border-b border-white/10 py-4 hover:text-white"
              href="/journal"
              onClick={closeMenu}
            >
              Journal
            </Link>
            <a
              className="border-b border-white/10 py-4 hover:text-white"
              href="#clips"
              onClick={closeMenu}
            >
              Clips
            </a>
            <a
              className="border-b border-white/10 py-4 hover:text-white"
              href="#about"
              onClick={closeMenu}
            >
              About
            </a>
            <a
              href="https://discord.gg/CdXMZhEYf"
              className="mt-4 self-start border border-[#ed3a3a] px-4 py-3 text-[10px] text-[#ed3a3a] transition hover:bg-[#ed3a3a] hover:text-white sm:text-xs"
              onClick={closeMenu}
            >
              Join the signal ↗
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
