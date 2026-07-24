"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }
  return(
    <Card className="w-full max-w-md rounded-2xl shadow-2xl border-0">
      <CardHeader className="space-y-2">
  <CardTitle className="text-center text-3xl font-bold">
    Tenant Management
  </CardTitle>

  <p className="text-center text-sm text-slate-500">
    Welcome back 👋
  </p>

  <p className="text-center text-sm text-slate-400">
    Sign in to manage all your tenants.
  </p>
</CardHeader>
      <CardContent>
        <form action="/api/auth/login" method="POST" className="space-y-6" onSubmit={handleLogin}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              type="email"
              id="email"
              name="email"
              placeholder="admin@mailin.ai"
              className="border border-slate-300 rounded-md p-2 h-11"
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <div className="relative">
  <Input
    id="password"
    type={showPassword ? "text" : "password"}
    placeholder="Enter your password"
    className="pr-10 h-11"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
  >
    {showPassword ? (
      <EyeOff size={18} />
    ) : (
      <Eye size={18} />
    )}
  </button>
</div>
          </div>

          <div className="flex items-center justify-between text-sm">
  <label className="flex items-center gap-2">
    <input type="checkbox" />

    Remember Me
  </label>

  <button
    type="button"
    className="text-blue-600 hover:underline"
  >
    Forgot Password?
  </button>
</div>

          <Button className="h-11 w-full" disabled={loading}>
            {loading ? ( 
              <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
              Signing In...
            </>):("Sign In")}
          </Button>
          <p>
            @ 2026 Mailin Admin. All rights reserved.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}