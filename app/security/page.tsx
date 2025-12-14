"use client";

import { ShieldCheck, Lock, Users, Key } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SecurityPage() {
    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Security Audit</h1>
                <p className="text-slate-400 mt-2">Active compliance monitoring and access control.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Active Firewall Rules</h3>
                        <div className="space-y-3">
                            {['Allow HTTPS (443)', 'Allow SSH (22) - Internal Only', 'Block All Inbound (Default)'].map((rule, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                                    <span className="text-slate-300 flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4 text-emerald-500" /> {rule}
                                    </span>
                                    <Badge variant="success">Active</Badge>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Recent Access Logs</h3>
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
                                <tr>
                                    <th className="px-4 py-2">User</th>
                                    <th className="px-4 py-2">Action</th>
                                    <th className="px-4 py-2">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                <tr>
                                    <td className="px-4 py-3 text-white">admin@cloudsentinel.ai</td>
                                    <td className="px-4 py-3 text-slate-400">Modified Scaling Policy</td>
                                    <td className="px-4 py-3 text-emerald-500">Authorized</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-white">unknown_actor</td>
                                    <td className="px-4 py-3 text-slate-400">API Access Key</td>
                                    <td className="px-4 py-3 text-red-500">Denied</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-500/30 rounded-xl p-8 text-center">
                        <div className="mx-auto w-24 h-24 rounded-full border-4 border-emerald-500 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                            <span className="text-3xl font-bold text-white">A+</span>
                        </div>
                        <h3 className="text-xl font-bold text-white">Security Score</h3>
                        <p className="text-slate-400 text-sm mt-2">Your architecture adheres to 98% of best practices.</p>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Vulnerability Scan</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-300">Container Images</span>
                                    <span className="text-emerald-500">Clean</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full"><div className="h-full w-full bg-emerald-500 rounded-full" /></div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-300">Dependencies</span>
                                    <span className="text-yellow-500">2 Warnings</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full"><div className="h-full w-[95%] bg-yellow-500 rounded-full" /></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
