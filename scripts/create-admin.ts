import {PrismaClient} from "@/generated/prisma";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
async function createAdmin(){
    try{
        const existingAdmin = await prisma.admin.findFirst();
        if(existingAdmin){
            console.log("Admin already exists");
            return;
        }
        const hashedPassword = await bcrypt.hash("admin123", 10);
        const admin = await prisma.admin.create({
            data:{
                name:"Admin",
                username:"admin",
                email:"admin@mailin.com",
                password:hashedPassword,
            },
        });
        console.log("Admin created successfully");
        console.log(admin);
    } catch(error){
        console.error("Create Admin Error:", error);
    } finally{
        await prisma.$disconnect();
    }
}

createAdmin();