'use client';
import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { uploadVideo } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export default function UploadPage() {
  const { state } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Sci-Fi');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!state.loading && !state.user) router.push('/login');
  }, [state]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!videoFile || !state.token) return;
    setLoading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('title', title);
      fd.append('description', description);
      fd.append('category', category);
      fd.append('video', videoFile);
      if (thumbFile) fd.append('thumbnail', thumbFile);
      const video = await uploadVideo(fd, state.token);
      router.push(`/watch/${video.id}`);
    } catch (err: any) {
      setError(err.message || 'Upload failed');
    }
    setLoading(false);
  }

  if (state.loading) return null;

  return (
    <div className="max-w-2xl mx-auto px-5 pt-28 pb-16">
      <h1 className="text-4xl font-black mb-2">Share Your Story</h1>
      <p className="mb-10 text-sm" style={{ color: 'var(--text-secondary)' }}>
        Upload your video to AstraStream.
      </p>

      {error && (
        <div className="mb-6 px-4 py-3 rounded-xl text-sm text-red-400" style={{ background: 'rgba(255,71,87,0.1)', border: '1px solid #ff4757' }}>
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-3xl p-8"
        style={{ background: 'rgba(20,20,24,0.5)', border: '1px solid var(--surface)', backdropFilter: 'blur(10px)' }}
      >
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Title *</label>
          <input className="input" required value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter a catchy title" />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Category</label>
          <select className="input" value={category} onChange={e => setCategory(e.target.value)}>
            {['Sci-Fi', 'Action', 'Nature', 'Drama', 'Documentary', 'Comedy'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Description</label>
          <textarea
            className="input min-h-[100px] resize-y"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="What is this video about?"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <DropZone label="Thumbnail" accept="image/*" file={thumbFile} onChange={setThumbFile} />
          <DropZone label="Video (MP4)*" accept="video/mp4,video/*" file={videoFile} onChange={setVideoFile} required />
        </div>

        <button type="submit" disabled={loading || !videoFile} className="btn-primary justify-center mt-2 disabled:opacity-50">
          {loading ? 'Uploading…' : '⬆ Upload Video'}
        </button>
      </form>
    </div>
  );
}

function DropZone({ label, accept, file, onChange, required }: {
  label: string; accept: string; file: File | null;
  onChange: (f: File) => void; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>{label}</label>
      <label
        className="flex flex-col items-center justify-center h-36 rounded-2xl cursor-pointer transition-all"
        style={{ border: '2px dashed var(--surface)', background: 'var(--bg-secondary)' }}
      >
        <span className="text-2xl mb-1">{file ? '✓' : '+'}</span>
        <span className="text-xs text-center px-2" style={{ color: 'var(--text-secondary)' }}>
          {file ? file.name : `Select ${label}`}
        </span>
        <input
          type="file"
          className="hidden"
          accept={accept}
          required={required}
          onChange={e => e.target.files?.[0] && onChange(e.target.files[0])}
        />
      </label>
    </div>
  );
}
