"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface ProviderFormProps {
  isEdit?: boolean;
  defaultValues?: {
    providerName: string;
    website: string;
    description: string;
    isActive: boolean;
  };
}

export default function ProviderForm({
  isEdit = false,
  defaultValues,
}: ProviderFormProps) {
  return (
    <div className="rounded-xl border bg-white p-6">

      <h2 className="mb-6 text-2xl font-semibold">
        {isEdit ? "Edit Provider" : "Add New Provider"}
      </h2>

      <form className="space-y-6">

        <div>
          <Label>Provider Name *</Label>
          <Input placeholder="Enter provider name" defaultValue={defaultValues?.providerName} />
        </div>

        <div>
          <Label>Website</Label>
          <Input placeholder="https://example.com" defaultValue={defaultValues?.website} />
        </div>

        <div>
          <Label>Description</Label>
          <Textarea
            placeholder="Enter provider description..."
            rows={4}
            defaultValue={defaultValues?.description}
          />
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

          <Switch defaultChecked={defaultValues?.isActive} />
        </div>

        <div className="flex justify-end gap-3">

          <Button variant="outline">
            Cancel
          </Button>

          <Button>
            {isEdit ? "Update Provider" : "Save Provider"}
          </Button>

        </div>

      </form>

    </div>
  );
}