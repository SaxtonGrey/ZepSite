This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

# CosmicZep

CosmicZep is a Next.js + TypeScript creator site for streams, clips, socials, and journal posts.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Profile image

The supplied portrait lives at `public/ZepPFP.jpg`. It is used in the navigation identity mark and the About section. A square image works best; the site crops it into a circular portrait.

The frontend and Studio are separate apps. Run `npm run dev` in this folder and `npm run dev` inside `studio-cosmiczep` in a second terminal. The Studio runs at `http://localhost:3333`.

## CMS setup

The project uses Sanity as its headless CMS. Create a project at [sanity.io/manage](https://www.sanity.io/manage), then copy `.env.example` to `.env.local` and add the project ID and dataset.

```bash
cp .env.example .env.local
npx sanity login
npx sanity deploy
```

The editorial dashboard is available at `http://localhost:3333` during development. The deployed Studio URL is shown by `npm run deploy` inside `studio-cosmiczep`. The schemas currently support:

- **Clip**: title, game, mood, duration, thumbnail, featured flag, and YouTube/Instagram/TikTok links.
- **Journal post**: title, slug, excerpt, publish date, tags, and rich-text body.

When Sanity environment variables are absent, the site automatically uses the typed records in `src/content/seed.ts`. This keeps local development and builds working before the CMS project is connected.

## Publishing a featured clip

1. Publish the clip to YouTube, Instagram, and TikTok.
2. Open the standalone Studio and create a **Clip** document.
3. Add the title, game, duration, thumbnail, and each platform URL.
4. Turn on **Feature on homepage**.
5. Publish the document.

The homepage and `/clips` archive read the same CMS record, so there is only one entry to maintain.

## Twitch live player

The homepage checks Twitch server-side using the Helix `Get Streams` endpoint. When `cosmic_zep` is live, the official Twitch player appears with the live title, game, viewer count, and start time. When offline, visitors see the CosmicZep placeholder and a link to Twitch.

Create an application in the [Twitch Developer Console](https://dev.twitch.tv/console/apps), then add its client ID and secret to `.env.local`:

```env
TWITCH_CLIENT_ID=your_client_id
TWITCH_CLIENT_SECRET=your_client_secret
TWITCH_CHANNEL=cosmic_zep
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

The client secret stays server-only. `NEXT_PUBLIC_SITE_URL` is used to generate Twitch's required player `parent` domain; set it to the production site URL before deploying. Without Twitch credentials, the site safely renders the offline placeholder.

## Import a YouTube clip automatically

Create a Sanity API token with permission to create and upload content, then add it as `SANITY_API_TOKEN` in `.env.local`. Keep this token private and never expose it as a `NEXT_PUBLIC_` variable.

Run the importer from the project root:

```bash
npm run import:clip -- --youtube https://youtu.be/VIDEO_ID --game "SIGNALIS" --mood "HORROR" --duration "02:41" --instagram https://www.instagram.com/cosmic_zep/ --tiktok https://www.tiktok.com/@cosmiczep67 --featured
```

npm run import:clip -- --youtube https://www.youtube.com/shorts/YVHvjQv4bdg --game "DEAD BY DAYLIGHT" --mood "HORROR" --duration "00:27" --instagram https://www.instagram.com/p/DbQy6GAupV7/ --tiktok https://www.tiktok.com/@cosmiczep67/video/7666662869613776158 --featured

The importer fetches the YouTube title, downloads its thumbnail into Sanity, creates one Clip document, links the YouTube URL, and checks for duplicate YouTube URLs first. `--game`, `--mood`, `--duration`, `--instagram`, `--tiktok`, and `--featured` are optional. Review the new document in the standalone Studio before publishing if any optional values were omitted.

## Routes

- `/` homepage
- `/clips` clip archive
- `/journal` journal archive
- `/journal/[slug]` journal detail pages
- `studio-cosmiczep/` standalone Sanity editorial dashboard

## Checks

```bash
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
