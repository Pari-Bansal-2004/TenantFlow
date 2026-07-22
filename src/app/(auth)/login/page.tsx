import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left Section */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-blue-700 to-slate-900 text-white p-10">

        <h1 className="text-5xl font-bold">
          Mailin Admin
        </h1>

        <p className="mt-6 max-w-md text-center text-lg text-slate-200">
          Securely manage all your tenants from one place with a modern admin dashboard.
        </p>

      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center bg-slate-100 p-6">
        <LoginForm />
      </div>

    </div>
  );
}