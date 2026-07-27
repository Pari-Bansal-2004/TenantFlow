"use server";

import { prisma } from "@/lib/prisma";
import { LoginFormData, loginSchema } from "@/validations/login-schema";
import bcrypt from "bcryptjs";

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