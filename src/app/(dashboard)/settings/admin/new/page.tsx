import AdminCreateForm from "@/components/admin/AdminCreateForm";

export default function NewAdminPage() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Add Admin
        </h1>

        <p className="text-slate-500">
          Create a new administrator account.
        </p>
      </div>

      <AdminCreateForm/>

    </div>
  );
}