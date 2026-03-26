import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-8" style={{ minHeight: '80vh' }}>
      <aside className="glass-panel" style={{ width: '250px', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: '3px solid var(--danger)' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--danger)' }}>Admin Panel</h2>
        <Link href="/admin" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s', background: 'rgba(239, 68, 68, 0.1)' }}>
          Overview
        </Link>
        <Link href="/admin/users" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s' }}>
          Manage Users
        </Link>
        <Link href="/admin/draws" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s' }}>
          Draw Execution
        </Link>
        <Link href="/admin/charities" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s' }}>
          Manage Charities
        </Link>
        <Link href="/admin/verification" className="font-semibold" style={{ padding: '0.75rem', borderRadius: '8px', transition: 'background 0.2s' }}>
          Verify Winners
        </Link>
      </aside>
      
      <main style={{ flex: 1, padding: '2rem 0' }}>
        {children}
      </main>
    </div>
  );
}
