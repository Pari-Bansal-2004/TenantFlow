"use server";

import { prisma } from "@/lib/prisma";

export async function globalSearch(query: string) {
  if (!query.trim()) {
    return {
      tenants: [],
      providers: [],
      admins: [],
    };
  }

  const [tenants, providers, admins] = await Promise.all([
    prisma.tenant.findMany({
      where: {
        OR: [
          {
            tenantName: {
              contains: query,
            },
          },
          {
            username: {
              contains: query,
            },
          },
        ],
      },
      select:{
        id: true,
        tenantName: true,
        username: true,
      },
      take: 5,
    }),

    prisma.provider.findMany({
      where: {
        providerName: {
          contains: query,
        },
      },
      select:{
        id: true,
        providerName: true,
      },
      take: 5,
    }),

    prisma.admin.findMany({
      where: {
        OR: [
          {
            name: {
              contains: query,
            },
          },
          {
            username: {
              contains: query,
            },
          },
        ],
      },
      select:{
        id: true,
        name: true,
        username: true,
             },
      take: 5,
    }),
  ]);

  return {
    tenants,
    providers,
    admins,
  };
}