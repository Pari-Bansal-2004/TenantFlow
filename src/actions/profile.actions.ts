"use server";

import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";
import { profileSchema, ProfileFormData } from "@/lib/validations/profile.schema";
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
    console.error("Get Current Admin Error:", error);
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