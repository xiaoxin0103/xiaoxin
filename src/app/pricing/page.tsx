'use client';

import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    price: '$0',
    features: [
      '3 restorations / month',
      'Basic restoration quality',
      'Watermarked HD export',
      'Photos kept for 72 hours',
    ],
    cta: 'Current Plan',
    active: true,
  },
  {
    name: 'Basic',
    price: '$5.99',
    period: '/mo',
    features: [
      '50 restorations / month',
      'Standard restoration quality',
      '2K watermark-free export',
      'Batch of 10 at once',
      'Ad-free experience',
    ],
    cta: 'Upgrade to Basic',
    highlight: true,
  },
  {
    name: 'Pro',
    price: '$12.99',
    period: '/mo',
    features: [
      '200 restorations / month',
      'Premium restoration (colorize + scratch removal)',
      '4K ultra HD export',
      'Batch of 50 at once',
      'Priority processing queue',
    ],
    cta: 'Upgrade to Pro',
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-gray-950">
      <nav className="flex items-center px-6 py-4 border-b border-gray-800">
        <Link href="/" className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          XiaoXin AI
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Choose Your Plan</h2>
        <p className="text-gray-400 mb-12">Secure payment via Paddle · Cancel anytime · 30-day refund</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-6 rounded-xl border text-left ${
                plan.highlight
                  ? 'border-purple-500 bg-purple-500/10 ring-1 ring-purple-500'
                  : 'border-gray-700 bg-gray-800/50'
              }`}
            >
              <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-sm text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-gray-300">
                    ✓ {f}
                  </li>
                ))}
              </ul>
              <button
                disabled={plan.active}
                className={`w-full py-2 rounded-lg text-sm font-medium transition ${
                  plan.active
                    ? 'bg-gray-700 text-gray-500 cursor-default'
                    : plan.highlight
                    ? 'bg-purple-500 hover:bg-purple-600 text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-600 mt-8">
          Payments processed by Paddle (Merchant of Record) — VAT/GST included
        </p>
      </main>
    </div>
  );
}
