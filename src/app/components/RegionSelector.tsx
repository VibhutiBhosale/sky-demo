'use client';
import { useEffect, useState } from 'react';

type Region = { code: string; name: string };

const REGIONS: Region[] = [
  { code: 'MH', name: 'Maharashtra' },
  { code: 'DL', name: 'Delhi' },
];

export default function RegionSelector({ initial }: { initial: string | null }) {
  const [region, setRegion] = useState<string>(initial || '');

  useEffect(() => {
    // hydrate from cookie if not provided
    if (!region) {
      const m = document.cookie.split('; ').find(x => x.startsWith('region='));
      if (m) setRegion(m.split('=')[1]);
    }
  }, []);

  async function change(e: React.ChangeEvent<HTMLSelectElement>) {
    const code = e.target.value;
    setRegion(code);
    // set non-httpOnly cookie for region
    document.cookie = `region=${code};path=/;max-age=31536000`;
    // try to persist to profile if logged in; ignore error
    try {
      await fetch('/api/graphql', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          query: 'mutation($code:String!){ changeRegion(code:$code){ id } }',
          variables: { code }
        })
      });
    } catch {}
    // refresh page to apply SSR filter
    window.location.reload();
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-600">Region</span>
      <select className="border rounded-lg px-2 py-1" value={region} onChange={change}>
        <option value="">Select</option>
        {REGIONS.map(r => <option key={r.code} value={r.code}>{r.name}</option>)}
      </select>
    </div>
  );
}
