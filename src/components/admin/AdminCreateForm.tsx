"use client";

import { createAdmin } from "@/actions/admin.actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createAdminSchema,CreateAdminFormData } from "@/lib/validations/admin.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

export default function AdminCreateForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    reset,
    formState:{errors},
  } = useForm<CreateAdminFormData>({
    resolver: zodResolver(
      createAdminSchema
    ),
    defaultValues:{
      name:"",
      username:"",
      email:"",
      password:"",
    },
  });

  const onSubmit = (data:CreateAdminFormData)=> {
    startTransition(async () =>{
      const result =  await createAdmin(data);
      alert(result.message);
      if(result.success){
        reset();
        router.push("/settings/admin");
      }
    });
  };
   return (
    <Card className="max-w-3xl">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

        <div>
          <h2 className="text-2xl font-semibold">
            Admin Details
          </h2>

          <p className="text-sm text-slate-500">
            Fill in the administrator information.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <Label>Name</Label>

            <Input
              {...register("name")}
              placeholder="Enter full name"
            />
            {errors.name && (
              <p className="text-sm text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label>Username</Label>

            <Input
              {...register("username")}
              placeholder="Enter username"
            />
            {errors.username && (
              <p className="text-sm text-red-500">
                {errors.username.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <Label>Email</Label>

            <Input
              {...register("email")}
              type="email"
              placeholder="admin@mailin.com"
            />
            {errors.email && (
              <p className="text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          
  <div className="md:col-span-2">
    <Label>Password</Label>

    <Input
      type="password"
      placeholder="Enter password"
      {...register("password")}
    />

    {errors.password && (
      <p className="text-sm text-red-500">
        {errors.password.message}
      </p>
    )}
  </div>
          

        </div>

        <div className="col-span-1 lg:col-span-2 xl:col-span-3 flex justify-end gap-3 mt-4">
                  <Link href="/settings/admin">
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </Link>
                  <Button disabled={isPending} type="submit">
          {isPending ? "Saving..." : "Save Admin"}
        </Button>
                          </div>

        
        </form>
      </CardContent>
    </Card>
  );
}