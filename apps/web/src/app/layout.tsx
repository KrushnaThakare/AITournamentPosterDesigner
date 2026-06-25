import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Tournament Media Studio',
  description: 'The Canva of Sports Tournaments — AI-powered branding and social media automation',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen mesh-bg">
        {children}
      </body>
    </html>
  );
}
