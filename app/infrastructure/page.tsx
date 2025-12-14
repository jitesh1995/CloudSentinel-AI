"use client";

const nodes = Array.from({ length: 48 }, (_, i) => ({
    id: i,
    status: Math.random() > 0.95 ? "critical" : Math.random() > 0.8 ? "warning" : "healthy",
    load: Math.floor(Math.random() * 100),
}));

export default function InfrastructurePage() {
    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white">Cluster Topology</h1>
                    <p className="text-slate-400 mt-2">Visualizing 48 active pods across 3 service regions.</p>
                </div>
                <div className="flex gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-sm" /> Healthy</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-yellow-500 rounded-sm" /> High Load</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded-sm" /> Critical</div>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
                <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4">
                    {nodes.map((node) => (
                        <div
                            key={node.id}
                            className={`
                        aspect-square rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-110
                        ${node.status === 'healthy' ? 'bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20' : ''}
                        ${node.status === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30 hover:bg-yellow-500/20' : ''}
                        ${node.status === 'critical' ? 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20 animate-pulse' : ''}
                    `}
                            title={`Node ${node.id} - Load: ${node.load}%`}
                        >
                            <div className={`w-2 h-2 rounded-full mb-1 
                         ${node.status === 'healthy' ? 'bg-emerald-500' : ''}
                         ${node.status === 'warning' ? 'bg-yellow-500' : ''}
                         ${node.status === 'critical' ? 'bg-red-500' : ''}
                    `} />
                            <span className="text-[10px] text-slate-400 font-mono">POD-{node.id}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
