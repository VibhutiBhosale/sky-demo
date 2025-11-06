import { gql } from '@/lib/ssr-fetch';

const PlansQuery = `
  query Plans($filter: PlanFilter, $sort: SortKey) {
    plans(filter: $filter, sort: $sort) { slug name type price dataGb benefits { ... on String } }
  }
`;

export default async function PlansPage() {
  // Region pulled from cookie (persist selection), default from user profile if logged in
  const regionCode = /* read cookie server-side */;
  const data = await gql<{ plans: any[] }>(PlansQuery, { filter: { regionCode }, sort: "PRICE_ASC" });

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-semibold mb-4">Plans</h1>
      {/* Filters/Sort controls are client components w/ MobX */}
      <PlansClient initialPlans={data.plans}/>
    </div>
  );
}
