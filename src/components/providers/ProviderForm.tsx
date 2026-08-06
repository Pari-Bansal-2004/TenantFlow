"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { ProviderFormData, providerSchema } from "@/lib/validations/provider.schema";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProvider, updateProvider } from "@/actions/provider.actions";
import Link from "next/link";

interface ProviderFormProps {
  isEdit?: boolean;
  defaultValues?: ProviderFormData;
  providerId?: number;
}

export default function ProviderForm({
  isEdit = false,
  providerId,
  defaultValues,
}: ProviderFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const{
    register,
    control,
    handleSubmit,
    formState:{errors},
  } = useForm<ProviderFormData>({
    resolver:zodResolver(providerSchema),
    defaultValues:{
      providerName:defaultValues?.providerName ?? "",
      website:defaultValues?.website ?? "",
      description:defaultValues?.description ?? "",
      isActive:defaultValues?.isActive ?? true,
    },
  });
  return (
    <div className="rounded-xl border bg-white p-6">

      <h2 className="mb-6 text-2xl font-semibold">
        {isEdit ? "Edit Provider" : "Add New Provider"}
      </h2>

      <form className="space-y-6" onSubmit={handleSubmit((data)=>{
        startTransition(async()=>{
          const result = isEdit ? await updateProvider(providerId!, data) : await createProvider(data);
          
          if(result.success){
            router.replace("/providers");
          }
          else{
            alert(result.message);
          }
        });
      })}>

        <div className="space-y-2">
          <Label>Provider Name *</Label>
          <Input placeholder="Enter provider name" {...register("providerName")} />
          {errors.providerName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.providerName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Website</Label>
          <Input placeholder="https://example.com" {...register("website")} />
          {errors.website && (
            <p className="mt-1 text-sm text-red-500">
              {errors.website.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Description</Label>
          <Textarea
            placeholder="Enter provider description..."
            rows={4}
            {...register("description")}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-500">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <h3 className="font-medium">
              Active Status
            </h3>

            <p className="text-sm text-slate-500">
              Enable or disable this provider.
            </p>
          </div>

          <Controller control={control} name="isActive" render={({field})=>(
            <Switch checked={field.value} onCheckedChange={field.onChange}/>
          )}/>
        </div>

        <div className="flex justify-end gap-3">

          <Link href="/providers">
                      <Button type="button" variant="outline">
                        Cancel
                      </Button>
                    </Link>

          <Button type="submit" disabled={isPending}>
            {isEdit ? "Update Provider" : "Save Provider"}
          </Button>

        </div>

      </form>

    </div>
  );
}
