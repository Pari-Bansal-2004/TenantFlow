"use server";

import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";
import { profileSchema, ProfileFormData } from "@/lib/validations/profile.schema";
import { ChangePasswordFormData, changePasswordSchema } from "@/lib/validations/change-password.schema";
import bcrypt from "bcryptjs";
import { createNotification } from "./notifications.actions";
export async function getCurrentAdmin() {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    const payload = verifyToken(token);

    if (!payload) {
      return null;
    }

    const admin = await prisma.admin.findUnique({
      where: {
        id: payload.id,
      },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
      },
    });

    return admin;
  } catch (error) {
    if(process.env.NODE_ENV==="development")
    {
      console.error("Get Current Admin Error:", error);
    }
    return null;
  }
}


export async function updateProfile(data: ProfileFormData) {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if (!token) {
      return {
        success: false,
        message: "Unauthorized.",
      };
    }

    const payload = verifyToken(token);

    if (!payload) {
      return {
        success: false,
        message: "Unauthorized.",
      };
    }

    const validatedData = profileSchema.parse(data);

    const existingAdmin = await prisma.admin.findFirst({
      where: {
        OR: [
          { email: validatedData.email },
          { username: validatedData.username },
        ],
        NOT: {
          id: payload.id,
        },
      },
    });

    if (existingAdmin) {
      return {
        success: false,
        message: "Email or username already exists.",
      };
    }

    await prisma.admin.update({
      where: {
        id: payload.id,
      },
      data: validatedData,
    });

    return {
      success: true,
      message: "Profile updated successfully.",
    };
  } catch (error) {
    console.error("Update Profile Error:", error);

    return {
      success: false,
      message: "Something went wrong.",
    };
  }
}

export async function changePassword(data: ChangePasswordFormData){
  try{
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if(!token){
      return {
        success: false,
        message: "Unauthorized.",
      };
    }
    const payload = verifyToken(token);
    if(!payload){
      return {
        success: false,
        message: "Unauthorized.",
      };
    }
    const validatedData = changePasswordSchema.parse(data);
    const admin = await prisma.admin.findUnique({
      where: {
        id: payload.id,
      },
    });
    if(!admin){
      return {
        success: false,
        message: "Admin not found.",
      };
    }
    const isPasswordCorrect = await bcrypt.compare(validatedData.currentPassword, admin.password);
    if(!isPasswordCorrect){
      return {
        success: false,
        message: "Current password is incorrect.",
      };
    }
    const hashedPassword = await bcrypt.hash(validatedData.newPassword, 10);
    await prisma.admin.update({
      where: {
        id: admin.id,
      },
      data: {
        password: hashedPassword,
      },
    });
    await createNotification(
      "Password Changed",
      "Your account password has been changed successfully."
    );
    return {
      success: true,
      message: "Password changed successfully.",
    };
    } catch (error) {
      console.error("Change Password Error:", error);
      return {
        success: false,
        message: "Something went wrong.",
      };
    }
  }