import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'XiaoXin AI - AI Old Photo Restoration',
  description: 'Restore old photos with AI. Remove scratches, noise, and fading. Free 3 photos per month.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-950 text-white">{children}</body>
    </html>
  );
}
