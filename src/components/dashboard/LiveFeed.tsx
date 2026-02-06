import { useState, useEffect } from 'react';
import { Activity, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeedItem {
  id: number;
  type: 'alert' | 'event' | 'hunt' | 'system';
  message: string;
  source: string;
  timestamp: Date;
}

const typeColors = {
  alert: 'text-red-400',
  event: 'text-cyan-400',
  hunt: 'text-green-400',
  system: 'text-gray-400',
};

const initialFeed: FeedItem[] = [
  { id: 1, type: 'alert', message: 'New malware signature detected', source: 'EDR-01', timestamp: new Date() },
  { id: 2, type: 'event', message: 'Successful authentication from new location', source: 'AuthService', timestamp: new Date(Date.now() - 30000) },
  { id: 3, type: 'hunt', message: 'Automated hunt completed: Lateral Movement', source: 'HuntEngine', timestamp: new Date(Date.now() - 60000) },
  { id: 4, type: 'system', message: 'Data source sync completed', source: 'Connector-AWS', timestamp: new Date(Date.now() - 90000) },
  { id: 5, type: 'alert', message: 'Suspicious PowerShell execution', source: 'workstation-089', timestamp: new Date(Date.now() - 120000) },
];

const newEvents = [
  { type: 'alert', message: 'Potential data exfiltration detected', source: 'DLP-Gateway' },
  { type: 'event', message: 'Network scan detected from internal host', source: 'IDS-01' },
  { type: 'hunt', message: 'Query match: C2 beacon pattern', source: 'HuntEngine' },
  { type: 'alert', message: 'Privilege escalation attempt blocked', source: 'EDR-02' },
  { type: 'system', message: 'New IOC feed imported: 1,245 indicators', source: 'ThreatIntel' },
];

export function LiveFeed() {
  const [feed, setFeed] = useState<FeedItem[]>(initialFeed);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const randomEvent = newEvents[Math.floor(Math.random() * newEvents.length)];
      const newItem: FeedItem = {
        id: Date.now(),
        type: randomEvent.type as FeedItem['type'],
        message: randomEvent.message,
        source: randomEvent.source,
        timestamp: new Date(),
      };
      
      setFeed(prev => [newItem, ...prev.slice(0, 9)]);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-foreground">Live Feed</h3>
          <div className="flex items-center gap-1 ml-2">
            <Circle className={cn("w-2 h-2 fill-current", isPaused ? "text-yellow-500" : "text-green-500 animate-pulse")} />
            <span className="text-xs text-muted-foreground">{isPaused ? 'Paused' : 'Live'}</span>
          </div>
        </div>
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {isPaused ? 'Resume' : 'Pause'}
        </button>
      </div>
      
      <div className="max-h-80 overflow-y-auto">
        {feed.map((item, index) => (
          <div 
            key={item.id}
            className={cn(
              "px-4 py-2 border-b border-border/50 hover:bg-muted/30 transition-all",
              index === 0 && "animate-fade-in bg-muted/20"
            )}
          >
            <div className="flex items-start gap-2">
              <Circle className={cn("w-2 h-2 mt-1.5 fill-current flex-shrink-0", typeColors[item.type])} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground truncate">{item.message}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-mono">{item.source}</span>
                  <span>•</span>
                  <span>{formatTime(item.timestamp)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
