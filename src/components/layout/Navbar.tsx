import { Bell, Search } from "lucide-react";
import { Input } from "../ui/input";
import { getCurrentAdmin } from "@/actions/profile.actions";
import SearchBar from "./SearchBar";
import NotificationDropDown from "./NotificationDropDown";
import SidebarToggle from "./SidebarToggle";

export default async function Navbar() {
  const admin = await getCurrentAdmin();
  return(
    <header className="flex h-16 items-center gap-2 sm:gap-4 border-b border-slate-200 bg-white/80 backdrop-blur-sm px-3 sm:px-6 sticky top-0 z-40">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <SidebarToggle />
        <div className="relative w-full sm:w-64 md:w-80 min-w-0">
          <SearchBar/>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-slate-200">
          <NotificationDropDown/>
        </div>
        
    
      <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-slate-200">
        <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 font-semibold text-white shadow-sm text-sm sm:text-base">
          {admin?.name?.charAt(0).toUpperCase() ?? "A"}
        </div>
        <div className="hidden sm:block min-w-0">
          <p className="font-medium text-slate-900 text-sm truncate max-w-[140px]">{admin?.name ?? "Admin"}</p>
          <p className="text-xs text-slate-500 truncate max-w-[140px]">
            {admin?.email ?? "admin@mail.ai"}
          </p>
        </div>
      </div>
      </div>
    </header>
  )
}