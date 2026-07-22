import { ReactNode } from "react";
import { Card, CardContent } from "../ui/card";

interface StatsCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  description: string;
}

export default function StatsCard({
    title,
    value,
    icon,
    description,
}: StatsCardProps) {
    return(
        <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <CardContent className="flex items-center justify-between p-6">
                <div>
                    <p className="text-sm text-slate-500">
                        {title}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold">
                        {value}
                    </h2>
                    <p className="mt-2 text-xs text-slate-400">
                        {description}
                    </p>
                </div>
                <div className="rounded-xl bg-blue-100 p-4 text-blue-600">
                    {icon}
                </div>
            </CardContent>
        </Card>
    )
}