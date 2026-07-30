"use server";

import { generateToken } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";
import { LoginFormData, loginSchema } from "@/lib/validations/login-schema";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function loginAdmin(data:LoginFormData)
{
    try{
        const validatedData = loginSchema.parse(data);
        const admin = await prisma.admin.findUnique({
            where:{
                email:validatedData.email,
            },
        });
        if(!admin){
            return{
                success:false,
                message:"Invalid email or password."
            };
        }

        const isPasswordValid = await bcrypt.compare(
            validatedData.password,
            admin.password
        );
        if(!isPasswordValid){
            return{
                success:false,
                message:"Invalid email or password."
            };
        }

        const token = generateToken({
            id:admin.id,
            email:admin.email,
            name:admin.name,
        });

        const cookieStore = await cookies();
        cookieStore.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return {
            success:true,
            admin: {
                id:admin.id,
                email:admin.email,
                name:admin.name,
            },
        };
    } catch (error) {
        console.error("Login Admin Error:", error);
        return{
            success:false,
            message:"Something went wrong."
        };
    }
}