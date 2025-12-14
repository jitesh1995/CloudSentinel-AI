"use client";

import { CheckCircle2, AlertTriangle, PlayCircle, Clock } from "lucide-react";

const healingLogs = [
    { id: 1, time: "10:42:33 AM", event: "Memory Leak Detected in 'Payment-Service'", action: "Restarted Pod", status: "Resolved", duration: "2s" },
    { id: 2, time: "10:40:12 AM", event: "Database Connection Pool Exhausted", action: "Scaled Read Replicas (+2)", status: "Resolved", duration: "15s" },
    { id: 3, time: "10:35:00 AM", event: "High Latency in US-East-1", action: "Rerouted Traffic to US-West-2", status: "Resolved", duration: "450ms" },
    { id: 4, time: "10:15:22 AM", event: "Disk Usage > 90% on Log Server", action: "Compressed & Archived Old Logs", status: "Resolved", duration: "5s" },
];

export default function AutoHealingPage() {
    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Autonomous Healing Logs</h1>
                <p className="text-slate-400 mt-2">Historical record of self-correction actions taken by the AI agent.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="grid grid-cols-5 p-4 bg-slate-800/50 text-slate-400 text-sm font-medium border-b border-slate-800">
                    <div className="col-span-1">Timestamp</div>
                    <div className="col-span-2">Issue Detected</div>
                    <div className="col-span-1">Action Excecuted</div>
                    <div className="col-span-1 text-right">Status</div>
                </div>
                <div className="divide-y divide-slate-800">
                    {healingLogs.map((log) => (
                        <div key={log.id} className="grid grid-cols-5 p-4 items-center hover:bg-slate-800/30 transition-colors group">
                            <div className="col-span-1 flex items-center text-slate-300 gap-2">
                                <Clock className="w-4 h-4 text-blue-500" />
                                {log.time}
                            </div>
                            <div className="col-span-2 text-white font-medium flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-yellow-500" />
                                {log.event}
                            </div>
                            <div className="col-span-1 text-blue-400 text-sm flex items-center gap-2">
                                <PlayCircle className="w-4 h-4" />
                                {log.action}
                            </div>
                            <div className="col-span-1 text-right flex items-center justify-end gap-2 text-emerald-500 font-bold text-sm">
                                <CheckCircle2 className="w-5 h-5" />
                                {log.status}
                                <span className="text-slate-500 font-normal text-xs">({log.duration})</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* AI Summary Block */}
            <div className="bg-gradient-to-r from-blue-900/20 to-emerald-900/20 border border-blue-500/30 p-6 rounded-xl flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                    <div className="w-6 h-6 animate-pulse bg-blue-500 rounded-full" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white">Agent Retrospective</h3>
                    <p className="text-slate-300 mt-1 max-w-4xl">
                        The agent has resolved <span className="text-white font-bold">4 critical incidents</span> in the last hour, saving an estimated <span className="text-white font-bold">28 minutes</span> of downtime. Pattern analysis suggests optimizing <code>payment-service</code> memory allocation to prevent recurrence.
                    </p>
                </div>
            </div>
        </div>
    );
}
