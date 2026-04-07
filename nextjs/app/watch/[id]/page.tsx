import { getVideo } from '@/lib/api';
import CommentSection from '@/components/CommentSection';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function WatchPage({ params }: { params: { id: string } }) {
  const video = await getVideo(Number(params.id)).catch(() => null);
  if (!video) notFound();

  const isHLS = video.video_url?.includes('.m3u8');

  return (
    <div className="max-w-5xl mx-auto px-5 pt-28 pb-16">
      {/* Player */}
      <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] mb-8">
        {isHLS ? (
          <HLSPlayer src={video.video_url} poster={video.thumbnail_url ?? ''} />
        ) : (
          <video
            className="w-full"
            controls
            playsInline
            poster={video.thumbnail_url ?? undefined}
            src={video.video_url}
          />
        )}
      </div>

      {/* Info */}
      <div className="flex flex-wrap items-center gap-4 mb-3">
        <h1 className="text-3xl font-black">{video.title}</h1>
        <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(138,63,252,0.15)', color: 'var(--accent-secondary)', border: '1px solid rgba(138,63,252,0.3)' }}>
          {video.category}
        </span>
      </div>

      <div className="flex gap-6 mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
        {video.rating > 0 && <span>★ {video.rating}</span>}
        <span>{video.release_year}</span>
        {video.username && <span>By {video.username}</span>}
      </div>

      <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>{video.description}</p>

      <CommentSection videoId={video.id} />
    </div>
  );
}

function HLSPlayer({ src, poster }: { src: string; poster: string }) {
  // HLS player uses client-side script; render a placeholder for SSR
  return (
    <>
      <video
        id="hls-video"
        className="w-full"
        controls
        playsInline
        poster={poster}
        data-src={src}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              var v = document.getElementById('hls-video');
              if (!v) return;
              var s = document.createElement('script');
              s.src = 'https://cdn.jsdelivr.net/npm/hls.js@latest';
              s.onload = function() {
                if (Hls.isSupported()) {
                  var hls = new Hls();
                  hls.loadSource(v.dataset.src);
                  hls.attachMedia(v);
                } else if (v.canPlayType('application/vnd.apple.mpegurl')) {
                  v.src = v.dataset.src;
                }
              };
              document.head.appendChild(s);
            })();
          `,
        }}
      />
    </>
  );
}
