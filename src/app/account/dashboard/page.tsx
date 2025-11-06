import { serverQuery } from '../../../../lib/ssr-fetch';
import { ME_QUERY } from '@/graphql/queries';
import Link from 'next/link';

export default async function DashboardPage() {
  const data = await serverQuery(ME_QUERY, {});
  const me = data?.me;
  if (!me) {
    return (
      <div className="max-w-md mx-auto card p-6">
        <div className="text-lg mb-3">Please log in to view your account.</div>
        <Link href="/account/login" className="btn-primary">Go to login</Link>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Welcome, {me.email}</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold mb-2">Current plan</h2>
          {me.plan ? (
            <div>
              <div className="font-semibold">{me.plan.name}</div>
              <div className="text-slate-600">{me.plan.dataGb} GB • ₹{(me.plan.price/100).toFixed(0)}/mo</div>
            </div>
          ) : <div className="text-slate-600">No plan selected yet.</div>}
        </div>
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-2">Region</h2>
          <div className="text-slate-600">{me.region?.name ?? 'Not set'}</div>
        </div>
      </div>
    </div>
  );
}
