import { z } from "zod";

export const tenantSchema = z.object({
  id: z.number().optional(),
  tenantName: z.string().min(1, "Tenant Name is required"),
  username: z.string().min(1, "Username is required"),
  password: z.string(),

  tenantDomain: z.string().optional(),
  providerId: z.coerce.number().min(1,"Provider is required"),
  assignedUser: z.string().optional(),

  tenantBuyDate: z.string().optional(),
  tenantExpiredDate: z.string().optional(),
  renewDate: z.string().optional(),

  isMailinTenant: z.boolean().default(false),
  isTenantCancelled: z.boolean().default(false),
  isTenantBurned: z.boolean().default(false),
});

export type TenantFormData = z.input<typeof tenantSchema>;
