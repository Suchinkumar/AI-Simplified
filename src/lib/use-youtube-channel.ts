import { useState, useEffect } from 'react';

export interface ChannelData {
  id: string;
  title: string;
  description: string;
  avatar: string | null;
  banner: string | null;
  subscriberCount: string;
  videoCount: string;
  viewCount: string;
  hiddenSubscriberCount: boolean;
  publishedAt: string;
  country: string;
}

export function useYouTubeChannel() {
  const [channel, setChannel] = useState<ChannelData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch('/api/youtube?type=channel')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch channel');
        return r.json() as Promise<{ channel: ChannelData }>;
      })
      .then((data) => {
        if (!cancelled) {
          setChannel(data.channel);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  return { channel, loading, error };
}

export function formatSubscribers(count: string, hidden: boolean): string {
  if (hidden) return 'Subscribers hidden';
  const n = parseInt(count, 10);
  if (isNaN(n)) return '0';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M subscribers';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K subscribers';
  return n + ' subscribers';
}
