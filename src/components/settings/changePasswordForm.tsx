"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { ChangePasswordFormData, changePasswordSchema } from "@/lib/validations/change-password.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { changePassword } from "@/actions/profile.actions";
import Link from "next/link";

export default function ChangePasswordForm() {
  const [isPending,startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    reset,
    formState : {errors},
  } = useForm<ChangePasswordFormData>({resolver:zodResolver(changePasswordSchema),});

  const onSubmit = (data: ChangePasswordFormData)=>{
    startTransition(async ()=>{
      const result = await changePassword(data);
      alert(result.message);
      if(result.success){
        reset();
      }
    });
  };
  return (
    <Card className="max-w-3xl">
      <CardContent className="space-y-6 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        <div>
          <h2 className="text-2xl font-semibold">
            Change Password
          </h2>

          <p className="text-sm text-slate-500">
            Update your account password securely.
          </p>
        </div>

        <div className="space-y-5">

          <div className="space-y-2">
            <Label>Current Password</Label>
            <Input
              {...register("currentPassword")}
              type="password"
              placeholder="Enter current password"
            />
            {errors.currentPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.currentPassword.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>New Password</Label>
            <Input
              {...register("newPassword")}
              type="password"
              placeholder="Enter new password"
            />
            {errors.newPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Confirm Password</Label>
            <Input
              {...register("confirmPassword")}
              type="password"
              placeholder="Confirm new password"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

        </div>
        <div className="col-span-1 lg:col-span-2 xl:col-span-3 flex justify-end gap-3 mt-4">
                          <Link href="/settings">
                            <Button type="button" variant="outline">
                              Cancel
                            </Button>
                          </Link>
                          <Button disabled={isPending} type="submit">
          {isPending ? "Updating..." : "Update Password"}
        </Button>
                        </div>

        
        </form>
      </CardContent>
    </Card>
  );
}