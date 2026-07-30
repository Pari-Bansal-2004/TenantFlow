import { Bell, Search } from "lucide-react";
import { Input } from "../ui/input";
import { getCurrentAdmin } from "@/actions/profile.actions";
import SearchBar from "./SearchBar";

export default async function Navbar() {
  const admin = await getCurrentAdmin();
  return(
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-sm px-6 sticky top-0 z-40">
      <div className="relative w-80">
        <SearchBar/>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 text-slate-600 hover:bg-slate-100 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500"></span>
        </button>
    
      <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 font-semibold text-white shadow-sm">
          {admin?.name?.charAt(0).toUpperCase() ?? "A"}
        </div>
        <div>
          <p className="font-medium text-slate-900">{admin?.name ?? "Admin"}</p>
          <p className="text-xs text-slate-500">
            {admin?.email ?? "admin@mail.ai"}
          </p>
        </div>
      </div>
      </div>
    </header>
  )
}