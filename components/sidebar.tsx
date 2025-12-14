"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    ShieldAlert,
    LayoutDashboard,
    Activity,
    Zap,
    Settings,
    Server,
    Lock,
} from "lucide-react";

const routes = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/",
        color: "text-sky-500",
    },
    {
        label: "Threat Map",
        icon: ShieldAlert,
        href: "/threats",
        color: "text-red-500",
    },
    {
        label: "Live Metrics",
        icon: Activity,
        href: "/metrics",
        color: "text-green-500",
    },
    {
        label: "Auto-Healing",
        icon: Zap,
        href: "/healing",
        color: "text-amber-500",
    },
    {
        label: "Infrastructure",
        icon: Server,
        href: "/infrastructure",
        color: "text-violet-500",
    },
    {
        label: "Security",
        icon: Lock,
        href: "/security",
        color: "text-pink-500",
    },
    {
        label: "Settings",
        icon: Settings,
        href: "/settings",
        color: "text-gray-500",
    },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="space-y-4 py-4 flex flex-col h-full bg-[#111827] text-white border-r border-slate-800">
            <div className="px-3 py-2 flex-1">
                <Link href="/" className="flex items-center pl-3 mb-14">
                    <div className="relative w-8 h-8 mr-4">
                        <ShieldAlert className="w-8 h-8 text-blue-500" />
                        <div className="absolute inset-0 bg-blue-500 blur-lg opacity-40 animate-pulse" />
                    </div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 text-transparent bg-clip-text">
                        CloudSentinel
                    </h1>
                </Link>
                <div className="space-y-1">
                    {routes.map((route) => (
                        <Link
                            key={route.href}
                            href={route.href}
                            className={cn(
                                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition",
                                pathname === route.href
                                    ? "text-white bg-white/10"
                                    : "text-gray-400"
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                                {route.label}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <div className="px-3 py-2">
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-800">
                    <p className="text-xs text-slate-400 mb-2">System Status</p>
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-emerald-500 font-medium text-sm">
                            Operational
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
