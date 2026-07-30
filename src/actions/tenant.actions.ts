"use server";

import { prisma } from "@/lib/prisma";
import { tenantSchema } from "@/lib/validations/tenant-schema";
import type { TenantFormData } from "@/lib/validations/tenant-schema";
import bcrypt from "bcryptjs";
import { createNotification } from "./notifications.actions";

export async function createTenant(data: TenantFormData) {
  try {
    const validatedData = tenantSchema.parse(data);

    const existingTenant = await prisma.tenant.findUnique({
      where: {
        username: validatedData.username,
      },
    });

    if (existingTenant) {
      return {
        success: false,
        message: "Username already exists.",
      };
    }

    const hashedPassword = await bcrypt.hash(
      validatedData.password,
      10
    );

    const tenant = await prisma.tenant.create({
      data: {
        tenantName: validatedData.tenantName,
        username: validatedData.username,
        password: hashedPassword,

        tenantDomain:
          validatedData.tenantDomain || null,

        assignedUser:
          validatedData.assignedUser || null,

        tenantBuyDate: validatedData.tenantBuyDate
          ? new Date(validatedData.tenantBuyDate)
          : null,

        tenantExpiredDate:
          validatedData.tenantExpiredDate
            ? new Date(
                validatedData.tenantExpiredDate
              )
            : null,

        renewDate: validatedData.renewDate
          ? new Date(validatedData.renewDate)
          : null,

        isMailinTenant:
          validatedData.isMailinTenant,

        isTenantCancelled:
          validatedData.isTenantCancelled,

        isTenantBurned:
          validatedData.isTenantBurned,

        provider: {
          connect: {
            id: validatedData.providerId,
          },
        },
      },
    });
    await createNotification(
      "New Tenant Added",
      `Tenant ${tenant.tenantName} has been added Sucessfully.`
    );

    return {
      success: true,
      tenant,
    };
  } catch (error) {
    console.error("Create Tenant Error:", error);

    return {
      success: false,
      message: "Failed to create tenant.",
    };
  }
}

export async function updateTenant(
  id: number,
  data: TenantFormData
) {
  try {
    const validatedData = tenantSchema.parse(data);

    const existingTenant = await prisma.tenant.findFirst({
      where: {
        username: validatedData.username,
        NOT: {
          id,
        },
      },
    });

    if (existingTenant) {
      return {
        success: false,
        message: "Username already exists.",
      };
    }

    const currentTenant = await prisma.tenant.findUnique({
      where: {
        id,
      },
    });

    if (!currentTenant) {
      return {
        success: false,
        message: "Tenant not found.",
      };
    }

    let password = currentTenant.password;

    if (validatedData.password.trim() !== "") {
      password = await bcrypt.hash(
        validatedData.password,
        10
      );
    }

    const tenant = await prisma.tenant.update({
      where: {
        id,
      },
      data: {
        tenantName: validatedData.tenantName,
        username: validatedData.username,
        password,

        tenantDomain:
          validatedData.tenantDomain || null,

        assignedUser:
          validatedData.assignedUser || null,

        tenantBuyDate:
          validatedData.tenantBuyDate
            ? new Date(validatedData.tenantBuyDate)
            : null,

        tenantExpiredDate:
          validatedData.tenantExpiredDate
            ? new Date(
                validatedData.tenantExpiredDate
              )
            : null,

        renewDate:
          validatedData.renewDate
            ? new Date(validatedData.renewDate)
            : null,

        isMailinTenant:
          validatedData.isMailinTenant,

        isTenantCancelled:
          validatedData.isTenantCancelled,

        isTenantBurned:
          validatedData.isTenantBurned,

        provider: {
          connect: {
            id: validatedData.providerId,
          },
        },
      },
    });
    await createNotification(
      "Tenant Updated",
      `Tenant ${tenant.tenantName} has been updated Sucessfully.`
    );

    return {
      success: true,
      tenant,
    };
  } catch (error) {
    console.error("Update Tenant Error:", error);

    return {
      success: false,
      message: "Failed to update tenant.",
    };
  }
}

export async function deleteTenant(id: number) {
  try {
    const tenant = await prisma.tenant.delete({
      where: {
        id,
      },
    });
    await createNotification(
      "Tenant Deleted",
      `Tenant ${tenant.tenantName} has been deleted Sucessfully.`
    );

    return {
      success: true,
    };
  } catch (error) {
    console.error("Delete Tenant Error:", error);

    return {
      success: false,
      message: "Failed to delete tenant.",
    };
  }
}