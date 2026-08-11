import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  User,
  Lock,
  Shield,
  Users,
} from "lucide-react";

const settingsCards = [
  {
    title: "Profile",
    description:
      "View and update your profile information.",
    href: "/settings/profile",
    button: "Manage",
    icon: User,
  },
  {
    title: "Change Password",
    description:
      "Update your account password securely.",
    href: "/settings/change-password",
    button: "Change",
    icon: Lock,
  },
  {
    title: "Admin Management",
    description:
      "Create and manage administrator accounts.",
    href: "/settings/admin",
    button: "Open",
    icon: Users,
  },
  {
    title: "Security",
    description:
      "Review authentication and security settings.",
    href: "/settings/security",
    button: "View",
    icon: Shield,
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Settings
        </h1>

        <p className="mt-2 text-sm sm:text-base text-slate-500">
          Manage your account and application settings.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
        {settingsCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border bg-white p-4 sm:p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Icon size={24} />
              </div>

              <h2 className="text-base sm:text-lg font-semibold">
                {item.title}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {item.description}
              </p>

              <Link href={item.href}>
                <Button className="mt-6 text-sm">
                  {item.button}
                </Button>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}