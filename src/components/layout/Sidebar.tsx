"use client";

import { logoutAdmin } from "@/actions/logout-actions";
import { Building2, LayoutDashboard, LogOut, Server, Settings, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useTransition, useState } from "react";

const ATTR = "data-sidebar-open";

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

function closeSidebar() {
  if (typeof document === "undefined") return;
  document.documentElement.removeAttribute(ATTR);
  document.body.style.overflow = "";
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onChange = () => {
      setOpen(document.documentElement.getAttribute(ATTR) === "true");
    };
    onChange();
    const obs = new MutationObserver(onChange);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: [ATTR] });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSidebar();
    };
    window.addEventListener("keydown", onKey);

    const mql = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (mql.matches) closeSidebar();
    };
    if (typeof (mql as any).addEventListener === "function") {
      mql.addEventListener("change", onResize);
    } else {
      (mql as any).addListener(onResize);
    }

    return () => {
      obs.disconnect();
      window.removeEventListener("keydown", onKey);
      if (typeof (mql as any).removeEventListener === "function") {
        mql.removeEventListener("change", onResize);
      } else {
        (mql as any).removeListener(onResize);
      }
    };
  }, []);

  useEffect(() => {
    closeSidebar();
  }, [pathname]);

  const handleLogout = () => {
    startTransition(async () => {
      const result = await logoutAdmin();
      if (result.success) {
        closeSidebar();
        router.replace("/login");
        router.refresh();
      }
    });
  };

  const SidebarContent = (
    <aside
      id="mobile-sidebar-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Sidebar navigation"
      className="flex h-full w-64 flex-col border-r border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 text-slate-200 md:border-r-0"
    >
      <div className="border-b border-slate-800 p-6 relative">
        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close sidebar"
          className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800/60 hover:text-white transition md:hidden focus:outline-none focus:ring-2 focus:ring-blue-500/40"
        >
          <X size={20} />
        </button>
        <div className="flex items-center gap-3 pr-10 md:pr-0">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/20 ring-1 ring-white/10">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              aria-hidden="true"
            >
              <path
                d="M4 7.5C4 6.67157 4.67157 6 5.5 6H18.5C19.3284 6 20 6.67157 20 7.5V16.5C20 17.3284 19.3284 18 18.5 18H5.5C4.67157 18 4 17.3284 4 16.5V7.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M6.5 9L12 13L17.5 9"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-lg font-semibold tracking-tight text-white leading-none">
              Mailin
            </div>
            <p className="mt-1 text-xs text-slate-400 leading-none">
              Tenant Management
            </p>
          </div>
        </div>
      </div>

      <nav className="mt-6 flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => closeSidebar()}
              className={`group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
              }`}
            >
              <Icon
                size={18}
                className={
                  isActive
                    ? "text-white"
                    : "text-slate-400 group-hover:text-white transition-colors"
                }
              />
              {item.title}
              {isActive && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          onClick={handleLogout}
          disabled={isPending}
        >
          <LogOut
            size={18}
            className="text-slate-400 hover:text-white transition-colors"
          />
          {isPending ? "Logging out..." : "Logout"}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden md:flex md:w-64 md:flex-shrink-0 md:self-stretch md:border-r md:border-slate-800 md:bg-gradient-to-b md:from-slate-900 md:to-slate-950">
        {SidebarContent}
      </div>

      <div
        className={`fixed inset-0 z-50 md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          onClick={closeSidebar}
          className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        />
        <div
          className={`absolute left-0 top-0 h-full shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {SidebarContent}
        </div>
      </div>
    </>
  );
}
