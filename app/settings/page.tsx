"use client";

import { useState } from "react";
import { ToggleLeft, ToggleRight, Save } from "lucide-react";

export default function SettingsPage() {
    const [autoRemediation, setAutoRemediation] = useState(true);
    const [destructiveActions, setDestructiveActions] = useState(false);

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">System Configuration</h1>
                <p className="text-slate-400 mt-2">Manage autonomous agent behavior and notification preferences.</p>
            </div>

            <div className="max-w-2xl space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Autonomous Response</h3>
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-white font-medium">Enable Auto-Remediation</h4>
                                <p className="text-sm text-slate-400">Allow AI to execute read-only fixes (Restart, Clear Cache).</p>
                            </div>
                            <button onClick={() => setAutoRemediation(!autoRemediation)}>
                                {autoRemediation ? (
                                    <ToggleRight className="w-10 h-10 text-emerald-500 transition-colors" />
                                ) : (
                                    <ToggleLeft className="w-10 h-10 text-slate-600 transition-colors" />
                                )}
                            </button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-white font-medium">Destructive Actions</h4>
                                <p className="text-sm text-slate-400">Allow AI to terminate instances or drop databases.</p>
                            </div>
                            <button onClick={() => setDestructiveActions(!destructiveActions)}>
                                {destructiveActions ? (
                                    <ToggleRight className="w-10 h-10 text-emerald-500 transition-colors" />
                                ) : (
                                    <ToggleLeft className="w-10 h-10 text-slate-600 transition-colors" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Notification Channels</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-500" />
                            <span className="text-slate-300">Email Alerts</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-500" />
                            <span className="text-slate-300">Slack Integration</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <input type="checkbox" className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-500" />
                            <span className="text-slate-300">PagerDuty</span>
                        </div>
                    </div>
                </div>

                <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors">
                    <Save className="w-4 h-4" /> Save Configuration
                </button>
            </div>
        </div>
    );
}
