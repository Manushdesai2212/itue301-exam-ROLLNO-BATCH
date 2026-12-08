import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setSubmitting(true);
    try {
      const data = await api('/auth/login', { method: 'POST', body: { email, password } });
      login(data.customer, data.token, data.role);
      navigate(data.role === 'customer' ? '/my-parcels' : '/agent');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-layout">
      <section className="hero-copy">
        <div className="eyebrow">Fast · Reliable · Tracked</div>
        <h1>Deliver anywhere,<br /><span>with confidence.</span></h1>
        <p>Book parcels in seconds and keep every delivery moving with live status tracking.</p>
        <div className="hero-stats">
          <div><strong>24/7</strong><span>Booking access</span></div>
          <div><strong>Live</strong><span>Status updates</span></div>
          <div><strong>Secure</strong><span>Delivery network</span></div>
        </div>
      </section>

      <form className="panel auth-card" onSubmit={handleSubmit}>
        <h2>Welcome back</h2>
        <p className="form-subtitle">Sign in to manage your deliveries.</p>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
        {message && <p className="alert error">{message}</p>}
      </form>
    </div>
  );
}
