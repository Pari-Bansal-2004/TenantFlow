"use client";

import Link from "next/link";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  forgotPasswordSchema,
  ForgotPasswordFormData,
} from "@/lib/validations/forgot-password.schema";
import { forgotPassword } from "@/actions/forgot-password.actions";

export default function ForgotPasswordPage() {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    startTransition(async () => {
      const result = await forgotPassword(data);
      alert(result.message);
      if(result.success){
        alert(result.token);
      }
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <Card className="w-full max-w-md rounded-2xl shadow-2xl border-0">

        <CardHeader className="space-y-2">
          <CardTitle className="text-center text-3xl font-bold">
            Forgot Password
          </CardTitle>

          <p className="text-center text-sm text-slate-500">
            Enter your registered email address.
          </p>

          <p className="text-center text-sm text-slate-400">
            We&apos;ll send you a password reset link.
          </p>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >

            <div className="space-y-2">
              <Label>Email</Label>

              <Input
                type="email"
                placeholder="admin@mailin.com"
                {...register("email")}
              />

              {errors.email && (
                <p className="text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <Button
            type="submit"
              className="w-full h-11"
              disabled={isPending}
            >
              {isPending
                ? "Sending..."
                : "Send Reset Link"}
            </Button>

            <div className="text-center text-sm">
              <Link
                href="/login"
                className="text-blue-600 hover:underline"
              >
                Back to Login
              </Link>
            </div>

          </form>
        </CardContent>

      </Card>
    </div>
  );
}