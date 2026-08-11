import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-5xl sm:text-6xl font-bold">404</h1>

      <p className="text-sm sm:text-base text-slate-600">Page not found</p>

      <Link href="/dashboard">
        <Button className="text-sm">
          Back to Dashboard
        </Button>
      </Link>
    </div>
  );
}