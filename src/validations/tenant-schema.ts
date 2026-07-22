import { z } from "zod";

export const tenantSchema = z.object({
  tenantName: z.string().min(1, "Tenant Name is required"),
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),

  tenantDomain: z.string().optional(),
  providerName: z.string().optional(),
  assignedUser: z.string().optional(),

  tenantBuyDate: z.string().optional(),
  tenantExpiredDate: z.string().optional(),
  renewDate: z.string().optional(),

  isMailinTenant: z.boolean().default(false),
  isTenantCancelled: z.boolean().default(false),
  isTenantBurned: z.boolean().default(false),
});

export type TenantFormData = z.input<typeof tenantSchema>;
