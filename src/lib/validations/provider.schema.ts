import { z } from "zod";

export const providerSchema = z.object({
  providerName: z
    .string()
    .min(2, "Provider name must be at least 2 characters"),

  website: z
    .string()
    .url("Please enter a valid website URL")
    .or(z.literal(""))
    .optional(),

  description: z
    .string()
    .max(500, "Description must be less than 500 characters")
    .optional(),

  isActive: z.boolean(),
});

export type ProviderFormData = z.infer<typeof providerSchema>;