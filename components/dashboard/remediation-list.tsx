import { Badge } from "@/components/ui/badge";
import { CheckCircle2, RefreshCcw, ShieldCheck } from "lucide-react";

const events = [
    {
        id: 1,
        action: "Auto-Scaled Pods",
        target: "backend-service-prod",
        time: "2 mins ago",
        status: "success",
        icon: RefreshCcw,
    },
    {
        id: 2,
        action: "Blocked Malicious IP",
        target: "192.168.x.x",
        time: "5 mins ago",
        status: "success",
        icon: ShieldCheck,
    },
    {
        id: 3,
        action: "Memory Leak Patch",
        target: "worker-node-04",
        time: "12 mins ago",
        status: "success",
        icon: CheckCircle2,
    },
];

export const RemediationList = () => {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full">
            <h2 className="text-lg font-semibold text-white mb-4">
                Recent AI Remediations
            </h2>
            <div className="space-y-4">
                {events.map((event) => (
                    <div
                        key={event.id}
                        className="flex items-center p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                    >
                        <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center mr-4">
                            <event.icon className="w-5 h-5 text-emerald-500" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-white">{event.action}</p>
                            <p className="text-xs text-slate-400">{event.target}</p>
                        </div>
                        <div className="text-right">
                            <Badge variant="success" className="mb-1">
                                Resolved
                            </Badge>
                            <p className="text-xs text-slate-500">{event.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
