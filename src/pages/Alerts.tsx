import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertTriangle,
  Shield,
  Globe,
  Server,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Alert {
  id: string;
  title: string;
  description: string;
  source: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  timestamp: string;
  assignee?: string;
  icon: typeof AlertTriangle;
}

const mockAlerts: Alert[] = [
  {
    id: 'ALT-2024-001',
    title: 'Ransomware Signature Detected',
    description: 'Known ransomware file hash detected on endpoint. Immediate action required.',
    source: 'endpoint-042.corp.local',
    severity: 'critical',
    status: 'open',
    timestamp: '2 min ago',
    icon: AlertTriangle,
  },
  {
    id: 'ALT-2024-002',
    title: 'C2 Communication Attempt',
    description: 'Outbound traffic to known command and control server IP detected.',
    source: '192.168.1.105',
    severity: 'critical',
    status: 'investigating',
    timestamp: '15 min ago',
    assignee: 'Sarah Chen',
    icon: Globe,
  },
  {
    id: 'ALT-2024-003',
    title: 'Brute Force Attack',
    description: 'Multiple failed login attempts from single source exceeded threshold.',
    source: 'auth-server-01',
    severity: 'high',
    status: 'investigating',
    timestamp: '32 min ago',
    assignee: 'Mike Johnson',
    icon: Shield,
  },
  {
    id: 'ALT-2024-004',
    title: 'Unusual Process Execution',
    description: 'Suspicious process spawned from Office application.',
    source: 'workstation-156',
    severity: 'high',
    status: 'open',
    timestamp: '1 hour ago',
    icon: Server,
  },
  {
    id: 'ALT-2024-005',
    title: 'DNS Tunneling Suspected',
    description: 'High entropy DNS queries detected suggesting potential data exfiltration.',
    source: '10.0.0.45',
    severity: 'medium',
    status: 'open',
    timestamp: '2 hours ago',
    icon: Globe,
  },
  {
    id: 'ALT-2024-006',
    title: 'Privilege Escalation Attempt',
    description: 'User attempted to access resources beyond permission level.',
    source: 'file-server-03',
    severity: 'medium',
    status: 'resolved',
    timestamp: '3 hours ago',
    assignee: 'Emily Davis',
    icon: Shield,
  },
  {
    id: 'ALT-2024-007',
    title: 'Suspicious Script Download',
    description: 'PowerShell script downloaded from external source.',
    source: 'laptop-dev-08',
    severity: 'low',
    status: 'dismissed',
    timestamp: '5 hours ago',
    icon: Server,
  },
];

const severityStyles = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

const statusStyles = {
  open: { bg: 'bg-red-500/10', text: 'text-red-400', icon: XCircle },
  investigating: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', icon: Clock },
  resolved: { bg: 'bg-green-500/10', text: 'text-green-400', icon: CheckCircle },
  dismissed: { bg: 'bg-gray-500/10', text: 'text-gray-400', icon: XCircle },
};

export default function Alerts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredAlerts = mockAlerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter;
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const alertCounts = {
    critical: mockAlerts.filter(a => a.severity === 'critical' && a.status !== 'resolved').length,
    high: mockAlerts.filter(a => a.severity === 'high' && a.status !== 'resolved').length,
    medium: mockAlerts.filter(a => a.severity === 'medium' && a.status !== 'resolved').length,
    low: mockAlerts.filter(a => a.severity === 'low' && a.status !== 'resolved').length,
  };

  return (
    <MainLayout title="Alerts" subtitle="Security alerts and notifications">
      <div className="space-y-6 animate-fade-in">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(alertCounts).map(([severity, count]) => (
            <div 
              key={severity}
              className={cn(
                "rounded-lg border p-4 cursor-pointer transition-all hover:scale-[1.02]",
                severityStyles[severity as keyof typeof severityStyles]
              )}
              onClick={() => setSeverityFilter(severity)}
            >
              <p className="text-3xl font-bold">{count}</p>
              <p className="text-sm capitalize opacity-80">{severity}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search alerts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-card border-border"
            />
          </div>
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-40 bg-card border-border">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 bg-card border-border">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="investigating">Investigating</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="dismissed">Dismissed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Alerts List */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="divide-y divide-border">
            {filteredAlerts.map((alert) => {
              const StatusIcon = statusStyles[alert.status].icon;
              return (
                <div 
                  key={alert.id}
                  className="p-4 hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0",
                      severityStyles[alert.severity]
                    )}>
                      <alert.icon className="w-6 h-6" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-muted-foreground">{alert.id}</span>
                            <Badge className={cn("text-xs capitalize", severityStyles[alert.severity])}>
                              {alert.severity}
                            </Badge>
                            <div className={cn(
                              "flex items-center gap-1 px-2 py-0.5 rounded-full text-xs capitalize",
                              statusStyles[alert.status].bg,
                              statusStyles[alert.status].text
                            )}>
                              <StatusIcon className="w-3 h-3" />
                              {alert.status}
                            </div>
                          </div>
                          <h3 className="font-medium text-foreground">{alert.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                        </div>
                        
                        <Button variant="ghost" size="icon" className="flex-shrink-0">
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                        <span className="font-mono">{alert.source}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {alert.timestamp}
                        </span>
                        {alert.assignee && (
                          <>
                            <span>•</span>
                            <span>Assigned to {alert.assignee}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {filteredAlerts.length === 0 && (
          <div className="text-center py-12">
            <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-medium">No alerts found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
