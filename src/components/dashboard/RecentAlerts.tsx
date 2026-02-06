import { AlertTriangle, Shield, Server, Globe, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const alerts = [
  {
    id: 1,
    title: 'Ransomware Signature Detected',
    source: 'endpoint-042.corp.local',
    severity: 'critical',
    time: '2 min ago',
    icon: AlertTriangle,
  },
  {
    id: 2,
    title: 'C2 Communication Attempt',
    source: '192.168.1.105',
    severity: 'high',
    time: '15 min ago',
    icon: Globe,
  },
  {
    id: 3,
    title: 'Brute Force Attack Detected',
    source: 'auth-server-01',
    severity: 'high',
    time: '32 min ago',
    icon: Shield,
  },
  {
    id: 4,
    title: 'Unusual Process Execution',
    source: 'workstation-156',
    severity: 'medium',
    time: '1 hour ago',
    icon: Server,
  },
  {
    id: 5,
    title: 'DNS Tunneling Suspected',
    source: '10.0.0.45',
    severity: 'medium',
    time: '2 hours ago',
    icon: Globe,
  },
];

const severityStyles = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export function RecentAlerts() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="p-5 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-foreground">Recent Alerts</h3>
            <p className="text-sm text-muted-foreground">Latest security events</p>
          </div>
          <Badge variant="outline" className="text-muted-foreground">
            View All
          </Badge>
        </div>
      </div>
      
      <div className="divide-y divide-border">
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            className="p-4 hover:bg-muted/30 transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                severityStyles[alert.severity as keyof typeof severityStyles]
              )}>
                <alert.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{alert.title}</p>
                <p className="text-sm text-muted-foreground font-mono">{alert.source}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <Badge 
                  className={cn(
                    "text-xs capitalize",
                    severityStyles[alert.severity as keyof typeof severityStyles]
                  )}
                >
                  {alert.severity}
                </Badge>
                <p className="text-xs text-muted-foreground mt-1 flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3" />
                  {alert.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
