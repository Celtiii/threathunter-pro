import { useState } from 'react';
import { Table, BarChart3, Download, Filter, Columns, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface QueryResult {
  _time: string;
  source: string;
  host: string;
  user: string;
  event_type: string;
  details: string;
  severity: string;
}

interface QueryResultsProps {
  results: QueryResult[];
  isLoading: boolean;
  executionTime?: number;
}

export function QueryResults({ results, isLoading, executionTime }: QueryResultsProps) {
  const [viewMode, setViewMode] = useState<'table' | 'json'>('table');
  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-card p-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-foreground font-medium">Executing query...</p>
            <p className="text-sm text-muted-foreground">Searching across data sources</p>
          </div>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <Table className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-foreground font-medium">No results yet</p>
        <p className="text-sm text-muted-foreground">Run a query to see results here</p>
      </div>
    );
  }

  const severityColors: Record<string, string> = {
    critical: 'bg-red-500/20 text-red-400 border-red-500/30',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    info: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Results Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-foreground">
            {results.length.toLocaleString()} results
          </span>
          {executionTime && (
            <span className="text-xs text-muted-foreground">
              Completed in {executionTime}ms
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Filter className="w-4 h-4 mr-1" />
            Filter
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Columns className="w-4 h-4 mr-1" />
            Columns
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                {viewMode === 'table' ? <Table className="w-4 h-4 mr-1" /> : <BarChart3 className="w-4 h-4 mr-1" />}
                {viewMode === 'table' ? 'Table' : 'JSON'}
                <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-card border-border">
              <DropdownMenuItem onClick={() => setViewMode('table')}>
                <Table className="w-4 h-4 mr-2" />
                Table View
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setViewMode('json')}>
                <BarChart3 className="w-4 h-4 mr-2" />
                JSON View
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>
      </div>

      {/* Results Table */}
      {viewMode === 'table' ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Time</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Source</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Host</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">User</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Event Type</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Severity</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {results.map((row, i) => (
                <tr 
                  key={i}
                  onClick={() => setSelectedRow(selectedRow === i ? null : i)}
                  className={cn(
                    "hover:bg-muted/30 cursor-pointer transition-colors",
                    selectedRow === i && "bg-primary/5"
                  )}
                >
                  <td className="px-4 py-3 text-sm font-mono text-muted-foreground whitespace-nowrap">{row._time}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{row.source}</td>
                  <td className="px-4 py-3 text-sm font-mono text-cyan-400">{row.host}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{row.user}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{row.event_type}</td>
                  <td className="px-4 py-3">
                    <Badge className={cn("text-xs capitalize", severityColors[row.severity] || severityColors.info)}>
                      {row.severity}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground max-w-xs truncate">{row.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-4 max-h-96 overflow-auto">
          <pre className="text-xs text-foreground font-mono">
            {JSON.stringify(results, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
