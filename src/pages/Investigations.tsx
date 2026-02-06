import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import {
  FileSearch,
  Plus,
  Search,
  User,
  Clock,
  AlertTriangle,
  CheckCircle,
  Pause,
  ChevronRight,
  Calendar,
  MessageSquare,
  Paperclip
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Investigation {
  id: string;
  title: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'active' | 'pending' | 'closed';
  progress: number;
  assignee: string;
  created: string;
  updated: string;
  alertCount: number;
  commentCount: number;
  attachmentCount: number;
}

const mockInvestigations: Investigation[] = [
  {
    id: 'INV-2024-001',
    title: 'APT29 Activity Investigation',
    description: 'Investigating potential APT29 activity detected in network traffic patterns matching known TTPs.',
    priority: 'critical',
    status: 'active',
    progress: 65,
    assignee: 'Sarah Chen',
    created: '2024-02-03',
    updated: '10 min ago',
    alertCount: 12,
    commentCount: 24,
    attachmentCount: 8,
  },
  {
    id: 'INV-2024-002',
    title: 'Credential Harvesting Campaign',
    description: 'Multiple phishing emails targeting finance department with credential harvesting payloads.',
    priority: 'high',
    status: 'active',
    progress: 40,
    assignee: 'Mike Johnson',
    created: '2024-02-05',
    updated: '1 hour ago',
    alertCount: 8,
    commentCount: 15,
    attachmentCount: 5,
  },
  {
    id: 'INV-2024-003',
    title: 'Insider Threat Assessment',
    description: 'Investigating unusual data access patterns from terminated employee account.',
    priority: 'medium',
    status: 'pending',
    progress: 15,
    assignee: 'Emily Davis',
    created: '2024-02-06',
    updated: '5 hours ago',
    alertCount: 3,
    commentCount: 7,
    attachmentCount: 2,
  },
  {
    id: 'INV-2024-004',
    title: 'Ransomware Incident Response',
    description: 'Post-incident analysis of attempted ransomware attack on endpoint cluster.',
    priority: 'critical',
    status: 'closed',
    progress: 100,
    assignee: 'Ali Moradi',
    created: '2024-01-28',
    updated: '3 days ago',
    alertCount: 45,
    commentCount: 89,
    attachmentCount: 23,
  },
  {
    id: 'INV-2024-005',
    title: 'Suspicious DNS Activity',
    description: 'High-entropy DNS queries suggesting potential C2 or data exfiltration.',
    priority: 'medium',
    status: 'active',
    progress: 55,
    assignee: 'Sarah Chen',
    created: '2024-02-04',
    updated: '2 hours ago',
    alertCount: 6,
    commentCount: 11,
    attachmentCount: 3,
  },
];

const priorityStyles = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

const statusConfig = {
  active: { color: 'text-green-400', bg: 'bg-green-500/10', icon: CheckCircle },
  pending: { color: 'text-yellow-400', bg: 'bg-yellow-500/10', icon: Pause },
  closed: { color: 'text-gray-400', bg: 'bg-gray-500/10', icon: CheckCircle },
};

export default function Investigations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredInvestigations = mockInvestigations.filter(inv => {
    const matchesSearch = inv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         inv.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <MainLayout title="Investigations" subtitle="Case management and incident response">
      <div className="space-y-6 animate-fade-in">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search investigations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-card border-border"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg border border-border overflow-hidden">
              {['all', 'active', 'pending', 'closed'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    "px-4 py-2 text-sm capitalize transition-colors",
                    statusFilter === status 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
            
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              New Investigation
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockInvestigations.filter(i => i.status === 'active').length}
                </p>
                <p className="text-xs text-muted-foreground">Active Cases</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Pause className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockInvestigations.filter(i => i.status === 'pending').length}
                </p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockInvestigations.reduce((sum, i) => sum + i.alertCount, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Total Alerts</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-500/10 flex items-center justify-center">
                <FileSearch className="w-5 h-5 text-gray-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockInvestigations.filter(i => i.status === 'closed').length}
                </p>
                <p className="text-xs text-muted-foreground">Closed This Month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Investigation Cards */}
        <div className="grid gap-4">
          {filteredInvestigations.map((inv) => {
            const StatusIcon = statusConfig[inv.status].icon;
            return (
              <div
                key={inv.id}
                className="rounded-xl border border-border bg-card p-5 hover:bg-muted/30 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0",
                    priorityStyles[inv.priority]
                  )}>
                    <FileSearch className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">{inv.id}</span>
                          <Badge className={cn("text-xs capitalize", priorityStyles[inv.priority])}>
                            {inv.priority}
                          </Badge>
                          <div className={cn(
                            "flex items-center gap-1 px-2 py-0.5 rounded-full text-xs capitalize",
                            statusConfig[inv.status].bg,
                            statusConfig[inv.status].color
                          )}>
                            <StatusIcon className="w-3 h-3" />
                            {inv.status}
                          </div>
                        </div>
                        <h3 className="font-semibold text-foreground text-lg">{inv.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{inv.description}</p>
                      </div>
                      
                      <Button variant="ghost" size="icon" className="flex-shrink-0">
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </div>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>Progress</span>
                        <span>{inv.progress}%</span>
                      </div>
                      <Progress value={inv.progress} className="h-1.5" />
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {inv.assignee}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Created {inv.created}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Updated {inv.updated}
                      </span>
                      <span className="flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        {inv.alertCount} alerts
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        {inv.commentCount} comments
                      </span>
                      <span className="flex items-center gap-1">
                        <Paperclip className="w-3 h-3" />
                        {inv.attachmentCount} files
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredInvestigations.length === 0 && (
          <div className="text-center py-12">
            <FileSearch className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-medium">No investigations found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
