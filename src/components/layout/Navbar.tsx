import { Bell, Search } from "lucide-react";
import { Input } from "../ui/input";

export default function Navbar() {
  return(
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div className="relative w-80">
        <Search 
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
        <Input
          placeholder="Search..."
          className="pl-10"
        />
      </div>
      <div className="flex items-center gap-5">
        <button className="rounded-full p-2 hover-bg-slate-100">
          <Bell size={20} />
        </button>
    
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ble-600 font-semibold text-white">
          A
        </div>
        <div>
          <p className="font-medium">Admin</p>
          <p className="text-xs text-slate-500">
            admin@mail.ai
          </p>
        </div>
      </div>
      </div>
    </header>
  )
}