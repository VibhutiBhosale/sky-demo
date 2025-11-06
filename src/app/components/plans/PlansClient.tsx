'use client';
import { observer } from 'mobx-react-lite';
import { uiStore } from '@/stores/ui.store';
import { useState } from 'react';

type Plan = { slug: string; name: string; type: 'PREPAID'|'POSTPAID'; price: number; dataGb: number; benefits: string[] };

function formatPrice(p: number) { return `₹${(p/100).toFixed(0)}`; }

const PlansClient = observer(({ initialPlans }: { initialPlans: Plan[] }) => {
  const [plans] = useState<Plan[]>(initialPlans);
  const sorted = [...plans].sort((a,b) => {
    switch (uiStore.sort) {
      case 'PRICE_ASC': return a.price - b.price;
      case 'PRICE_DESC': return b.price - a.price;
      case 'DATA_ASC': return a.dataGb - b.dataGb;
      case 'DATA_DESC': return b.dataGb - a.dataGb;
    }
  });

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <label className="text-sm text-slate-600">Sort by</label>
        <select
          className="border rounded-lg px-3 py-2"
          value={uiStore.sort}
          onChange={e => uiStore.setSort(e.target.value as any)}
        >
          <option value="PRICE_ASC">Price: Low → High</option>
          <option value="PRICE_DESC">Price: High → Low</option>
          <option value="DATA_ASC">Data: Low → High</option>
          <option value="DATA_DESC">Data: High → Low</option>
        </select>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map(p => (
          <a key={p.slug} href={`/plans/${p.slug}`} className="card p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <span className="badge">{p.type}</span>
            </div>
            <div className="text-3xl font-bold mb-1">{formatPrice(p.price)}/mo</div>
            <div className="text-slate-600">{p.dataGb} GB data</div>
            <ul className="mt-3 text-sm text-slate-600 list-disc ml-5">
              {p.benefits.slice(0,3).map(b => <li key={b}>{b}</li>)}
            </ul>
          </a>
        ))}
      </div>
    </div>
  );
});

export default PlansClient;
