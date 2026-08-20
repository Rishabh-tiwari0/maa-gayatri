// Stubbed Prisma replacement to avoid DB connections during deploy/build
// This provides no-op implementations for common methods used in the app
// so the project can build without a real database or @prisma/client.

const makeModel = () => ({
  findUnique: async () => null,
  findMany: async () => [] as any[],
  create: async ({ data }: { data?: any } = {}) => data ?? null,
  update: async ({ data }: { data?: any } = {}) => data ?? null,
  delete: async () => undefined,
  count: async () => 0,
});

// Export as `any` so TypeScript/Next build won't enforce Prisma client types
export const prisma: any = new Proxy(
  {},
  {
    get: () => makeModel(),
  },
);
