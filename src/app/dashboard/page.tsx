import styles from '../page.module.css';
import { CreditCard, Trophy, Target } from 'lucide-react';

export default function DashboardOverview() {
  return (
    <div className="flex-col gap-8 animate-fade-in">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Welcome Back, Champion.</h1>
      
      <div className={styles.statsGrid} style={{ marginTop: '0' }}>
        <div className={styles.statCard}>
          <CreditCard size={32} className="text-primary mb-2 mx-auto" />
          <div className={styles.statNumber} style={{ fontSize: '2rem' }}>Active</div>
          <div className={styles.statLabel}>Subscription</div>
        </div>
        <div className={styles.statCard}>
          <Target size={32} className="text-accent mb-2 mx-auto" />
          <div className={styles.statNumber} style={{ fontSize: '2rem' }}>$45.00</div>
          <div className={styles.statLabel}>Donated to "Children's Health"</div>
        </div>
        <div className={styles.statCard}>
          <Trophy size={32} className="text-warning mb-2 mx-auto" />
          <div className={styles.statNumber} style={{ fontSize: '2rem' }}>2</div>
          <div className={styles.statLabel}>Upcoming Draws entered</div>
        </div>
      </div>

      <div className="card mt-8">
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Enter Latest Score</h3>
        <p style={{ color: '#8c909e', marginBottom: '1.5rem' }}>
          Your latest 5 scores determine your draw numbers. Scores are in Stableford format (1 - 45).
        </p>
        <form className="flex gap-4">
          <input type="number" min="1" max="45" placeholder="Score (1-45)" className="input" style={{ flex: 1 }} required />
          <input type="date" className="input" style={{ flex: 1 }} required />
          <button type="submit" className="btn btn-primary" style={{ flex: 'none', padding: '0 2rem' }}>Submit Score</button>
        </form>
      </div>

      <div className="card mt-8">
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>My Recent Scores</h3>
        <ul className="flex-col gap-2" style={{ listStyle: 'none', padding: 0 }}>
          {[
            { score: 36, date: 'Mar 15, 2026' },
            { score: 32, date: 'Mar 01, 2026' },
            { score: 41, date: 'Feb 15, 2026' },
            { score: 28, date: 'Feb 01, 2026' },
            { score: 34, date: 'Jan 15, 2026' },
          ].map((s, i) => (
            <li key={i} className="flex items-center justify-between" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <span className="font-bold text-primary" style={{ fontSize: '1.25rem' }}>{s.score} pts</span>
              <span style={{ color: '#8c909e' }}>{s.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
