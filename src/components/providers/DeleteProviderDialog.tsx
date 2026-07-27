"use client";

import { deleteProvider } from "@/actions/provider.actions";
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

interface DeleteProviderDialogProps {
  providerId: number;
}
export default function DeleteProviderDialog({ providerId }: DeleteProviderDialogProps) {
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
            Delete Provider?
          </AlertDialogTitle>

          <AlertDialogDescription>
            This action cannot be undone. This provider will be permanently deleted.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction className="bg-red-600 hover:bg-red-700" disabled={isPending} 
          onClick={(e)=>{
            e.preventDefault();
            startTransition(async () => {
              const result = await deleteProvider(providerId);
              if(result.success){
                alert("Provider deleted successfully.");
                router.replace("/providers")
              }else{
                alert(result.message);
              }
            })
          }}>
            {isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
