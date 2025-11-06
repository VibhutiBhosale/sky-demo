'use client';
import { useState } from 'react';

export default function LoginForm() {
  const [email, setEmail] = useState('demo@sky.local');
  const [password, setPassword] = useState('demo1234');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|undefined>(undefined);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(undefined);
    try {
      const res = await fetch('/api/graphql', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          query: 'mutation($input:LoginInput!){ login(input:$input){ token user{ email } } }',
          variables: { input: { email, password } }
        })
      });
      const json = await res.json();
      if (json.errors) throw new Error(json.errors[0].message);
      // On success server sets cookie via Yoga response headers; fallback to reload
      window.location.href = '/account/dashboard';
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally { setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm mb-1">Email</label>
        <input className="w-full border rounded-lg px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm mb-1">Password</label>
        <input type="password" className="w-full border rounded-lg px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} />
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <button disabled={loading} className="btn-primary">{loading ? 'Signing in...' : 'Sign in'}</button>
    </form>
  );
}
