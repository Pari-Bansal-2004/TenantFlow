"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { createNotification } from "./notifications.actions";
export interface BulkTenantData{
    tenantName: string;
    username: string;
    password: string;
    providerId: number;
    tenantDomain: string | null;
    assignedUser: string | null;
    tenantBuyDate: Date | null;
    tenantExpiredDate: Date | null;
    renewDate: Date | null;
    isMailinTenant: boolean;
    isTenantCancelled: boolean;
    isTenantBurned: boolean;
}
export async function validateUsernames(usernames: string[]){
    const existingUsers = await prisma.tenant.findMany({
        where: {
            username: {
                in: usernames,
            },
        },
        select: {
            username : true,
        },
    });
    return existingUsers.map(user => user.username.toLowerCase());
}

export async function validateProviders(providerNames: string[]){
    const providers = await prisma.provider.findMany({
        where: {
            providerName: {
                in: providerNames,
            },
        },
        select: {
            id : true,
            providerName : true,
        },
    });
    return providers;
}

export async function bulkImportTenants(data: BulkTenantData[]){
    try{
        const tenants = await Promise.all(
            data.map(async (tenant)=>({
                ...tenant,
                password : await bcrypt.hash(tenant.password, 10),
            }))
        );
        const CHUNK_SIZE = 500;
        for (let i=0;i<tenants.length;i+= CHUNK_SIZE){
            const chunk = tenants.slice(i,i+CHUNK_SIZE);
            await prisma.tenant.createMany({
                data: chunk,
                skipDuplicates: true,
            });
        }
        await createNotification(
            "Bulk Tenant Import",
            `${tenants.length} tenants imported successfully!`
        );
        
        return{
            success: true,
            imported: tenants.length,
            failed: 0,  
            message: "Bulk import completed successfully!",
        };
    } catch (error) {
        console.error("Bulk Import Error",error);
        return{
            success: false,
            imported: 0,
            failed: data.length,  
            message: "Bulk Import failed!",
        };
    }
}