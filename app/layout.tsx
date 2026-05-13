import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Planora – AI Travel Planning',
  description: 'Plan your dream trips with AI-powered itineraries, destination discovery, and smart budget tracking.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
