'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { exchangeCodeForToken, getUserInfo, saveSession } from '@/lib/auth';

function CallbackHandler() {
  const router = useRouter();
  const params = useSearchParams();
  const [status, setStatus] = useState('Signing in...');

  useEffect(() => {
    const code = params.get('code');
    if (!code) {
      setStatus('Login failed: missing authorization code');
      setTimeout(() => router.push('/'), 2000);
      return;
    }

    (async () => {
      setStatus('Verifying identity...');
      const token = await exchangeCodeForToken(code);
      if (!token) {
        setStatus('Login failed: token exchange error');
        setTimeout(() => router.push('/'), 2000);
        return;
      }

      setStatus('Fetching profile...');
      const user = await getUserInfo(token);
      if (!user) {
        setStatus('Login failed: unable to fetch user info');
        setTimeout(() => router.push('/'), 2000);
        return;
      }

      saveSession(token, user);
      setStatus('Signed in!');
      setTimeout(() => router.push('/dashboard'), 500);
    })();
  }, [params, router]);

  return (
    <div className="text-center">
      <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-gray-400">{status}</p>
    </div>
  );
}

export default function Callback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <Suspense fallback={
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading...</p>
        </div>
      }>
        <CallbackHandler />
      </Suspense>
    </div>
  );
}
