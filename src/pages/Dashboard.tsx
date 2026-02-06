import { MainLayout } from '@/components/layout/MainLayout';
import { ThreatMetricCard } from '@/components/dashboard/ThreatMetricCard';
import { ThreatTimeline } from '@/components/dashboard/ThreatTimeline';
import { RecentAlerts } from '@/components/dashboard/RecentAlerts';
import { ThreatDistribution } from '@/components/dashboard/ThreatDistribution';
import { ActiveInvestigations } from '@/components/dashboard/ActiveInvestigations';
import { MitreAttackMap } from '@/components/dashboard/MitreAttackMap';
import { LiveFeed } from '@/components/dashboard/LiveFeed';
import { AlertTriangle, Shield, Bug, Activity, Target, Clock } from 'lucide-react';

export default function Dashboard() {
  return (
    <MainLayout title="Dashboard" subtitle="Real-time threat monitoring and analysis">
      <div className="space-y-6 animate-fade-in">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          <ThreatMetricCard
            title="Active Threats"
            value="24"
            change="+5 from yesterday"
            changeType="increase"
            icon={AlertTriangle}
            severity="critical"
          />
          <ThreatMetricCard
            title="Open Alerts"
            value="142"
            change="-12% this week"
            changeType="decrease"
            icon={Shield}
            severity="high"
          />
          <ThreatMetricCard
            title="IOCs Detected"
            value="1,847"
            change="+234 today"
            changeType="increase"
            icon={Bug}
            severity="medium"
          />
          <ThreatMetricCard
            title="Hunt Queries"
            value="38"
            change="Running now"
            changeType="neutral"
            icon={Target}
            severity="info"
          />
          <ThreatMetricCard
            title="Events/min"
            value="12.5K"
            change="Normal traffic"
            changeType="neutral"
            icon={Activity}
            severity="low"
          />
          <ThreatMetricCard
            title="Avg Response"
            value="4.2m"
            change="-18% improved"
            changeType="decrease"
            icon={Clock}
            severity="info"
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <ThreatTimeline />
            <MitreAttackMap />
          </div>
          
          {/* Right Column - Live Feed & Distribution */}
          <div className="space-y-6">
            <LiveFeed />
            <ThreatDistribution />
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentAlerts />
          <ActiveInvestigations />
        </div>
      </div>
    </MainLayout>
  );
}
