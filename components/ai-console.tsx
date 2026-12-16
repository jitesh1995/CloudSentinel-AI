"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal } from "lucide-react";

const logs = [
    { text: "Initializing Autonomous Agent...", type: "info" },
    { text: "Connected to Kubernetes Cluster (us-east-1)", type: "info" },
    { text: "Monitoring active pods: 342", type: "info" },
    { text: "Analyzing traffic patterns...", type: "info" },
    { text: "WARNING: Latency spike detected in payment-service", type: "warning" },
    { text: "AI Analysis: High probability of database lock contention.", type: "analysis" },
    { text: "Generating remediation plan...", type: "analysis" },
    { text: "Executing: Scale up Read Replicas (+2 instances)", type: "action" },
    { text: "Waiting for health check...", type: "info" },
    { text: "SUCCESS: Latency stabilized to <20ms.", type: "success" },
    { text: "Resuming standard watch mode.", type: "info" },
];

// `time` is recorded once, when the line appears. Formatting the clock during render instead
// would rewrite every earlier line's timestamp each time a new one arrived.
type VisibleLog = (typeof logs)[number] & { time: string };

export const AIConsole = () => {
    const [visibleLogs, setVisibleLogs] = useState<VisibleLog[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let delay = 0;
        const timers = logs.map((log) => {
            delay += Math.random() * 800 + 500; // Random delay
            return setTimeout(() => {
                const time = new Date().toLocaleTimeString();
                setVisibleLogs((prev) => [...prev, { ...log, time }]);
            }, delay);
        });

        // Cancel lines still pending on unmount. Without this, React Strict Mode's extra
        // mount in development left two sets of timers running and printed every line twice.
        return () => timers.forEach(clearTimeout);
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [visibleLogs]);

    return (
        <div className="bg-black border border-slate-800 rounded-xl overflow-hidden font-mono text-sm h-[300px] flex flex-col shadow-2xl shadow-blue-900/10">
            <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-blue-400" />
                    <span className="text-slate-300 font-medium">CloudSentinel Neural Core</span>
                </div>
                <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500/20 border border-red-500/40" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                    <div className="h-3 w-3 rounded-full bg-green-500/20 border border-green-500/40" />
                </div>
            </div>
            <div
                ref={scrollRef}
                className="p-4 space-y-2 overflow-y-auto flex-1 custom-scrollbar"
            >
                {visibleLogs.map((log, i) => (
                    <div key={i} className="animate-in fade-in slide-in-from-left-2 duration-300">
                        <span className="text-slate-600 mr-3">
                            [{log.time}]
                        </span>
                        <span
                            className={
                                log.type === 'warning' ? 'text-yellow-400' :
                                    log.type === 'error' ? 'text-red-500' :
                                        log.type === 'success' ? 'text-emerald-400' :
                                            log.type === 'action' ? 'text-purple-400 font-bold' :
                                                log.type === 'analysis' ? 'text-blue-400' :
                                                    'text-slate-300'
                            }
                        >
                            {log.type === 'analysis' && '🧠 '}
                            {log.type === 'action' && '⚡ '}
                            {log.text}
                        </span>
                    </div>
                ))}
                <div className="animate-pulse text-blue-500">_</div>
            </div>
        </div>
    );
};
