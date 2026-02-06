import { FileSearch, User, Clock, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const investigations = [
  {
    id: 'INV-2024-001',
    title: 'APT29 Activity Investigation',
    assignee: 'Sarah Chen',
    status: 'active',
    priority: 'critical',
    progress: 65,
    created: '3 days ago',
  },
  {
    id: 'INV-2024-002',
    title: 'Credential Harvesting Campaign',
    assignee: 'Mike Johnson',
    status: 'active',
    priority: 'high',
    progress: 40,
    created: '1 day ago',
  },
  {
    id: 'INV-2024-003',
    title: 'Insider Threat Assessment',
    assignee: 'Emily Davis',
    status: 'pending',
    priority: 'medium',
    progress: 15,
    created: '5 hours ago',
  },
];

const priorityStyles = {
  critical: 'bg-red-500/20 text-red-400',
  high: 'bg-orange-500/20 text-orange-400',
  medium: 'bg-yellow-500/20 text-yellow-400',
  low: 'bg-blue-500/20 text-blue-400',
};

const statusStyles = {
  active: 'bg-green-500/20 text-green-400',
  pending: 'bg-yellow-500/20 text-yellow-400',
  closed: 'bg-gray-500/20 text-gray-400',
};

export function ActiveInvestigations() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="p-5 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileSearch className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Active Investigations</h3>
              <p className="text-sm text-muted-foreground">3 ongoing cases</p>
            </div>
          </div>
          <Badge variant="outline" className="text-muted-foreground cursor-pointer hover:text-foreground">
            View All <ArrowRight className="w-3 h-3 ml-1" />
          </Badge>
        </div>
      </div>
      
      <div className="divide-y divide-border">
        {investigations.map((inv) => (
          <div 
            key={inv.id} 
            className="p-4 hover:bg-muted/30 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">{inv.id}</span>
                  <Badge className={cn("text-xs capitalize", priorityStyles[inv.priority as keyof typeof priorityStyles])}>
                    {inv.priority}
                  </Badge>
                </div>
                <p className="font-medium text-foreground">{inv.title}</p>
              </div>
              <Badge className={cn("text-xs capitalize", statusStyles[inv.status as keyof typeof statusStyles])}>
                {inv.status}
              </Badge>
            </div>
            
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{inv.progress}%</span>
              </div>
              <Progress value={inv.progress} className="h-1.5" />
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <User className="w-3 h-3" />
                <span>{inv.assignee}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{inv.created}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
