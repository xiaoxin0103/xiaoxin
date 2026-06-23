'use client';

import { useState, useEffect } from 'react';
import { getLoginUrl, getSession, logout, User } from '@/lib/auth';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const session = getSession();
    if (session) setUser(session.user);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          XiaoXin AI
        </h1>
        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <img src={user.avatar_url} alt="" className="w-8 h-8 rounded-full" />
              <span className="text-gray-300">{user.name || user.login}</span>
              <button
                onClick={logout}
                className="text-sm text-gray-400 hover:text-white transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <a
              href={getLoginUrl()}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition text-sm font-medium"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              Sign in with GitHub
            </a>
          )}
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <h2 className="text-5xl font-bold mb-6 leading-tight">
          Bring Your
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> Old Photos </span>
          Back to Life
        </h2>
        <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
          AI-powered restoration: remove scratches, noise & fading. Upscale to 4K. Start with 3 free restorations — no app download needed.
        </p>
        {user ? (
          <a
            href="/dashboard"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-lg font-semibold hover:opacity-90 transition"
          >
            Go to Dashboard
          </a>
        ) : (
          <a
            href={getLoginUrl()}
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-lg font-semibold hover:opacity-90 transition"
          >
            Get Started Free
          </a>
        )}

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {[
            { title: 'AI Restoration', desc: 'Remove scratches, noise, and fading with one click' },
            { title: '4K Upscaling', desc: 'High-resolution output perfect for printing and framing' },
            { title: 'Batch Processing', desc: 'Upload multiple photos at once — Pro exclusive' },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-xl bg-gray-800/50 border border-gray-700">
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
