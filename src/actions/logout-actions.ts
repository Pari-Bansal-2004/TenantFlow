"use server";

import { cookies } from "next/headers";

export async function logoutAdmin(){
    const cookieStore = await cookies();
    cookieStore.delete("token");
    return{
        success:true,
        message:"Logout successful."
    };
}