"use server";

import { prisma } from "@/lib/prisma";
import {
  providerSchema,
  ProviderFormData,
} from "@/lib/validations/provider.schema";
import { createNotification } from "./notifications.actions";

export async function createProvider(data: ProviderFormData) {
  try {
    const validatedData = providerSchema.parse(data);

    const provider = await prisma.provider.create({
      data: {
        providerName: validatedData.providerName,
        website: validatedData.website || null,
        description: validatedData.description || null,
        isActive: validatedData.isActive,
      },
    });
    await createNotification(
      "Provider Created",
      `Provider ${provider.providerName} has been created Sucessfully.`
    );

    return {
      success: true,
      provider,
    };
  } catch (error) {
    console.error("Create Provider Error:", error);

    return {
      success: false,
      message: "Failed to create provider.",
    };
  }
}

export async function updateProvider(id: number, data: ProviderFormData) {
  try {
    const validatedData = providerSchema.parse(data);

    const provider =await prisma.provider.update({
      where: {
        id,
      },
      data: {
        providerName: validatedData.providerName,
        website: validatedData.website || null,
        description: validatedData.description || null,
        isActive: validatedData.isActive,
      },
    });
    await createNotification(
      "Provider Updated",
      `Provider ${provider.providerName} has been updated Sucessfully.`
    );

    return {
      success: true,
    };
  } catch (error) {
    console.error("Update Provider Error:", error);

    return {
      success: false,
      message: "Failed to update provider.",
    };
  }
}

export async function deleteProvider(id: number) {
  try {
    const tenantCount = await prisma.tenant.count({
      where: {
        providerId: id,
      },
    });

    if (tenantCount > 0) {
      return {
        success: false,
        message:
          "This provider cannot be deleted because it is assigned to one or more tenants.",
      };
    }
    const provider = await prisma.provider.findUnique({
      where:{
        id,
      },
    });
    if(!provider){
      return{
        success:false,
        message:"Provider not found.",
      };
    }
    const providerName = provider.providerName;

    await prisma.provider.delete({
      where: {
        id,
      },
    });
    await createNotification(
      "Provider Deleted",
      `Provider ${providerName} has been deleted Sucessfully.`
    );

    return {
      success: true,
    };
  } catch (error) {
    console.error("Delete Provider Error:", error);

    return {
      success: false,
      message: "Failed to delete provider.",
    };
  }
}