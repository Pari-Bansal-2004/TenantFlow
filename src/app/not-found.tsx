import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold">404</h1>

      <p>Page not found</p>

      <Link href="/dashboard">
        <Button>
          Back to Dashboard
        </Button>
      </Link>
    </div>
  );
}