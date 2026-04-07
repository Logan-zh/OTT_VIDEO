import Link from 'next/link';
import Image from 'next/image';

interface Video {
  id: number;
  title: string;
  thumbnail_url: string;
  category: string;
  rating: number;
  release_year: number;
}

export default function VideoCard({ video }: { video: Video }) {
  return (
    <Link href={`/watch/${video.id}`} className="block no-underline text-inherit">
      <div className="card cursor-pointer">
        <div className="relative w-full" style={{ aspectRatio: '16/9', background: '#1a1a1f' }}>
          {video.thumbnail_url ? (
            <Image
              src={video.thumbnail_url}
              alt={video.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              unoptimized
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center" style={{ color: 'var(--text-secondary)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="font-bold text-base mb-2 truncate">{video.title}</div>
          <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            <span>{video.release_year}</span> · <span>{video.category}</span>
            {video.rating > 0 && (
              <span className="ml-1" style={{ color: 'var(--accent-secondary)' }}> ★ {video.rating}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
