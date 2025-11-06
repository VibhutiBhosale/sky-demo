import { print } from 'graphql';
import { headers, cookies } from 'next/headers';

import { DocumentNode } from 'graphql';

export async function gql<T>(query: string | DocumentNode, variables?: Record<string, any>): Promise<T> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/graphql`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: headers().get('cookie') ?? '' },
    body: JSON.stringify({ query: typeof query === 'string' ? query : print(query), variables }),
    cache: 'no-store' // or 'force-cache' with proper revalidation strategies
  });
  return res.json().then(r => r.data);
}
