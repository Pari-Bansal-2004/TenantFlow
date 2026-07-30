import ResetPasswordForm from "@/components/auth/resetPasswordForm";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface ResetPasswordPageProps {
  params: Promise<{
    token: string;
  }>;
}

export default async function ResetPasswordPage({
  params,
}: ResetPasswordPageProps) {
  const { token } = await params;
  const admin = await prisma.admin.findFirst({
    where: {
      resetToken: token,
    },
  });
  if(!admin){
    notFound();
  }
  if(!admin.resetTokenExpiry || admin.resetTokenExpiry < new Date()){
    return(
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-xl bg-white p-8 shadow-md">
          <h1 className="text-2xl font-bold text-red-600">
            Link Expired
          </h1>
          <p className="mt-4 text-slate-500">
            This password reset link has expired.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <ResetPasswordForm token={token} />
    </div>
  );
}