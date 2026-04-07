'use client';
import { useEffect, useState, FormEvent } from 'react';
import { getComments, postComment } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';

interface Comment {
  id: number;
  username: string;
  content: string;
  created_at: string;
}

export default function CommentSection({ videoId }: { videoId: number }) {
  const { state } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getComments(videoId).then(setComments).catch(() => {});
  }, [videoId]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() || !state.token) return;
    setLoading(true);
    try {
      const comment = await postComment(videoId, text.trim(), state.token);
      setComments([comment, ...comments]);
      setText('');
    } catch (_) {}
    setLoading(false);
  }

  return (
    <div className="mt-10">
      <h3 className="text-xl font-bold mb-6">{comments.length} Comments</h3>

      {state.user ? (
        <form onSubmit={handleSubmit} className="mb-8 flex gap-3">
          <input
            className="input flex-1"
            placeholder="Add a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading || !text.trim()}
            className="btn-primary disabled:opacity-50"
          >
            Post
          </button>
        </form>
      ) : (
        <p className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <Link href="/login" className="text-accent-light hover:underline">Sign in</Link> to leave a comment.
        </p>
      )}

      <div className="flex flex-col gap-4">
        {comments.map((c) => (
          <div key={c.id} className="rounded-xl p-4" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--surface)' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold bg-accent">
                {c.username[0].toUpperCase()}
              </div>
              <span className="font-semibold text-sm">{c.username}</span>
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {new Date(c.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{c.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
