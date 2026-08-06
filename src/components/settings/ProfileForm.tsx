"use client";

import { updateProfile } from "@/actions/profile.actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProfileFormData } from "@/lib/validations/profile.schema";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
interface ProfileFormProps {
  admin: {
    id: number;
    name: string;
    username: string;
    email: string;
  };
}
export default function ProfileForm({ admin }: ProfileFormProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const {register, handleSubmit, formState :{errors},}= useForm<ProfileFormData>({
        defaultValues: {
            name: admin.name,
            username: admin.username,
            email: admin.email,
        },
    });
    const onSubmit = (data: ProfileFormData) => {
        startTransition(async()=>{
            const result = await updateProfile(data);
            alert(result.message);
            if(result.success){
                router.refresh();
            }
        });
    };
  
  return (
    <Card className="max-w-3xl">
      <CardContent className="space-y-6 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">
            Admin Profile
          </h2>

          <p className="text-sm text-slate-500">
            Update your profile information.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <div  className="space-y-2">
            <Label>Name</Label>

            <Input
              {...register("name")}
            />
            {errors.name && (
                <p className="mt-1 tect-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div  className="space-y-2">
            <Label>Username</Label>

            <Input
              {...register("username")}
            />
            {errors.username && (
                <p className="mt-1 text-sm text-red-500">{errors.username.message}</p>
            )}
          </div>

          <div className="md:col-span-2 space-y-2">
            <Label>Email</Label>

            <Input
              type="email"
              {...register("email")}
            />
            {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

        </div>

        <div className="col-span-1 lg:col-span-2 xl:col-span-3 flex justify-end gap-3 mt-4">
                  <Link href="/settings">
                    <Button type="button" variant="outline">
                      Back
                    </Button>
                  </Link>
                  <Button disabled={isPending} type="submit">
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
                </div>

        
        </form>

      </CardContent>
    </Card>
  );
}
