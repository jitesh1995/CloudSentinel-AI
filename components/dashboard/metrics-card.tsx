"use client";

import { LucideIcon } from "lucide-react";

interface MetricsCardProps {
    label: string;
    value: string;
    subValue?: string;
    icon: LucideIcon;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
}

export const MetricsCard = ({
    label,
    value,
    subValue,
    icon: Icon,
    trend,
    trendValue,
}: MetricsCardProps) => {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group hover:border-blue-500/50 transition-all">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-400">{label}</p>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white">{value}</span>
                        {subValue && (
                            <span className="text-xs text-slate-500">{subValue}</span>
                        )}
                    </div>
                </div>
                <div className="p-3 bg-blue-500/10 rounded-full group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                </div>
            </div>
            {trend && (
                <div className="mt-4 flex items-center text-xs">
                    <span
                        className={
                            trend === "up"
                                ? "text-emerald-500"
                                : trend === "down"
                                    ? "text-rose-500"
                                    : "text-slate-500"
                        }
                    >
                        {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
                    </span>
                    <span className="text-slate-500 ml-1">vs last hour</span>
                </div>
            )}

            {/* Decorative Glow */}
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
        </div>
    );
};
