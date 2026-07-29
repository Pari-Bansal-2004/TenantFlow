import { z } from "zod";

export const createAdminSchema = z.object({
  name: z.string().min(2, "Name is required"),
  username: z.string().min(3, "Username is required"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const updateAdminSchema = z.object({
  name: z.string().min(2, "Name is required"),
  username: z.string().min(3, "Username is required"),
  email: z.string().email("Enter a valid email"),
});

export type CreateAdminFormData = z.infer<typeof createAdminSchema>;
export type UpdateAdminFormData = z.infer<typeof updateAdminSchema>;