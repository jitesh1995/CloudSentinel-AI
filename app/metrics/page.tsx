"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Cpu, Server, Wifi, type LucideIcon } from "lucide-react";

// Mock Data Generators
const generateData = () =>
    Array.from({ length: 20 }, (_, i) => ({
        time: `${i}:00`,
        cpu: 30 + Math.random() * 20 + (i === 15 ? 40 : 0), // Spike at 15
        memory: 40 + Math.random() * 10,
        network: 20 + Math.random() * 50,
    }));

const data = generateData();

type MetricCardProps = {
    title: string;
    value: string;
    icon: LucideIcon;
    color: string;
};

const MetricCard = ({ title, value, icon: Icon, color }: MetricCardProps) => (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-slate-400 text-sm font-medium">{title}</p>
                <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
            </div>
            <div className={`p-3 rounded-lg bg-${color}-500/10`}>
                <Icon className={`w-6 h-6 text-${color}-500`} />
            </div>
        </div>
        <div className="mt-4">
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full bg-${color}-500 w-3/4 rounded-full animate-pulse`} />
            </div>
        </div>
    </div>
);

export default function MetricsPage() {
    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Live Cluster Metrics</h1>
                <p className="text-slate-400 mt-2">Granular performance telemetry for all active nodes.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard title="Avg CPU Usage" value="42%" icon={Cpu} color="blue" />
                <MetricCard title="Memory Allocation" value="64GB" icon={Server} color="purple" />
                <MetricCard title="Network Throughput" value="1.2 GB/s" icon={Wifi} color="emerald" />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-[500px]">
                <h2 className="text-xl font-semibold text-white mb-6">Aggregate Performance History</h2>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="time" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Line type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} name="CPU %" dot={false} />
                        <Line type="monotone" dataKey="memory" stroke="#a855f7" strokeWidth={2} name="Memory %" dot={false} />
                        <Line type="monotone" dataKey="network" stroke="#10b981" strokeWidth={2} name="Net (MB/s)" dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
