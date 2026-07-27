"use client";

import { deleteTenant } from "@/actions/tenant.actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

interface DeleteTenantDialogProps {
  tenantId: number;
}

export default function DeleteTenantDialog({ tenantId }: DeleteTenantDialogProps) {

  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size="icon" variant="destructive">
          <Trash2 size={16} />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete Tenant?
          </AlertDialogTitle>

          <AlertDialogDescription>
            This action cannot be undone. This tenant will be permanently deleted.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction className="bg-red-600 hover:bg-red-700" disabled={isPending}
           onClick={(e) => {
            e.preventDefault();
            startTransition(async () => {
              const result = await deleteTenant(tenantId);
              if (result.success) {
                alert("Tenant deleted successfully.");
                router.replace("/tenants");
              } else {
                alert(result.message);
              }
            });
           }}>
            {isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
