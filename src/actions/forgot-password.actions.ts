"use server";

import { prisma } from "@/lib/prisma";
import crypto from "crypto";

import {
  ForgotPasswordFormData,
} from "@/lib/validations/forgot-password.schema";
import { resend } from "@/lib/resend";

export async function forgotPassword(
  data: ForgotPasswordFormData
) {
  try {
    const admin = await prisma.admin.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!admin) {
      return {
        success: false,
        message: "No account found with this email.",
      };
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const resetTokenExpiry = new Date(
      Date.now() + 1000 * 60 * 30
    );

    await prisma.admin.update({
      where: {
        id: admin.id,
      },
      data: {
        resetToken,
        resetTokenExpiry,
      },
    });

    const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

await resend.emails.send({
  from: "onboarding@resend.dev",
  to: admin.email,
  subject: "Reset Your Password",
  html: `
    <h2>Reset Password</h2>

    <p>Hello ${admin.name},</p>

    <p>
      Click the button below to reset your password.
    </p>

    <a
      href="${resetLink}"
      style="
        display:inline-block;
        padding:12px 20px;
        background:#2563eb;
        color:#ffffff;
        text-decoration:none;
        border-radius:6px;
      "
    >
      Reset Password
    </a>

    <p>
      This link will expire in 30 minutes.
    </p>
  `,
});

    return {
      success: true,
      message: "Reset token generated successfully.",
      token: resetToken,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Something went wrong.",
    };
  }
}