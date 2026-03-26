import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Fairway Gives | Premium Golf Charity Platform',
  description: 'Enter scores, support charities, and win monthly prize pools designed exclusively for golf enthusiasts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="flex items-center justify-between container mt-4 mb-8 glass-panel" style={{ padding: '1rem 2rem' }}>
          <Link href="/" className="font-bold text-primary" style={{ fontSize: '1.25rem' }}>
            Fairway Gives
          </Link>
          <div className="flex gap-4 items-center">
            <Link href="/charities" className="font-semibold" style={{ color: 'var(--foreground)' }}>
              Charities
            </Link>
            <Link href="/draws" className="font-semibold" style={{ color: 'var(--foreground)' }}>
              Draw Mechanics
            </Link>
            <Link href="/auth/login" className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>
              Sign In
            </Link>
            <Link href="/auth/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>
              Subscribe
            </Link>
          </div>
        </nav>
        
        <main className="container flex-col gap-8 animate-fade-in">
          {children}
        </main>
        
        <footer className="container mt-8 text-center" style={{ borderTop: '1px solid var(--border-color)', padding: '2rem 0', color: '#6b7280' }}>
          <p>© {new Date().getFullYear()} Fairway Gives by Digital Heroes. Sample MVP App.</p>
        </footer>
      </body>
    </html>
  );
}
