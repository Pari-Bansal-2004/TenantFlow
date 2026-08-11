"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  tenantSchema,
  type TenantFormData,
} from "@/lib/validations/tenant-schema";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createTenant, updateTenant } from "@/actions/tenant.actions";

interface TenantFormProps{
  isEdit?: boolean;
  defaultValues?: TenantFormData;
  providers:{
    id: number;
    providerName: string;
  }[];
}
export default function TenantForm({
    isEdit = false,
    defaultValues,
    providers,
}:TenantFormProps){
    const [showPassword, setShowPassword] = useState(false);
    const {
  register,
  handleSubmit,
  formState: { errors },
  control,
} = useForm<TenantFormData>({
  resolver: zodResolver(tenantSchema),
  defaultValues: defaultValues || {
    tenantName: "",
    username: "",
    tenantDomain: "",
    providerId: 0,
    assignedUser: "",
    tenantBuyDate: "",
    tenantExpiredDate: "",
    renewDate: "",
    isMailinTenant: false,
    isTenantCancelled: false,
    isTenantBurned: false,
  }
});

const router = useRouter();
const [isPending, startTransition] = useTransition();

const onSubmit = (data: TenantFormData) => {
  if(!isEdit && !data.password.trim()){
    alert("Password is required");
    return;
  }
  startTransition(async ()=>{
    let result;
    if(isEdit && defaultValues?.id){
      result=await updateTenant(defaultValues.id,data);
    }
    else{
      result = await createTenant(data);
    }
    if(result.success){
      alert(
        isEdit ? "Tenant updated successfully" : "Tenant created successfully"
      );
      router.replace("/tenants");
    } else {
      alert(result.message);
    }
  })}
  
  return (
    
    <div className="rounded-xl border bg-white p-4 sm:p-6">
      <h2 className="mb-6 text-xl sm:text-2xl font-semibold">
        {isEdit ? "Edit Tenant" : "Add New Tenant"}
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 xl:grid-cols-3"
      >

        <div className="space-y-2">
          <Label htmlFor="tenantName">Tenant Name *</Label>
          <Input
            placeholder="Enter tenant name"
            {...register("tenantName")}
          />
          {errors.tenantName && (
            <p className="text-sm text-red-500">
              {errors.tenantName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Username *</Label>
          <Input
            placeholder="Enter username"
            {...register("username")}
          />
          {errors.username && (
            <p className="text-sm text-red-500">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password *</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              {...register("password")}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="tenantDomain">Tenant Domain</Label>
          <Input
            placeholder="tenantdomain.com"
            {...register("tenantDomain")}
          />
        </div>

        <div className="space-y-2">
          <Label>Provider Name</Label>
          <Controller
            name="providerId"
            control={control}
            render={({ field }) => (
              <Select value={field.value ? field.value.toString() : ""}  onValueChange={(value) => field.onChange(Number(value))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Provider" />
                </SelectTrigger>
                <SelectContent>
                  {providers.map((provider) => (
                    <SelectItem key={provider.id} value={provider.id.toString()}>
                      {provider.providerName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="assignedUser">Assigned User</Label>
          <Input
            placeholder="Assigned user"
            {...register("assignedUser")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tenantBuyDate">Tenant Buy Date</Label>
          <Input
            type="date"
            {...register("tenantBuyDate")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tenantExpiredDate">Tenant Expired Date</Label>
          <Input
            type="date"
            {...register("tenantExpiredDate")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="renewDate">Renew Date</Label>
          <Input
            type="date"
            {...register("renewDate")}
          />
        </div>

        {/* Switches row */}
        <div className="col-span-1 lg:col-span-2 xl:col-span-3 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 mt-2">
          <Controller
            name="isMailinTenant"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-lg border p-3 sm:p-4">
                <Label className="text-sm">Is Mailin Tenant</Label>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </div>
            )}
          />

          <Controller
            name="isTenantBurned"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-lg border p-3 sm:p-4">
                <Label className="text-sm">Is Tenant Burned</Label>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </div>
            )}
          />

          <Controller
            name="isTenantCancelled"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-lg border p-3 sm:p-4">
                <Label className="text-sm">Is Tenant Cancelled</Label>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </div>
            )}
          />
        </div>

        {/* Action buttons */}
        <div className="col-span-1 lg:col-span-2 xl:col-span-3 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 mt-4">
          <Link href="/tenants" className="w-full sm:w-auto">
            <Button type="button" variant="outline" className="w-full sm:w-auto text-sm">
              Cancel
            </Button>
          </Link>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto text-sm">
            {isPending ? "Saving..." : isEdit ? "Update Tenant" : "Save Tenant"}
          </Button>
        </div>
      </form>
    </div>
  );
}
