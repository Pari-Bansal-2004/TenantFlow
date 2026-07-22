"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  tenantSchema,
  type TenantFormData,
} from "@/validations/tenant-schema";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function TenantForm({
    isEdit = false,
    defaultValues,
}: {
  isEdit?: boolean;
  defaultValues?: TenantFormData;
}){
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
    providerName: "",
    assignedUser: "",
    tenantBuyDate: "",
    tenantExpiredDate: "",
    renewDate: "",
    isMailinTenant: false,
    isTenantCancelled: false,
    isTenantBurned: false,
  }
});

const onSubmit = (data: TenantFormData) => {
  console.log(data);
}
  
  return (
    
    <div className="rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-2xl font-semibold">
        {isEdit ? "Edit Tenant" : "Add New Tenant"}
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3"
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
            name="providerName"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="google">Google</SelectItem>
                  <SelectItem value="microsoft">Microsoft</SelectItem>
                  <SelectItem value="zoho">Zoho</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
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
        <div className="col-span-1 lg:col-span-2 xl:col-span-3 grid grid-cols-1 gap-4 md:grid-cols-3 mt-2">
          <Controller
            name="isMailinTenant"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-lg border p-4">
                <Label>Is Mailin Tenant</Label>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </div>
            )}
          />

          <Controller
            name="isTenantBurned"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-lg border p-4">
                <Label>Is Tenant Burned</Label>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </div>
            )}
          />

          <Controller
            name="isTenantCancelled"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-lg border p-4">
                <Label>Is Tenant Cancelled</Label>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </div>
            )}
          />
        </div>

        {/* Action buttons */}
        <div className="col-span-1 lg:col-span-2 xl:col-span-3 flex justify-end gap-3 mt-4">
          <Link href="/tenants">
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Link>
          <Button type="submit">
            {isEdit ? "Update Tenant" : "Save Tenant"}
          </Button>
        </div>
      </form>
    </div>
  );
}
