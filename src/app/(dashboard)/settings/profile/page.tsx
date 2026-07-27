import ProfileForm from "@/components/settings/ProfileForm";
import { getCurrentAdmin } from "@/actions/profile.actions";

export default async function ProfilePage() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return (
      <div className="text-red-500">
        Failed to load admin profile.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProfileForm admin={admin} />
    </div>
  );
}