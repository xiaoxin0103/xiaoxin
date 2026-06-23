'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession, logout, User } from '@/lib/auth';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push('/');
      return;
    }
    setUser(session.user);
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <h1
          className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer"
          onClick={() => router.push('/')}
        >
          XiaoXin AI
        </h1>
        <div className="flex items-center gap-4">
          <a href="/pricing" className="text-sm text-gray-400 hover:text-white">Upgrade</a>
          <div className="flex items-center gap-2">
            <img src={user?.avatar_url} alt="" className="w-7 h-7 rounded-full" />
            <span className="text-sm text-gray-300">{user?.name || user?.login}</span>
          </div>
          <button onClick={logout} className="text-sm text-gray-400 hover:text-white">
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>

        <div className="border-2 border-dashed border-gray-700 rounded-2xl p-12 text-center hover:border-purple-500 transition cursor-pointer">
          <p className="text-4xl mb-4">📸</p>
          <p className="text-lg text-gray-300 mb-2">Drag & drop photos here, or click to upload</p>
          <p className="text-sm text-gray-500">Supports JPG / PNG / WebP, up to 10MB each</p>
          <p className="text-sm text-purple-400 mt-3">Free quota: 3 photos / month</p>
        </div>

        <div className="mt-8 p-6 rounded-xl bg-gray-800/50 border border-gray-700">
          <h3 className="font-semibold mb-3">Monthly Usage</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full w-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
            </div>
            <span className="text-sm text-gray-400">0 / 3</span>
          </div>
        </div>
      </main>
    </div>
  );
}
