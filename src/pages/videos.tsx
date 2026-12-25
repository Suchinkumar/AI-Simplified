import { useState, useEffect, useCallback } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Youtube, Play, Eye, ThumbsUp, Clock, ExternalLink, Loader2, AlertCircle } from 'lucide-react';
import { videos as content } from 'virtual:content';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';
import { useYouTubeChannel, formatSubscribers } from '@/lib/use-youtube-channel';
import FadeUp from '@/components/FadeUp';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import TiltCard from '@/components/three-d/TiltCard';
import VideoCarousel3D from '@/components/three-d/VideoCarousel3D';

interface YTVideo {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  viewCount: string;
  likeCount: string;
  duration: string;
}

function formatCount(n: string): string {
  const num = parseInt(n, 10);
  if (isNaN(num)) return '0';
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

function formatDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '';
  const h = parseInt(match[1] ?? '0', 10);
  const m = parseInt(match[2] ?? '0', 10);
  const s = parseInt(match[3] ?? '0', 10);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return 'Today';
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

function VideoCard({ video, index }: { video: YTVideo; index: number }) {
  const url = `https://www.youtube.com/watch?v=${video.id}`;
  return (
    <FadeUp delay={(index % 3) * 0.08} className="h-full">
      <TiltCard max={10} className="h-full">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col h-full rounded-2xl overflow-hidden border border-white/5 hover:border-[hsl(var(--neon-purple)/0.4)] bg-[hsl(var(--surface-card-dark))] transition-all duration-300 hover:shadow-[0_8px_40px_hsl(var(--neon-purple)/0.15)]"
      >
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-black/40">
          {video.thumbnail ? (
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              width={640}
              height={360}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Youtube size={40} className="text-white/10" />
            </div>
          )}
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-[hsl(var(--neon-purple)/0.6)] group-hover:border-[hsl(var(--neon-purple)/0.6)] transition-all duration-300 group-hover:shadow-[0_0_24px_hsl(var(--neon-purple)/0.5)]">
              <Play size={20} className="text-white ml-1" />
            </div>
          </div>
          {/* Duration badge */}
          {video.duration && (
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-mono flex items-center gap-1">
              <Clock size={10} />
              {formatDuration(video.duration)}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col flex-1 p-4 gap-2">
          <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-[hsl(var(--neon-purple))] transition-colors duration-200">
            {video.title}
          </h3>
          <p className="text-xs text-white/40 line-clamp-2 leading-relaxed flex-1">
            {video.description}
          </p>
          <div className="flex items-center justify-between pt-1 mt-auto">
            <div className="flex items-center gap-3 text-xs text-white/30">
              <span className="flex items-center gap-1">
                <Eye size={11} />
                {formatCount(video.viewCount)}
              </span>
              <span className="flex items-center gap-1">
                <ThumbsUp size={11} />
                {formatCount(video.likeCount)}
              </span>
            </div>
            <span className="text-xs text-white/25">{timeAgo(video.publishedAt)}</span>
          </div>
        </div>
      </a>
      </TiltCard>
    </FadeUp>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/5 bg-[hsl(var(--surface-card-dark))] animate-pulse">
      <div className="aspect-video bg-white/5" />
      <div className="p-4 space-y-2">
        <div className="h-3 bg-white/5 rounded w-full" />
        <div className="h-3 bg-white/5 rounded w-3/4" />
        <div className="h-2 bg-white/5 rounded w-1/2 mt-3" />
      </div>
    </div>
  );
}

export default function VideosPage() {
  const { channel } = useYouTubeChannel();
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const [videoList, setVideoList] = useState<YTVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');

  const fetchVideos = useCallback(async (pageToken = '', append = false) => {
    try {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError(null);

      const res = await fetch(`/api/youtube?type=videos&pageToken=${pageToken}`);
      if (!res.ok) throw new Error('Failed to fetch videos');
      const data = await res.json() as { videos: YTVideo[]; nextPageToken: string | null };

      setVideoList(prev => append ? [...prev, ...data.videos] : data.videos);
      setNextPageToken(data.nextPageToken);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    void fetchVideos();
  }, [fetchVideos]);

  const sorted = [...videoList].sort((a, b) => {
    if (sortBy === 'popular') return parseInt(b.viewCount, 10) - parseInt(a.viewCount, 10);
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });

  const latest = [...videoList]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 10);

  return (
    <>
      <Helmet>
        <title>Videos — AI Simplified</title>
        <meta name="description" content="Watch AI Simplified videos on YouTube. Learn AI tools, prompt engineering, and more from Succhu's @AI_Simplified67 channel." />
        <meta property="og:title" content="Videos — AI Simplified" />
        <meta property="og:description" content="Watch AI Simplified videos on YouTube. Learn AI tools, prompt engineering, and more." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>

      {/* Hero — channel banner + profile */}
      <section className="relative pt-24 pb-0 overflow-hidden">
        {/* Banner */}
        <div className="relative w-full h-48 md:h-64 overflow-hidden">
          {channel?.banner ? (
            <img
              src={channel.banner}
              alt="AI Simplified channel banner"
              className="w-full h-full object-cover"
              width={1280}
              height={256}
              loading="eager"
              fetchPriority="high"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-[hsl(var(--neon-purple)/0.3)] via-[hsl(var(--neon-blue)/0.2)] to-[hsl(var(--neon-cyan)/0.3)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--surface-midnight))] via-[hsl(var(--surface-midnight)/0.3)] to-transparent pointer-events-none" />
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <FloatingShapes3D className="w-full h-full" count={9} />
          </div>
        </div>

        {/* Channel identity card */}
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-12 pb-8 border-b border-white/5">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <span aria-hidden="true" className="absolute -inset-1.5 rounded-full animate-spin [animation-duration:5s] opacity-90 blur-[1px]" style={{ background: 'conic-gradient(from 0deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)), hsl(var(--neon-purple)))' }} />
              {channel?.avatar ? (
                <img
                  src={channel.avatar}
                  alt="Succhu — AI Simplified"
                  className="relative w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-[hsl(var(--surface-midnight))] shadow-[0_0_30px_hsl(var(--neon-purple)/0.4)]"
                  width={112}
                  height={112}
                  loading="eager"
                />
              ) : (
                <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full bg-[hsl(var(--surface-card-dark))] border-4 border-[hsl(var(--surface-midnight))] flex items-center justify-center">
                  <Youtube size={36} className="text-[hsl(var(--neon-purple))]" />
                </div>
              )}
            </div>

            {/* Channel info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
                {channel?.title ?? content.hero.heading1}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/40">
                {channel && !channel.hiddenSubscriberCount && (
                  <span className="text-[hsl(var(--neon-cyan))] font-medium">
                    {formatSubscribers(channel.subscriberCount, false)}
                  </span>
                )}
                {channel?.videoCount && (
                  <span>{parseInt(channel.videoCount, 10).toLocaleString()} videos</span>
                )}
                <span className="hidden sm:inline text-white/20">•</span>
                <span className="hidden sm:inline">{content.hero.eyebrow}</span>
              </div>
            </div>

            {/* Subscribe CTA */}
            <a
              href={content.hero.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_hsl(var(--neon-purple)/0.4)]"
              style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
            >
              <Youtube size={15} className="text-red-300" />
              {content.hero.ctaSubscribe}
              <ExternalLink size={11} className="opacity-60" />
            </a>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-16 z-30 bg-[hsl(var(--surface-midnight)/0.9)] backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {(['recent', 'popular'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  sortBy === s
                    ? 'bg-[hsl(var(--neon-purple)/0.2)] text-[hsl(var(--neon-purple))] border border-[hsl(var(--neon-purple)/0.4)]'
                    : 'text-white/40 hover:text-white/70 border border-transparent'
                }`}
              >
                {s === 'recent' ? content.filters.recent : content.filters.popular}
              </button>
            ))}
          </div>
          {!loading && videoList.length > 0 && (
            <span className="text-xs text-white/25">{videoList.length} videos</span>
          )}
        </div>
      </section>

      {/* Video grid */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
              <AlertCircle size={28} className="text-red-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Couldn't load videos</h3>
            <p className="text-white/40 text-sm mb-6 max-w-sm">{error}</p>
            <button
              onClick={() => void fetchVideos()}
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-[hsl(var(--neon-purple)/0.15)] border border-[hsl(var(--neon-purple)/0.3)] text-[hsl(var(--neon-purple))] hover:bg-[hsl(var(--neon-purple)/0.25)] transition-all duration-200"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && sorted.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Youtube size={48} className="text-white/10 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">{content.empty.heading}</h3>
            <p className="text-white/40 text-sm">{content.empty.description}</p>
          </div>
        )}

        {!loading && sorted.length >= 4 && (
          <FadeUp className="mb-16">
            <div className="text-center mb-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(var(--neon-cyan))]">Latest uploads</span>
              <h2 className="text-2xl md:text-4xl font-bold text-white mt-2">
                Spin through{' '}
                <span style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  the reel
                </span>
              </h2>
            </div>
            <VideoCarousel3D videos={latest} />
          </FadeUp>
        )}

        {!loading && sorted.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sorted.map((video, i) => (
                <VideoCard key={video.id} video={video} index={i} />
              ))}
            </div>

            {/* Load more */}
            {nextPageToken && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={() => void fetchVideos(nextPageToken, true)}
                  disabled={loadingMore}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white text-sm border border-[hsl(var(--neon-purple)/0.3)] hover:border-[hsl(var(--neon-purple)/0.6)] hover:bg-[hsl(var(--neon-purple)/0.08)] transition-all duration-200 disabled:opacity-50"
                >
                  {loadingMore ? (
                    <><Loader2 size={16} className="animate-spin" /> Loading...</>
                  ) : (
                    <>{content.loadMore}</>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
