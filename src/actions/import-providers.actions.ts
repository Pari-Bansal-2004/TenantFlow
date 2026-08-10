"use server"

import { prisma } from "@/lib/prisma";
import { createNotification } from "./notifications.actions";

export async function validateProviderNames(providerNames: string[]){
    const existingProviders = await prisma.provider.findMany({
        where: {
            providerName: {
                in: providerNames,
            },
        },
        select: {
            providerName : true,
        },
    });
    return existingProviders.map(provider => provider.providerName.toLowerCase());
}

export async function bulkImportProviders(data: any[]) {
  try {
    const providers = data.map((provider) => ({
      providerName: String(provider.providerName).trim(),

      website:
        provider.website &&
        String(provider.website).trim() !== ""
          ? String(provider.website).trim()
          : null,

      description:
        provider.description &&
        String(provider.description).trim() !== ""
          ? String(provider.description).trim()
          : null,

      isActive: Boolean(provider.isActive),
    }));

    const CHUNK_SIZE = 500;

    for (let i = 0; i < providers.length; i += CHUNK_SIZE) {
      const chunk = providers.slice(i, i + CHUNK_SIZE);

      await prisma.provider.createMany({
        data: chunk,
        skipDuplicates: true,
      });
    }

    await createNotification(
      "Bulk Provider Import",
      `${providers.length} providers imported successfully!`
    );

    return {
      success: true,
      imported: providers.length,
      failed: 0,
      message: "Bulk provider import completed successfully!",
    };
  } catch (error) {
    console.error("Bulk Provider Import Error:", error);

    return {
      success: false,
      imported: 0,
      failed: data.length,
      message: "Bulk Provider Import failed!",
    };
  }
}