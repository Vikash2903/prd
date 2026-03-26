import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-8" style={{ minHeight: '80vh' }}>
      <aside className="glass-panel" style={{ width: '250px', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary)' }}>My Dashboard</h2>
        <Link href="/dashboard" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s', background: 'rgba(255,255,255,0.05)' }}>
          Overview
        </Link>
        <Link href="/dashboard/scores" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s' }}>
          My Scores
        </Link>
        <Link href="/dashboard/charity" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s' }}>
          Charity Settings
        </Link>
        <Link href="/dashboard/draws" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s' }}>
          Draws & Prizes
        </Link>
        <div style={{ flexGrow: 1 }}></div>
        <button className="btn btn-outline" style={{ marginTop: 'auto', width: '100%' }}>
          Sign Out
        </button>
      </aside>
      
      <main style={{ flex: 1, padding: '2rem 0' }}>
        {children}
      </main>
    </div>
  );
}
