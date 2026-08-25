import type { Clip, JournalPost } from "./types";

export const seedClips: Clip[] = [
  {
    id: "signalis-door",
    title: "I should not have opened that door",
    game: "SIGNALIS",
    mood: "HORROR",
    duration: "02:41",
    links: { youtube: "https://youtube.com" },
    featured: true,
  },
  {
    id: "resident-evil-inventory",
    title: "The inventory screen defeated me",
    game: "RESIDENT EVIL",
    mood: "CHAOS",
    duration: "01:08",
    links: { youtube: "https://youtube.com" },
    featured: true,
  },
  {
    id: "dead-space-corner",
    title: "Something moved in the corner",
    game: "DEAD SPACE",
    mood: "PANIC",
    duration: "03:17",
    links: { youtube: "https://youtube.com" },
    featured: true,
  },
  {
    id: "alan-wake-manuscript",
    title: "The manuscript knew my name",
    game: "ALAN WAKE",
    mood: "STORIES",
    duration: "00:54",
    links: { youtube: "https://youtube.com" },
    featured: false,
  },
  {
    id: "soma-ending",
    title: "We need to talk about that ending",
    game: "SOMA",
    mood: "EXISTENTIAL",
    duration: "04:22",
    links: { youtube: "https://youtube.com" },
    featured: false,
  },
  {
    id: "phasmophobia-chat",
    title: "Chat made me go back inside",
    game: "PHASMOPHOBIA",
    mood: "CHAT",
    duration: "01:36",
    links: { youtube: "https://youtube.com" },
    featured: false,
  },
];

export const seedJournalPosts: JournalPost[] = [
  {
    id: "dispatch-001",
    slug: "why-i-keep-coming-back-to-horror",
    title: "Why I keep coming back to horror",
    excerpt:
      "A note on the games that scare us, the stories that stay, and why I keep pressing continue.",
    publishedAt: "2026-08-24",
    tags: ["life", "horror", "games"],
    body: [
      "There is a particular kind of quiet that only shows up after midnight, headphones on, and the save room music playing. The outside world gets small. The screen gets enormous.",
      "Horror gives that quiet a shape. It asks you to keep looking when every instinct says to turn away. That feels familiar to me, which is probably not a great sign, but it makes for good television.",
      "Anyway, I will be live Friday with another one. Bring a light. I will forget to.",
    ],
  },
];
