"use server";

import { prisma } from "@/lib/prisma";
import { createAdminSchema,updateAdminSchema,CreateAdminFormData,UpdateAdminFormData } from "@/lib/validations/admin.schema";
import bcrypt from "bcryptjs";
import { getCurrentAdmin } from "./profile.actions";
import { createNotification } from "./notifications.actions";

export async function createAdmin(data: CreateAdminFormData){
    try{
        const validatedData = createAdminSchema.parse(data);
        const existingAdmin = await prisma.admin.findFirst({
            where:{
                OR:[
                    {
                        email:validatedData.email,
                    },
                    {
                        username:validatedData.username,
                    },
                ],
            },
        });
        if(existingAdmin){
            return{
                success:false,
                message:"Email or Username already exists.",
            };
        }
        const hashedPassword = await bcrypt.hash(validatedData.password,10);
        await prisma.admin.create({
            data:{
                name:validatedData.name,
                username:validatedData.username,
                email:validatedData.email,
                password:hashedPassword,
            },
        });
        await createNotification(
            "New Admin Added",
            `Admin ${validatedData.name} has been added Sucessfully.`
        );
        return{
            success:true,
            message:"Admin added successfully.",
        };
    } catch(error){
        console.error(error);
        return{
            success:false,
            message:"Something went wrong.",
        };
    }
}

export async function updateAdmin(
    id:number,
    data:UpdateAdminFormData
){
    try{
        const validatedData = updateAdminSchema.parse(data);
        const existingAdmin = await prisma.admin.findFirst({
            where:{
                OR:[
                    {email:validatedData.email},
                    {username:validatedData.username},
                ],
                NOT:{
                    id,
                },
            },
        });
        if(existingAdmin){
            return{
                success:false,
                message:"Email or Username already exists.",
            };
        }
        await prisma.admin.update({
            where:{
                id,
            },
            data:{
                name:validatedData.name,
                username:validatedData.username,
                email:validatedData.email,
            },
        });
        await createNotification(
            "Admin Updated",
            `Admin ${validatedData.name} has been updated Sucessfully.`
        );
        return{
            success:true,
            message:"Admin updated successfully.",
        };
    } catch(error){
        console.error(error);
        return{
            success:false,
            message:"Something went wrong.",
        };
    }
}

export async function deleteAdmin(id: number) {
    
  try {
    const currentAdmin = await getCurrentAdmin();
    if(!currentAdmin){
        return{
            success:false,
            message:"Unauthorized.",
        };
    }
    if(currentAdmin.id === id){
        return{
            success:false,
            message:"You cannot delete yourself.",
        };
    }
    const adminCount = await prisma.admin.count();

    if (adminCount <= 1) {
      return {
        success: false,
        message: "At least one admin must exist.",
      };
    }

    await prisma.admin.delete({
      where: {
        id,
      },
    });
    await createNotification(
      "Admin Deleted",
      `Admin ${currentAdmin.name} has been deleted Sucessfully.`
    );

    return {
      success: true,
      message: "Admin deleted successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Something went wrong.",
    };
  }
}