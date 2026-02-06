import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { QueryEditor } from '@/components/hunt/QueryEditor';
import { QueryResults } from '@/components/hunt/QueryResults';
import { Clock, Target, Database, Zap } from 'lucide-react';

// Mock results generator
const generateMockResults = (query: string) => {
  const hosts = ['workstation-001', 'server-web-01', 'dc-primary', 'endpoint-042', 'laptop-sales-12'];
  const users = ['admin', 'jsmith', 'amoradi', 'sysadmin', 'guest'];
  const sources = ['endpoint', 'network', 'firewall', 'dns', 'auth'];
  const eventTypes = ['process_start', 'login', 'network_conn', 'file_access', 'registry_mod'];
  const severities = ['critical', 'high', 'medium', 'low', 'info'];
  const details = [
    'PowerShell execution with encoded command',
    'Outbound connection to suspicious IP',
    'Failed authentication attempt',
    'Process injection detected',
    'Unusual DNS query pattern',
    'Registry modification in Run key',
    'File access in sensitive directory',
  ];

  const count = Math.floor(Math.random() * 20) + 10;
  const results = [];

  for (let i = 0; i < count; i++) {
    const date = new Date(Date.now() - Math.random() * 86400000);
    results.push({
      _time: date.toISOString().replace('T', ' ').slice(0, 19),
      source: sources[Math.floor(Math.random() * sources.length)],
      host: hosts[Math.floor(Math.random() * hosts.length)],
      user: users[Math.floor(Math.random() * users.length)],
      event_type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
      severity: severities[Math.floor(Math.random() * severities.length)],
      details: details[Math.floor(Math.random() * details.length)],
    });
  }

  return results.sort((a, b) => b._time.localeCompare(a._time));
};

export default function Hunt() {
  const [results, setResults] = useState<ReturnType<typeof generateMockResults>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [executionTime, setExecutionTime] = useState<number>();
  const [queryCount, setQueryCount] = useState(0);

  const handleExecute = async (query: string) => {
    setIsLoading(true);
    const startTime = Date.now();
    
    // Simulate query execution
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));
    
    const mockResults = generateMockResults(query);
    setResults(mockResults);
    setExecutionTime(Date.now() - startTime);
    setQueryCount(prev => prev + 1);
    setIsLoading(false);
  };

  return (
    <MainLayout title="Threat Hunt" subtitle="Search and analyze security events">
      <div className="space-y-6 animate-fade-in">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border bg-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{queryCount}</p>
              <p className="text-xs text-muted-foreground">Queries Run</p>
            </div>
          </div>
          
          <div className="rounded-lg border border-border bg-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
              <Database className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">12.5M</p>
              <p className="text-xs text-muted-foreground">Events Indexed</p>
            </div>
          </div>
          
          <div className="rounded-lg border border-border bg-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{executionTime || '—'}ms</p>
              <p className="text-xs text-muted-foreground">Last Query Time</p>
            </div>
          </div>
          
          <div className="rounded-lg border border-border bg-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">5</p>
              <p className="text-xs text-muted-foreground">Data Sources</p>
            </div>
          </div>
        </div>

        {/* Query Editor */}
        <QueryEditor onExecute={handleExecute} isLoading={isLoading} />

        {/* Results */}
        <QueryResults 
          results={results} 
          isLoading={isLoading}
          executionTime={executionTime}
        />
      </div>
    </MainLayout>
  );
}
