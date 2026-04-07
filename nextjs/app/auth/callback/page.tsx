'use client';
import { Suspense } from 'react';
import { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getMe } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

function CallbackHandler() {
  const params = useSearchParams();
  const { login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const token = params.get('token');
    if (!token) { router.push('/login'); return; }
    getMe(token)
      .then((user) => { login(token, user); router.push('/'); })
      .catch(() => router.push('/login'));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p style={{ color: 'var(--text-secondary)' }}>Signing you in…</p>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p style={{ color: 'var(--text-secondary)' }}>Loading…</p></div>}>
      <CallbackHandler />
    </Suspense>
  );
}

