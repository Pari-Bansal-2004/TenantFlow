"use client";
import { useState, useTransition } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { LoginFormData, loginSchema } from "@/lib/validations/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAdmin } from "@/actions/login-actions";
import Link from "next/link";

export default function LoginForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState :{errors},
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = (data: LoginFormData) => {
    startTransition(async()=>{
      const result = await loginAdmin(data);
      if(result.success){
        alert("Login successful");
        router.push("/dashboard");
      }else{
        alert(result.message);
      }
    });
  };
  return(
    <Card className="w-full max-w-md rounded-2xl shadow-2xl border-0">
      <CardHeader className="space-y-2 p-4 sm:p-6 pb-2 sm:pb-4">
  <CardTitle className="text-center text-2xl sm:text-3xl font-bold">
    Tenant Management
  </CardTitle>

  <p className="text-center text-sm text-slate-500">
    Welcome back 👋
  </p>

  <p className="text-center text-xs sm:text-sm text-slate-400">
    Sign in to manage all your tenants.
  </p>
</CardHeader>
      <CardContent className="p-4 sm:p-6 pt-2 sm:pt-4">
        <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit(handleLogin)}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-sm">Email</Label>
            <Input
              type="email"
              placeholder="admin@mailin.ai"
              {...register("email")}
              className="border border-slate-300 rounded-md p-2 h-10 sm:h-11 text-sm"
            />
            {errors.email && (
              <p className="text-xs sm:text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="text-sm">Password</label>
            <div className="relative mt-1.5">
  <Input
    id="password"
    type={showPassword ? "text" : "password"}
    {...register("password")}
    placeholder="Enter your password"
    className="pr-10 h-10 sm:h-11 text-sm"
  />
  {errors.password && (
    <p className="text-xs sm:text-sm text-red-500 mt-1.5">{errors.password.message}</p>
  )}

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
    aria-label={showPassword ? "Hide password" : "Show password"}
  >
    {showPassword ? (
      <EyeOff size={18} />
    ) : (
      <Eye size={18} />
    )}
  </button>
</div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 text-xs sm:text-sm">
  <label className="flex items-center gap-2">
    <input type="checkbox" className="rounded" />

    Remember Me
  </label>

  <Link href="/forgot-password" className="text-blue-600 hover:underline">
    Forgot Password?
  </Link>
</div>

          <Button type="submit" className="h-10 sm:h-11 w-full text-sm" disabled={isPending}>
            {isPending ? ( 
              <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
              Signing In...
            </>):("Sign In")}
          </Button>
          <p className="text-center text-xs text-slate-400 pt-2">
            @ 2026 Mailin Admin. All rights reserved.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}