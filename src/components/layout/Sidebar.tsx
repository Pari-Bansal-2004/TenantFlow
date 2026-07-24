"use client";

import { Building2, LayoutDashboard, LogOut, Server, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-6">
        <h1 className="text-2xl font-bold text-blue-400">Mailin Admin</h1>
        <p className="mt-1 text-xs text-slate-400">Tenant Management</p>
      </div>

      <nav className="mt-6 flex-1 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                pathname === item.href ? "bg-blue-600 text-white" : "hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-700 p-4">
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 hover:bg-slate-800">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
