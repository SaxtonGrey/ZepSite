export type SocialLinks = {
  youtube?: string;
  instagram?: string;
  tiktok?: string;
  twitch?: string;
  discord?: string;
};

export type Clip = {
  id: string;
  title: string;
  game: string;
  mood: string;
  duration: string;
  thumbnailUrl?: string;
  links: SocialLinks;
  featured: boolean;
};

export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
  body: string[];
};
