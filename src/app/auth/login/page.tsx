import Link from 'next/link';

export default function Login() {
  return (
    <div className="flex justify-center items-center" style={{ minHeight: '60vh' }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '3rem' }}>
        <h1 className="text-center" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome Back</h1>
        <p className="text-center" style={{ color: '#8c909e', marginBottom: '2rem' }}>Sign in to manage your scores and draws.</p>
        
        <form className="flex-col gap-4">
          <input type="email" placeholder="Email Address" className="input" required />
          <input type="password" placeholder="Password" className="input" required />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.2rem', marginTop: '1rem' }}>Enter Platform</button>
        </form>

        <p className="text-center mt-6" style={{ color: '#8c909e', fontSize: '0.9rem' }}>
          Don't have an account? <Link href="/auth/register" className="text-primary font-bold">Subscribe</Link>
        </p>
      </div>
    </div>
  );
}
