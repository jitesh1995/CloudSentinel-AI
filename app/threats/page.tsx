"use client";

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Badge } from "@/components/ui/badge";

const threatData = [
    { subject: 'DDoS', A: 120, fullMark: 150 },
    { subject: 'SQL Injection', A: 98, fullMark: 150 },
    { subject: 'XSS', A: 86, fullMark: 150 },
    { subject: 'Brute Force', A: 99, fullMark: 150 },
    { subject: 'Malware', A: 85, fullMark: 150 },
    { subject: 'Phishing', A: 65, fullMark: 150 },
];

const activeThreats = [
    { id: 1, type: "DDoS Attack", source: "192.168.0.101", region: "North America", severity: "critical" },
    { id: 2, type: "Port Scanning", source: "10.0.0.55", region: "Asia Pacific", severity: "high" },
    { id: 3, type: "Suspicious Login", source: "Auth Service", region: "Europe", severity: "medium" },
];

export default function ThreatMapPage() {
    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Global Threat Intelligence</h1>
                <p className="text-slate-400 mt-2">Real-time vector analysis and attack surface monitoring.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Radar Chart */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-[400px]">
                    <h2 className="text-xl font-semibold text-white mb-4">Attack Vector Analysis</h2>
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={threatData}>
                            <PolarGrid stroke="#334155" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                            <Radar
                                name="Threat Intensity"
                                dataKey="A"
                                stroke="#ef4444"
                                strokeWidth={3}
                                fill="#ef4444"
                                fillOpacity={0.4}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>

                {/* Active Threats List */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-xl font-semibold text-white mb-4">Active Interceptions</h2>
                    <div className="space-y-4">
                        {activeThreats.map((threat) => (
                            <div key={threat.id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-800 hover:border-red-500/50 transition-colors">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-white">{threat.type}</span>
                                        <Badge variant={threat.severity === 'critical' ? 'destructive' : 'warning'}>
                                            {threat.severity}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-slate-400 mt-1">Source: {threat.source} | {threat.region}</p>
                                </div>
                                <div className="animate-pulse">
                                    <div className="h-2 w-2 rounded-full bg-red-500" />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                        <p className="text-sm text-blue-400">
                            <span className="font-bold">AI Insight:</span> DDoS patterns detected originating from known botnet signatures. Firewall rules automatically updated.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
