"use client";

import { logoutAdmin } from "@/actions/logout-actions";
import { Building2, LayoutDashboard, LogOut, Server, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Providers",
    href: "/providers",
    icon: Server,
  },
  {
    title: "Tenants",
    href: "/tenants",
    icon: Building2,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [ isPending, startTransition] = useTransition();
  const handleLogout = () => {
    startTransition(async () => {
      const result = await logoutAdmin();
      if (result.success) {
        router.replace("/login");
        router.refresh();
      }
    });
  };
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 text-slate-200 sticky top-0">
      <div className="border-b border-slate-800 p-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Server size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Mailin Admin</h1>
            <p className="mt-0.5 text-xs text-slate-400">Tenant Management</p>
          </div>
        </div>
      </div>

      <nav className="mt-6 flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
                isActive 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
              }`}
            >
              <Icon size={18} className={isActive ? "text-white" : "text-slate-400 group-hover:text-white transition-colors"} />
              {item.title}
              {isActive && <div className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all"
        onClick={handleLogout}
        disabled={isPending}
        >
          <LogOut size={18} className="text-slate-400 hover:text-white transition-colors" />
          {isPending ? "Logging out..." : "Logout"}
        </button>
      </div>
    </aside>
  );
}
