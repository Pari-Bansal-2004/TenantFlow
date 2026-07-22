import { z } from "zod";
export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid Email"),
  password: z.string().min(1, "Password is required").min(9, "Password must be at least 6 characters"),
});
export type LoginFormData = z.infer<typeof loginSchema>;