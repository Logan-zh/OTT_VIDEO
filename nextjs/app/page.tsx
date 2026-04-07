import { getPopularLivestreams, getVideos } from '@/lib/api';
import LivestreamCard from '@/components/LivestreamCard';
import VideoCard from '@/components/VideoCard';
import Link from 'next/link';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [livestreams, videos] = await Promise.all([
    getPopularLivestreams().catch(() => []),
    getVideos().catch(() => []),
  ]);

  const hero = livestreams[0] ?? videos[0] ?? null;

  return (
    <>
      {/* Hero */}
      {hero && (
        <section className="relative h-[80vh] w-full flex items-end pb-16 px-[5%] mt-20 overflow-hidden rounded-b-[40px]">
          <Image
            src={hero.thumbnail_url}
            alt={hero.title}
            fill
            className="object-cover opacity-50"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="relative z-10 max-w-2xl">
            {hero.status === 'live' && (
              <span className="live-badge mb-4 inline-flex">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse inline-block" /> LIVE NOW
              </span>
            )}
            <h1 className="text-5xl font-black mb-4 leading-tight">{hero.title}</h1>
            <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>{hero.description}</p>
            <div className="flex gap-4">
              <Link
                href={hero.status === 'live' ? `/live/${hero.id}` : `/watch/${hero.id}`}
                className="btn-primary"
              >
                ▶ {hero.status === 'live' ? 'Watch Live' : 'Watch Now'}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Live Streams */}
      {livestreams.length > 0 && (
        <section className="px-[5%] py-16">
          <h2 className="section-title">🔴 Live Now</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {livestreams.map((s: any) => <LivestreamCard key={s.id} stream={s} />)}
          </div>
        </section>
      )}

      {/* Popular Videos */}
      <section className="px-[5%] pb-16">
        <h2 className="section-title">🔥 Popular Videos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((v: any) => <VideoCard key={v.id} video={v} />)}
        </div>
      </section>
    </>
  );
}
