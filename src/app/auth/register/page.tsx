import Link from 'next/link';

export default function Register() {
  return (
    <div className="flex justify-center items-center" style={{ minHeight: '60vh' }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '3rem' }}>
        <h1 className="text-center" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Join Fairway Gives</h1>
        <p className="text-center" style={{ color: '#8c909e', marginBottom: '2rem' }}>Subscribe. Play. Donate. Win.</p>
        
        <form className="flex-col gap-4">
          <input type="text" placeholder="Full Name" className="input" required />
          <input type="email" placeholder="Email Address" className="input" required />
          <input type="password" placeholder="Password" className="input" required />
          
          <div style={{ marginTop: '1rem' }}>
            <label style={{ color: '#8c909e', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Select Subscription</label>
            <select className="input" required defaultValue="monthly">
              <option value="monthly">Monthly Plan ($25/mo)</option>
              <option value="yearly">Yearly Plan ($250/yr - Save $50)</option>
            </select>
          </div>

          <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
            <label style={{ color: '#8c909e', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Choose Your Charity (Min 10%)</label>
            <select className="input" required defaultValue="">
              <option value="" disabled>Select a charity to support...</option>
              <option value="1">Children's Health Foundation</option>
              <option value="2">Global Wildlife Trust</option>
              <option value="3">Veterans Support Fund</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>Proceed to Payment</button>
        </form>

        <p className="text-center mt-4" style={{ color: '#8c909e', fontSize: '0.9rem' }}>
          Already have an account? <Link href="/auth/login" className="text-primary font-bold">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
