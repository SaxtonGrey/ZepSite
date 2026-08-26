export type TwitchStream = {
  title: string;
  gameName: string;
  viewerCount: number;
  startedAt: string;
  thumbnailUrl: string;
};

const channel = process.env.TWITCH_CHANNEL ?? "cosmic_zep";

export async function getTwitchStream(): Promise<TwitchStream | null> {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;

  if (!clientId || !clientSecret) return null;

  try {
    const tokenResponse = await fetch("https://id.twitch.tv/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "client_credentials",
      }),
      cache: "no-store",
    });

    if (!tokenResponse.ok) return null;
    const { access_token: accessToken } = (await tokenResponse.json()) as {
      access_token: string;
    };

    const streamResponse = await fetch(
      `https://api.twitch.tv/helix/streams?user_login=${encodeURIComponent(channel)}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Client-Id": clientId,
        },
        next: { revalidate: 60, tags: ["twitch-stream"] },
      },
    );

    if (!streamResponse.ok) return null;
    const { data } = (await streamResponse.json()) as {
      data: Array<{
        title: string;
        game_name: string;
        viewer_count: number;
        started_at: string;
        thumbnail_url: string;
      }>;
    };
    const stream = data[0];

    return stream
      ? {
          title: stream.title,
          gameName: stream.game_name,
          viewerCount: stream.viewer_count,
          startedAt: stream.started_at,
          thumbnailUrl: stream.thumbnail_url
            .replace("{width}", "640")
            .replace("{height}", "360"),
        }
      : null;
  } catch {
    return null;
  }
}

export function getTwitchChannel() {
  return channel;
}

export function getTwitchProfileUrl() {
  return `https://twitch.tv/${channel}`;
}

export function getTwitchEmbedParent() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";
  return new URL(configuredUrl).hostname;
}
