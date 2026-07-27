import { ReactNode } from "react";
import { Card, CardContent } from "../ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  description: string;
  iconBg?: string;
  iconColor?: string;
  trend?: string;
  trendUp?: boolean;
}

export default function StatsCard({
    title,
    value,
    icon,
    description,
    iconBg = "bg-blue-100",
    iconColor = "text-blue-600",
    trend,
    trendUp = true,
}: StatsCardProps) {
    return(
        <Card className="group transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 border border-slate-200/50 bg-white">
            <CardContent className="p-5">
                <div className="flex items-start justify-between">
                    <div className="space-y-3">
                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                {title}
                            </p>
                            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
                                {value}
                            </h2>
                        </div>
                        <div className="flex items-center gap-2">
                            {trend && (
                                <div className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                                    trendUp 
                                        ? "bg-emerald-50 text-emerald-700" 
                                        : "bg-rose-50 text-rose-700"
                                }`}>
                                    {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                    {trend}
                                </div>
                            )}
                            <p className="text-xs text-slate-400">
                                {description}
                            </p>
                        </div>
                    </div>
                    <div className={`rounded-2xl ${iconBg} p-3.5 ${iconColor} transition-transform duration-300 group-hover:scale-110`}>
                        {icon}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}