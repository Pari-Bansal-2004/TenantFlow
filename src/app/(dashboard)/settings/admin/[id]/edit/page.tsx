import AdminEditForm from "@/components/admin/AdminEditForm";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface props{
    params: Promise<{
        id: string
    }>;
}
export default async function EditAdminPage({params,}:props){
    const {id} = await params;
    const admin = await prisma.admin.findUnique({
        where:{
            id:Number(id),
        },
        select:{
            id:true,
            name:true,
            username:true,
            email:true,
        },
    });
    if(!admin){
        notFound();
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-800">
                    Edit Admin
                </h1>
                <p className="text-slate-500">
                    Update administrator details.
                </p>
            </div>
            <AdminEditForm admin={admin} />
        </div>
    )
}