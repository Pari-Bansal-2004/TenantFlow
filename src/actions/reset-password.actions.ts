"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { ResetPasswordFormData } from "@/lib/validations/reset-password.schema";

export async function resetPassword(
  token: string,
  data: ResetPasswordFormData
) {
  try {
    const admin = await prisma.admin.findFirst({
      where: {
        resetToken: token,
      },
    });

    if (!admin) {
      return {
        success: false,
        message: "Invalid reset link.",
      };
    }

    if (
      !admin.resetTokenExpiry ||
      admin.resetTokenExpiry < new Date()
    ) {
      return {
        success: false,
        message: "Reset link has expired.",
      };
    }

    const hashedPassword = await bcrypt.hash(
      data.password,
      10
    );

    await prisma.admin.update({
      where: {
        id: admin.id,
      },
      data: {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null,
      },
    });

    return {
      success: true,
      message: "Password updated successfully.",
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong.",
    };
  }
}