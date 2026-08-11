import BulkProviderImport from "@/components/providers/BulkProviderImport";
import ProviderForm from "@/components/providers/ProviderForm";

export default function AddProviderPage() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Add Provider
        </h1>

        <p className="text-slate-500">
          Create a new provider
        </p>
      </div>

      
      <div className="space-y-6">
        <BulkProviderImport />
        <ProviderForm />
        
        
      </div>

    </div>
  );
}