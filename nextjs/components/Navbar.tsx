'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

export default function Navbar() {
  const { state, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push('/');
  }

  return (
    <nav
      className="fixed top-0 w-full h-20 flex items-center justify-between px-[5%] z-50"
      style={{ background: 'var(--glass)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--surface)' }}
    >
      <Link href="/" className="text-3xl font-black tracking-tight bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
        ASTRA
      </Link>

      <div className="hidden md:flex gap-8">
        <Link href="/" className="text-[var(--text-secondary)] hover:text-white font-medium transition-colors">Home</Link>
        <Link href="/live" className="text-[var(--text-secondary)] hover:text-white font-medium transition-colors">Live</Link>
        <Link href="/videos" className="text-[var(--text-secondary)] hover:text-white font-medium transition-colors">Videos</Link>
      </div>

      <div className="flex items-center gap-3">
        {state.loading ? null : state.user ? (
          <>
            <Link href="/upload" className="btn-primary text-sm px-4 py-2">Upload</Link>
            <button
              onClick={handleLogout}
              className="text-[var(--text-secondary)] hover:text-white text-sm font-medium transition-colors px-3"
            >
              {state.user.username} · Sign Out
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-[var(--text-secondary)] hover:text-white text-sm font-medium transition-colors px-3">Sign In</Link>
            <Link href="/register" className="btn-primary text-sm px-4 py-2">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
