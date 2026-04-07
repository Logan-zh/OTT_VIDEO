import Link from 'next/link';
import Image from 'next/image';

interface Livestream {
  id: number;
  title: string;
  thumbnail_url: string;
  username: string;
  viewer_count: number;
  status: string;
}

export default function LivestreamCard({ stream }: { stream: Livestream }) {
  return (
    <Link href={`/live/${stream.id}`} className="block no-underline text-inherit">
      <div className="card cursor-pointer">
        <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
          <Image
            src={stream.thumbnail_url}
            alt={stream.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized
          />
          <div className="absolute top-3 left-3">
            <span className="live-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse inline-block" />
              LIVE
            </span>
          </div>
        </div>
        <div className="p-4">
          <div className="font-bold text-base mb-1 truncate">{stream.title}</div>
          <div className="text-sm flex items-center justify-between" style={{ color: 'var(--text-secondary)' }}>
            <span>{stream.username}</span>
            <span>{stream.viewer_count.toLocaleString()} viewers</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
