import { cn } from '@/lib/utils';

const tactics = [
  {
    name: 'Initial Access',
    techniques: [
      { id: 'T1566', name: 'Phishing', count: 12, severity: 'high' },
      { id: 'T1190', name: 'Exploit Public App', count: 3, severity: 'medium' },
    ],
  },
  {
    name: 'Execution',
    techniques: [
      { id: 'T1059', name: 'Command Line', count: 28, severity: 'high' },
      { id: 'T1204', name: 'User Execution', count: 8, severity: 'medium' },
    ],
  },
  {
    name: 'Persistence',
    techniques: [
      { id: 'T1547', name: 'Boot Autostart', count: 5, severity: 'critical' },
      { id: 'T1053', name: 'Scheduled Task', count: 15, severity: 'medium' },
    ],
  },
  {
    name: 'Privilege Esc',
    techniques: [
      { id: 'T1548', name: 'Abuse Elevation', count: 2, severity: 'critical' },
    ],
  },
  {
    name: 'Defense Evasion',
    techniques: [
      { id: 'T1070', name: 'Indicator Removal', count: 7, severity: 'high' },
      { id: 'T1027', name: 'Obfuscation', count: 19, severity: 'medium' },
    ],
  },
  {
    name: 'Credential Access',
    techniques: [
      { id: 'T1003', name: 'OS Credential Dump', count: 4, severity: 'critical' },
    ],
  },
  {
    name: 'Lateral Movement',
    techniques: [
      { id: 'T1021', name: 'Remote Services', count: 6, severity: 'high' },
    ],
  },
  {
    name: 'Exfiltration',
    techniques: [
      { id: 'T1041', name: 'Exfil Over C2', count: 2, severity: 'critical' },
    ],
  },
];

const severityColors = {
  critical: 'bg-red-500/80 hover:bg-red-500',
  high: 'bg-orange-500/80 hover:bg-orange-500',
  medium: 'bg-yellow-500/80 hover:bg-yellow-500',
  low: 'bg-blue-500/80 hover:bg-blue-500',
};

export function MitreAttackMap() {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">MITRE ATT&CK Coverage</h3>
        <p className="text-sm text-muted-foreground">Detected techniques mapped to framework</p>
      </div>
      
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
        {tactics.map((tactic) => (
          <div key={tactic.name} className="space-y-1">
            <p className="text-[10px] font-medium text-muted-foreground truncate" title={tactic.name}>
              {tactic.name}
            </p>
            {tactic.techniques.map((technique) => (
              <div
                key={technique.id}
                className={cn(
                  "p-1.5 rounded text-[10px] text-white cursor-pointer transition-colors",
                  severityColors[technique.severity as keyof typeof severityColors]
                )}
                title={`${technique.id}: ${technique.name} (${technique.count} events)`}
              >
                <div className="font-mono truncate">{technique.id}</div>
                <div className="text-white/80">{technique.count}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
      
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
        <span className="text-xs text-muted-foreground">Severity:</span>
        {Object.entries(severityColors).map(([severity, color]) => (
          <div key={severity} className="flex items-center gap-1">
            <div className={cn("w-3 h-3 rounded", color)} />
            <span className="text-xs text-muted-foreground capitalize">{severity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
