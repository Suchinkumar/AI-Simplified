import type { Request, Response } from 'express';
import { getSecret } from '#airo/secrets';

const CHANNEL_ID = 'UCfgx145dsT4cWJuIVKVGRwA'; // @AI_Simplified67
const UPLOADS_PLAYLIST_ID = 'UUfgx145dsT4cWJuIVKVGRwA';
const BASE = 'https://www.googleapis.com/youtube/v3';

// Server-side cache — 10 min TTL
const cache: Map<string, { data: unknown; expiresAt: number }> = new Map();
const CACHE_TTL = 10 * 60 * 1000;
const CACHE_VERSION = 'v4';

async function fetchJson(url: string): Promise<Record<string, unknown>> {
  const cacheKey = CACHE_VERSION + url;
  const hit = cache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) return hit.data as Record<string, unknown>;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`YouTube API error: ${res.status}`);
  const data = await res.json() as Record<string, unknown>;
  cache.set(cacheKey, { data, expiresAt: Date.now() + CACHE_TTL });
  return data;
}

// Parse ISO 8601 duration string (e.g. PT15M30S) to total seconds
function parseDuration(iso: string): number {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return (parseInt(m[1] ?? '0') * 3600) + (parseInt(m[2] ?? '0') * 60) + parseInt(m[3] ?? '0');
}

type Thumbnails = Record<string, { url: string; width?: number; height?: number }>;

interface ChannelItem {
  id?: string;
  snippet?: {
    title?: string;
    description?: string;
    thumbnails?: Thumbnails;
    country?: string;
    publishedAt?: string;
  };
  statistics?: {
    viewCount?: string;
    subscriberCount?: string;
    videoCount?: string;
    hiddenSubscriberCount?: boolean;
  };
  brandingSettings?: {
    image?: { bannerExternalUrl?: string };
  };
}

interface PlaylistItem {
  snippet?: {
    resourceId?: { videoId?: string };
    title?: string;
    description?: string;
    publishedAt?: string;
    thumbnails?: Thumbnails;
  };
}

interface VideoStatsItem {
  id?: string;
  statistics?: { viewCount?: string; likeCount?: string; commentCount?: string };
  contentDetails?: { duration?: string };
}

export default async function handler(req: Request, res: Response) {
  try {
    const apiKey = getSecret('YOUTUBE_API_KEY');
    if (!apiKey || typeof apiKey !== 'string') {
      res.status(503).json({
        error: 'YouTube not configured',
        message: 'Set YOUTUBE_API_KEY in .env (Google Cloud → APIs & Services → Credentials → API key), enable YouTube Data API v3, then restart npm run dev.',
      });
      return;
    }
    const { type = 'videos', pageToken = '' } = req.query as Record<string, string>;

    // Channel info
    if (type === 'channel') {
      const channelRes = await fetchJson(
        `${BASE}/channels?part=snippet,statistics,brandingSettings&id=${CHANNEL_ID}&key=${apiKey}`
      ) as { items?: ChannelItem[] };

      const ch = channelRes.items?.[0];
      const thumbs = ch?.snippet?.thumbnails ?? {};
      const avatar = thumbs['high']?.url ?? thumbs['medium']?.url ?? thumbs['default']?.url ?? null;
      const bannerBase = ch?.brandingSettings?.image?.bannerExternalUrl ?? null;
      const banner = bannerBase
        ? `${bannerBase}=w2560-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj`
        : null;

      res.json({
        channel: {
          id: CHANNEL_ID,
          title: ch?.snippet?.title ?? '',
          description: ch?.snippet?.description ?? '',
          avatar,
          banner,
          subscriberCount: ch?.statistics?.subscriberCount ?? '0',
          videoCount: ch?.statistics?.videoCount ?? '0',
          viewCount: ch?.statistics?.viewCount ?? '0',
          hiddenSubscriberCount: ch?.statistics?.hiddenSubscriberCount ?? false,
          publishedAt: ch?.snippet?.publishedAt ?? '',
          country: ch?.snippet?.country ?? '',
        },
      });
      return;
    }

    // Long-form videos only (no Shorts).
    // Paginate the uploads playlist (50/page, 1 quota unit each) until we
    // collect 12 long-form videos (>= 3 min) or exhaust the channel.
    const MIN_SECONDS = 180;
    const TARGET = 12;
    const MAX_PAGES = 5;

    const allItems: PlaylistItem[] = [];
    let curToken = pageToken;
    let lastNext: string | null = null;

    for (let p = 0; p < MAX_PAGES; p++) {
      const tok = curToken ? `&pageToken=${curToken}` : '';
      const page = await fetchJson(
        `${BASE}/playlistItems?part=snippet&playlistId=${UPLOADS_PLAYLIST_ID}&maxResults=50${tok}&key=${apiKey}`
      ) as { items?: PlaylistItem[]; nextPageToken?: string };

      allItems.push(...(page.items ?? []));
      lastNext = page.nextPageToken ?? null;
      if (!lastNext) break;
      curToken = lastNext;
    }

    if (allItems.length === 0) {
      res.json({ videos: [], nextPageToken: null, prevPageToken: null });
      return;
    }

    // Fetch stats + duration in batches of 50
    const allIds = allItems
      .map((v) => v.snippet?.resourceId?.videoId)
      .filter((id): id is string => Boolean(id));

    const statsItems: VideoStatsItem[] = [];
    for (let i = 0; i < allIds.length; i += 50) {
      const batch = allIds.slice(i, i + 50).join(',');
      const sr = await fetchJson(
        `${BASE}/videos?part=statistics,contentDetails&id=${batch}&key=${apiKey}`
      ) as { items?: VideoStatsItem[] };
      statsItems.push(...(sr.items ?? []));
    }

    const statsMap = new Map(statsItems.map((v) => [v.id, v]));

    type VideoEntry = {
      id: string; title: string; description: string; publishedAt: string;
      thumbnail: string; viewCount: string; likeCount: string; duration: string;
      durationSeconds: number;
    };

    const allVideos: VideoEntry[] = allItems.map((v) => {
      const id = v.snippet?.resourceId?.videoId ?? '';
      const stats = statsMap.get(id);
      const thumbs = v.snippet?.thumbnails ?? {};
      const duration = stats?.contentDetails?.duration ?? '';
      return {
        id,
        title: v.snippet?.title ?? '',
        description: v.snippet?.description ?? '',
        publishedAt: v.snippet?.publishedAt ?? '',
        thumbnail: thumbs['maxres']?.url ?? thumbs['high']?.url ?? thumbs['medium']?.url ?? '',
        viewCount: stats?.statistics?.viewCount ?? '0',
        likeCount: stats?.statistics?.likeCount ?? '0',
        duration,
        durationSeconds: parseDuration(duration),
      };
    });

    // Filter out Shorts, sort by view count descending, take top TARGET
    const longForm = allVideos
      .filter((v) => v.durationSeconds >= MIN_SECONDS)
      .sort((a, b) => parseInt(b.viewCount, 10) - parseInt(a.viewCount, 10))
      .slice(0, TARGET);

    const videos = longForm.map(({ durationSeconds: _ds, ...rest }) => rest);

    res.json({ videos, nextPageToken: lastNext, prevPageToken: null });
  } catch (err) {
    console.error('YouTube API error:', err);
    res.status(500).json({ error: 'Failed to fetch YouTube data', message: String(err) });
  }
}
