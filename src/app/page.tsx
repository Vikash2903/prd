import Link from 'next/link';
import styles from './page.module.css';
import { ArrowRight, Heart, Trophy, CreditCard } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-col gap-8 w-full">
      <section className={styles.hero}>
        <div className={styles.heroBackground} />
        <h1 className={styles.title}>
          Play With Purpose. <br />
          <span>Win For Good.</span>
        </h1>
        <p className={styles.subtitle}>
          The premier platform that turns your latest golf scores into a force for good. 
          Support your favorite charities and compete in monthly draw-based prize pools.
        </p>
        <div className="flex gap-4">
          <Link href="/auth/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Get Started
            <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
          </Link>
          <Link href="/about" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Learn More
          </Link>
        </div>
        
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <Heart size={40} className="text-accent mb-4 mx-auto" />
            <div className={styles.statNumber}>10%+</div>
            <div className={styles.statLabel}>Of Every Subscription Donated</div>
          </div>
          <div className={styles.statCard}>
            <Trophy size={40} className="text-primary mb-4 mx-auto" />
            <div className={styles.statNumber}>$50k</div>
            <div className={styles.statLabel}>Monthly Prize Pool</div>
          </div>
          <div className={styles.statCard}>
            <CreditCard size={40} className="text-foreground mb-4 mx-auto" />
            <div className={styles.statNumber}>5</div>
            <div className={styles.statLabel}>Scores Tracked Maximum</div>
          </div>
        </div>
      </section>

      <section className="container text-center mt-8 mb-8" style={{ padding: '4rem 1rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>How It Works</h2>
        <div className="flex gap-8 justify-center" style={{ flexWrap: 'wrap' }}>
          {[
            { step: '1', title: 'Subscribe & Select Charity', desc: 'Pick your plan and a charity. A minimum of 10% automatically goes to them.' },
            { step: '2', title: 'Enter Your Scores', desc: 'Track your last 5 Stableford scores. The system maintains a rolling history automatically.' },
            { step: '3', title: 'Monthly Draw', desc: 'Every month, 5 numbers are drawn. Match 3, 4, or 5 to take home a share of the prize pool.' },
          ].map((item) => (
            <div key={item.step} className="card" style={{ flex: '1 1 300px', textAlign: 'left' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem' }}>
                {item.step}.
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ color: '#8c909e' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
