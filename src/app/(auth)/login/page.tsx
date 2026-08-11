import LoginForm from "@/components/auth/LoginForm";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left Section */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-blue-700 to-slate-900 text-white p-10">

        <Image src="/images/mailin-logo.png" alt="Mailin" width={180} height={60} className="mx-auto mb-6" />

        <h1 className="text-4xl xl:text-5xl font-bold text-center">
          Mailin Admin
        </h1>

        <p className="mt-6 max-w-md text-center text-base xl:text-lg text-slate-200">
          Securely manage all your tenants from one place with a modern admin dashboard.
        </p>

      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center bg-slate-100 p-4 sm:p-6">
        <LoginForm />
      </div>

    </div>
  );
}