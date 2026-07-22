import { Card, CardContent } from "../ui/card";
import { dashboardStats } from "../../constants/dashboard";
import StatsCard from "./StatsCard";
export default function DashboardCards() {
  return(
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {dashboardStats.map((item)=>(
        <StatsCard 
          key={item.title} 
          title={item.title} 
          value={item.value} 
          description={item.description} 
          icon={<item.icon size={28}/>}
         />
      ))}
    </div>
  )
}