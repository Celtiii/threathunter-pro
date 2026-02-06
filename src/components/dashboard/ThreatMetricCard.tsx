import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThreatMetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon: LucideIcon;
  severity?: 'critical' | 'high' | 'medium' | 'low' | 'info';
}

const severityColors = {
  critical: 'from-red-500/20 to-red-500/5 border-red-500/30',
  high: 'from-orange-500/20 to-orange-500/5 border-orange-500/30',
  medium: 'from-yellow-500/20 to-yellow-500/5 border-yellow-500/30',
  low: 'from-blue-500/20 to-blue-500/5 border-blue-500/30',
  info: 'from-gray-500/20 to-gray-500/5 border-gray-500/30',
};

const severityIconColors = {
  critical: 'text-red-400',
  high: 'text-orange-400',
  medium: 'text-yellow-400',
  low: 'text-blue-400',
  info: 'text-gray-400',
};

export function ThreatMetricCard({ 
  title, 
  value, 
  change, 
  changeType = 'neutral',
  icon: Icon, 
  severity = 'info' 
}: ThreatMetricCardProps) {
  return (
    <div className={cn(
      "relative rounded-xl border bg-gradient-to-br p-5 overflow-hidden",
      severityColors[severity]
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {change && (
            <p className={cn(
              "text-sm mt-1",
              changeType === 'increase' && 'text-red-400',
              changeType === 'decrease' && 'text-green-400',
              changeType === 'neutral' && 'text-muted-foreground'
            )}>
              {change}
            </p>
          )}
        </div>
        <div className={cn(
          "w-12 h-12 rounded-lg bg-background/50 flex items-center justify-center",
          severityIconColors[severity]
        )}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/5 blur-2xl" />
    </div>
  );
}
