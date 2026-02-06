import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Database,
  Server,
  Cloud,
  Shield,
  Globe,
  Activity,
  CheckCircle,
  XCircle,
  Clock,
  Plus,
  Settings,
  RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DataSource {
  id: string;
  name: string;
  type: 'siem' | 'edr' | 'network' | 'cloud' | 'custom';
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
  eventsPerSecond: number;
  lastEvent: string;
  health: number;
  icon: typeof Database;
}

const dataSources: DataSource[] = [
  {
    id: '1',
    name: 'Splunk Enterprise',
    type: 'siem',
    status: 'connected',
    eventsPerSecond: 12500,
    lastEvent: '< 1 sec ago',
    health: 98,
    icon: Database,
  },
  {
    id: '2',
    name: 'CrowdStrike Falcon',
    type: 'edr',
    status: 'connected',
    eventsPerSecond: 8400,
    lastEvent: '< 1 sec ago',
    health: 100,
    icon: Shield,
  },
  {
    id: '3',
    name: 'Zeek Network Sensor',
    type: 'network',
    status: 'connected',
    eventsPerSecond: 45000,
    lastEvent: '< 1 sec ago',
    health: 95,
    icon: Globe,
  },
  {
    id: '4',
    name: 'AWS CloudTrail',
    type: 'cloud',
    status: 'syncing',
    eventsPerSecond: 2100,
    lastEvent: '5 sec ago',
    health: 87,
    icon: Cloud,
  },
  {
    id: '5',
    name: 'Azure Monitor',
    type: 'cloud',
    status: 'connected',
    eventsPerSecond: 3200,
    lastEvent: '2 sec ago',
    health: 92,
    icon: Cloud,
  },
  {
    id: '6',
    name: 'Custom Syslog',
    type: 'custom',
    status: 'error',
    eventsPerSecond: 0,
    lastEvent: '15 min ago',
    health: 0,
    icon: Server,
  },
];

const typeStyles = {
  siem: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  edr: 'bg-green-500/10 text-green-400 border-green-500/30',
  network: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  cloud: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  custom: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
};

const statusConfig = {
  connected: { color: 'text-green-400', bg: 'bg-green-500', icon: CheckCircle },
  disconnected: { color: 'text-gray-400', bg: 'bg-gray-500', icon: XCircle },
  syncing: { color: 'text-yellow-400', bg: 'bg-yellow-500', icon: RefreshCw },
  error: { color: 'text-red-400', bg: 'bg-red-500', icon: XCircle },
};

export default function DataSources() {
  const totalEPS = dataSources.reduce((sum, ds) => sum + ds.eventsPerSecond, 0);
  const connectedCount = dataSources.filter(ds => ds.status === 'connected').length;
  const avgHealth = Math.round(dataSources.reduce((sum, ds) => sum + ds.health, 0) / dataSources.length);

  return (
    <MainLayout title="Data Sources" subtitle="Connected integrations and data feeds">
      <div className="space-y-6 animate-fade-in">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Database className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{dataSources.length}</p>
                <p className="text-xs text-muted-foreground">Total Sources</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{connectedCount}</p>
                <p className="text-xs text-muted-foreground">Connected</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{(totalEPS / 1000).toFixed(1)}K</p>
                <p className="text-xs text-muted-foreground">Events/sec</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{avgHealth}%</p>
                <p className="text-xs text-muted-foreground">Avg Health</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add New Source */}
        <div className="flex justify-end">
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Data Source
          </Button>
        </div>

        {/* Data Source Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dataSources.map((source) => {
            const StatusIcon = statusConfig[source.status].icon;
            return (
              <div 
                key={source.id}
                className={cn(
                  "rounded-xl border bg-card p-5 transition-all hover:shadow-lg",
                  source.status === 'error' ? "border-red-500/30" : "border-border"
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center",
                      typeStyles[source.type]
                    )}>
                      <source.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{source.name}</h3>
                      <Badge className={cn("text-xs capitalize mt-1", typeStyles[source.type])}>
                        {source.type}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>

                {/* Status */}
                <div className="flex items-center gap-2 mb-4">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    statusConfig[source.status].bg,
                    source.status === 'syncing' && "animate-pulse"
                  )} />
                  <span className={cn("text-sm capitalize", statusConfig[source.status].color)}>
                    {source.status}
                  </span>
                  {source.status === 'syncing' && (
                    <RefreshCw className="w-3 h-3 text-yellow-400 animate-spin" />
                  )}
                </div>

                {/* Metrics */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Events/sec</span>
                    <span className="font-mono text-foreground">
                      {source.eventsPerSecond.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Last Event</span>
                    <span className="flex items-center gap-1 text-foreground">
                      <Clock className="w-3 h-3" />
                      {source.lastEvent}
                    </span>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-muted-foreground">Health</span>
                      <span className={cn(
                        "font-medium",
                        source.health >= 90 ? "text-green-400" :
                        source.health >= 70 ? "text-yellow-400" : "text-red-400"
                      )}>
                        {source.health}%
                      </span>
                    </div>
                    <Progress 
                      value={source.health} 
                      className={cn(
                        "h-1.5",
                        source.health >= 90 ? "[&>div]:bg-green-500" :
                        source.health >= 70 ? "[&>div]:bg-yellow-500" : "[&>div]:bg-red-500"
                      )}
                    />
                  </div>
                </div>

                {/* Actions */}
                {source.status === 'error' && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <Button variant="outline" size="sm" className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10">
                      <RefreshCw className="w-3 h-3 mr-2" />
                      Reconnect
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}
