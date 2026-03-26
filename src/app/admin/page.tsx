import styles from '../page.module.css';
import { Users, Droplets, Target, Gift } from 'lucide-react';

export default function AdminOverview() {
  return (
    <div className="flex-col gap-8 animate-fade-in">
      <h1 className="text-danger" style={{ fontSize: '2.5rem', mb: '2rem' }}>Platform Control Center</h1>
      
      <div className={styles.statsGrid} style={{ marginTop: '0', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className={styles.statCard}>
          <Users size={32} className="text-primary mb-2 mx-auto" />
          <div className={styles.statNumber} style={{ fontSize: '2rem' }}>1,204</div>
          <div className={styles.statLabel}>Active Subs</div>
        </div>
        <div className={styles.statCard}>
          <Droplets size={32} className="text-accent mb-2 mx-auto" />
          <div className={styles.statNumber} style={{ fontSize: '2rem' }}>$15,400</div>
          <div className={styles.statLabel}>Charity Pool</div>
        </div>
        <div className={styles.statCard}>
          <Gift size={32} className="text-warning mb-2 mx-auto" />
          <div className={styles.statNumber} style={{ fontSize: '2rem' }}>$42,100</div>
          <div className={styles.statLabel}>Next Prize Pool</div>
        </div>
        <div className={styles.statCard} style={{ borderColor: 'var(--danger)' }}>
          <Target size={32} className="text-danger mb-2 mx-auto" />
          <div className={styles.statNumber} style={{ fontSize: '2rem' }}>5</div>
          <div className={styles.statLabel}>Pending Verifications</div>
        </div>
      </div>

      <div className="flex gap-8 mt-8">
        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Next Draw Execution</h3>
          <p style={{ color: '#8c909e', marginBottom: '1.5rem' }}>
            The monthly draw is scheduled for April 1st, 2026. You can run simulations to verify algorithmic integrity before officially publishing numbers.
          </p>
          <div className="flex gap-4">
            <button className="btn btn-secondary" style={{ flex: 1 }}>Run Logic Simulation</button>
            <button className="btn btn-danger" style={{ flex: 1, backgroundColor: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)' }}>Publish Official Draw</button>
          </div>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Pending Winner Verifications</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li className="flex justify-between p-2" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <span>User #893 - 4 Matches</span>
              <a href="#" className="font-bold text-accent">Review Proof</a>
            </li>
            <li className="flex justify-between p-2" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <span>User #21 - 5 Matches (JACKPOT)</span>
              <a href="#" className="font-bold text-accent">Review Proof</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
