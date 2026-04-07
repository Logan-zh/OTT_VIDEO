import { getLivestream } from '@/lib/api';
import { notFound } from 'next/navigation';

export default async function LivePage({ params }: { params: { id: string } }) {
  const stream = await getLivestream(Number(params.id)).catch(() => null);
  if (!stream) notFound();

  return (
    <div className="max-w-5xl mx-auto px-5 pt-28 pb-16">
      {/* Live Player */}
      <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] mb-8 relative">
        <video
          id="live-player"
          className="w-full"
          controls
          playsInline
          autoPlay
          muted
          data-src={stream.stream_url}
        />
        <div className="absolute top-4 left-4 flex gap-3">
          <span className="live-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse inline-block" /> LIVE
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/60 text-white">
            {stream.viewer_count?.toLocaleString()} viewers
          </span>
        </div>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              var v = document.getElementById('live-player');
              if (!v) return;
              var s = document.createElement('script');
              s.src = 'https://cdn.jsdelivr.net/npm/hls.js@latest';
              s.onload = function() {
                if (Hls.isSupported()) {
                  var hls = new Hls({ liveSyncDurationCount: 3 });
                  hls.loadSource(v.dataset.src);
                  hls.attachMedia(v);
                  hls.on(Hls.Events.MANIFEST_PARSED, function() { v.play(); });
                } else if (v.canPlayType('application/vnd.apple.mpegurl')) {
                  v.src = v.dataset.src;
                  v.play();
                }
              };
              document.head.appendChild(s);
            })();
          `,
        }}
      />

      <div className="mb-3">
        <span className="live-badge mr-3">LIVE</span>
        <span className="text-2xl font-black">{stream.title}</span>
      </div>

      <div className="flex gap-4 text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
        <span>{stream.username}</span>
        <span>·</span>
        <span>{stream.viewer_count?.toLocaleString()} watching</span>
      </div>

      <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{stream.description}</p>
    </div>
  );
}
