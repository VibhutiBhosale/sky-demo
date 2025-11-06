import { createYoga } from 'graphql-yoga';
import { NextRequest } from 'next/server';
import { schema } from '@/graphql/schema';
import { getPrisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

const yoga = createYoga<{
  req: NextRequest
}>({
  schema,
  context: async ({ request }) => {
    const prisma = getPrisma();
    const user = await getUserFromRequest(request);
    return { prisma, user };
  },
  graphqlEndpoint: '/api/graphql',
});

export { yoga as GET, yoga as POST };
