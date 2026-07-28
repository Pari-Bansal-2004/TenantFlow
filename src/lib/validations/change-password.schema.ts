import z from "zod";

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, "Current Password is reqired"),
    newPassword: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string().min(1, "Confirm Password is required"),
}).refine(
    (data)=>data.newPassword === data.confirmPassword,
    {
        message: "Password do not match",
        path:["confirmPassword"]
    }
);
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;