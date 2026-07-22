import DashboardCards from "@/components/dashboard/DashboardCards";
import RecentTenants from "@/components/dashboard/RecentTenants";

export default function DashboardPage() {
  return(
    <div className="space-y-8">
        <div>
      <h1 className="text-3xl font-bold text-slate-800">
        Dashboard
      </h1>

      <p className="mt-2 text-slate-800">
        Welcome to the Mailin Tenant Management System.
      </p>
    </div>
    <DashboardCards />
    <RecentTenants />
    </div>
  )
}