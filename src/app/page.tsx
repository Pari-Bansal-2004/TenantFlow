import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  LayoutDashboard,
  LockKeyhole,
  Bell,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Tenant Management",
    description:
      "Manage tenant credentials, domains, status, assignments and lifecycle details from one place.",
  },
  {
    icon: Building2,
    title: "Provider Management",
    description:
      "Organize and manage all your service providers with their websites and details.",
  },
  {
    icon: FileSpreadsheet,
    title: "Bulk Import",
    description:
      "Import thousands of tenants and providers using CSV or Excel files with validation.",
  },
  {
    icon: LayoutDashboard,
    title: "Smart Dashboard",
    description:
      "Get a quick overview of tenants, providers, active accounts and important statistics.",
  },
  {
    icon: Bell,
    title: "Notifications",
    description:
      "Stay informed about important actions and system activities with built-in notifications.",
  },
  {
    icon: LockKeyhole,
    title: "Secure Access",
    description:
      "Keep administrative data protected with authenticated and controlled access.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-15 w-30 overflow-hidden rounded-xl">
              <Image src="/images/mailin-logo.png" alt="Mailin Admin" fill priority sizes="120px" className="object-contain" />
            </div>

          </Link>

          <div>
            <span className="text-xl font-bold tracking-tight">
              Tenant Management Platform
            </span>
          </div>

          <Link
            href="/login"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Login
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:py-10">
          {/* Hero Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <CheckCircle2 size={16} />
              Powerful Tenant Management Platform
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Manage your{" "}
              <span className="text-blue-400">
                tenants
              </span>{" "}
              with confidence.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
              A centralized admin platform to manage tenants,
              providers, imports, notifications and operational
              data efficiently from one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/login"
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold transition hover:bg-blue-500"
              >
                Go to Dashboard
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#features"
                className="rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-slate-200 transition hover:bg-white/5"
              >
                Explore Features
              </a>
            </div>

            {/* Mini stats */}
            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-2xl font-bold">100%</p>
                <p className="mt-1 text-sm text-slate-500">
                  Centralized Management
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold">CSV / Excel</p>
                <p className="mt-1 text-sm text-slate-500">
                  Bulk Import Support
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold">Secure</p>
                <p className="mt-1 text-sm text-slate-500">
                  Admin Access
                </p>
              </div>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 shadow-2xl shadow-blue-950/40 backdrop-blur">
              <div className="rounded-xl border border-white/10 bg-slate-900 p-5">
                {/* Fake dashboard top */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-3 w-24 rounded bg-white/10" />
                    <div className="mt-2 h-2 w-32 rounded bg-white/5" />
                  </div>

                  <div className="h-9 w-9 rounded-full bg-blue-500/20" />
                </div>

                {/* Cards */}
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {[
                    ["Total Providers", "24"],
                    ["Total Tenants", "1,248"],
                    ["Active Tenants", "1,102"],
                    ["Mailin Tenants", "864"],
                  ].map(([title, value]) => (
                    <div
                      key={title}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <p className="text-xs text-slate-500">
                        {title}
                      </p>
                      <p className="mt-2 text-2xl font-bold">
                        {value}
                      </p>
                      <div className="mt-3 h-1.5 w-16 rounded-full bg-blue-500/60" />
                    </div>
                  ))}
                </div>

                {/* Activity */}
                <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">
                      Recent Activity
                    </p>
                    <span className="text-xs text-emerald-400">
                      Live
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3"
                      >
                        <div className="h-7 w-7 rounded-lg bg-blue-500/10" />
                        <div className="flex-1">
                          <div className="h-2 w-28 rounded bg-white/10" />
                          <div className="mt-1.5 h-1.5 w-20 rounded bg-white/5" />
                        </div>
                        <div className="h-2 w-8 rounded bg-white/5" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-slate-900 px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                  <CheckCircle2 size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Import Completed
                  </p>
                  <p className="text-xs text-slate-500">
                    500 records processed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="bg-white py-24 text-slate-900"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Everything in one place
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight">
              Built for efficient administration
            </h2>

            <p className="mt-4 text-slate-500">
              Manage your complete tenant ecosystem without
              switching between multiple tools.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bulk Import Highlight */}
      <section className="bg-slate-50 py-18 text-slate-900">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <FileSpreadsheet size={26} />
            </div>

            <h2 className="mt-6 text-4xl font-bold tracking-tight">
              Import thousands of records effortlessly.
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-500">
              Upload your existing CSV or Excel data and let
              the platform validate, process and import records
              in controlled batches.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "CSV and Excel support",
                "Duplicate and data validation",
                "Provider and tenant relationship validation",
                "Batch processing for large datasets",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium"
                >
                  <CheckCircle2
                    size={18}
                    className="text-emerald-500"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <div className="space-y-4">
              {[
                ["01", "Upload File", "CSV / XLSX"],
                ["02", "Validate Data", "Required fields & duplicates"],
                ["03", "Process Records", "Batch-wise processing"],
                ["04", "Database Ready", "Securely stored"],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="flex items-center gap-4 rounded-xl border border-slate-100 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                    {number}
                  </div>

                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-slate-500">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-4xl font-bold tracking-tight">
            Ready to simplify tenant management?
          </h2>

          <p className="mt-4 text-slate-400">
            Access your centralized administration dashboard
            and manage everything from one place.
          </p>

          <Link
            href="/login"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-500"
          >
            Go to Dashboard
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950 py-6">
        <p className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Mailin Admin. All rights reserved.
        </p>
      </footer>
    </main>
  );
}