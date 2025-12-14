"use client";

import { Activity, Shield, Cpu, Zap } from "lucide-react";
import { MetricsCard } from "@/components/dashboard/metrics-card";
import { ThreatMonitor } from "@/components/dashboard/threat-monitor";
import { RemediationList } from "@/components/dashboard/remediation-list";
import { AIConsole } from "@/components/ai-console";

export default function Home() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Mission Control</h1>
        <p className="text-slate-400 mt-2">
          Autonomous Infrastructure Overwatch & Security
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricsCard
          label="System Health"
          value="98.2%"
          subValue="All Systems Normal"
          icon={Activity}
          trend="up"
          trendValue="0.4%"
        />
        <MetricsCard
          label="Active Threats"
          value="0"
          subValue="2 blocked recently"
          icon={Shield}
          trend="down"
          trendValue="100%"
        />
        <MetricsCard
          label="AI Agents Active"
          value="12"
          subValue="Monitoring 4 Regions"
          icon={Cpu}
          trend="neutral"
          trendValue="0"
        />
        <MetricsCard
          label="Remediations This Week"
          value="143"
          subValue="Auto-resolved incidents"
          icon={Zap}
          trend="up"
          trendValue="12%"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 h-[400px]">
        <div className="col-span-4 h-full">
          <ThreatMonitor />
        </div>
        <div className="col-span-3 h-full">
          <RemediationsListWrapper />
        </div>
      </div>

      <div className="grid gap-4">
        <h2 className="text-xl font-bold text-white">Live AI Agent Activity</h2>
        <AIConsole />
      </div>
    </div>
  );
}

function RemediationsListWrapper() {
  return <RemediationList />
}
