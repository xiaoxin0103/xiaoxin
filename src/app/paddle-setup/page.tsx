'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { loadPaddleScript, openPaddleCheckout, PADDLE_PRICES } from '@/lib/paddle';
import { getSession, User } from '@/lib/auth';

export default function PaddleSetup() {
  const [user, setUser] = useState<User | null>(null);
  const [paddleReady, setPaddleReady] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState('');

  useEffect(() => {
    const session = getSession();
    if (session) setUser(session.user);
    loadPaddleScript().then(() => setPaddleReady(true));
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <p className="text-gray-400">Please <Link href="/" className="text-purple-400">sign in</Link> first</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <nav className="flex items-center px-6 py-4 border-b border-gray-800">
        <Link href="/dashboard" className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          XiaoXin AI
        </Link>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">Upgrade Your Plan</h2>

        <div className="space-y-4">
          {Object.entries(PADDLE_PRICES).map(([key, price]) => (
            <div
              key={key}
              onClick={() => setSelectedPrice(key)}
              className={`p-4 rounded-xl border cursor-pointer transition ${
                selectedPrice === key
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{price.name}</h3>
                  <p className="text-sm text-gray-400">{price.interval === 'month' ? 'Monthly' : 'Annual'} billing</p>
                </div>
                <span className="text-xl font-bold">{price.amount}</span>
              </div>
            </div>
          ))}
        </div>

        <button
          disabled={!selectedPrice || !paddleReady}
          onClick={() => {
            const price = PADDLE_PRICES[selectedPrice];
            if (price) openPaddleCheckout(price.priceId, user.email || user.login);
          }}
          className="w-full mt-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition"
        >
          {paddleReady ? 'Proceed to Payment' : 'Loading payment...'}
        </button>

        <p className="text-xs text-gray-600 mt-4 text-center">
          Powered by Paddle · Credit card & PayPal accepted · Cancel anytime
        </p>
      </main>
    </div>
  );
}
