import React, { useState, useRef } from 'react';
import { Play, History, Bookmark, Sparkles, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface QueryEditorProps {
  onExecute: (query: string) => void;
  isLoading: boolean;
}

const huntTemplates = [
  { name: 'Lateral Movement Detection', query: 'source="endpoint" event_type="process" | where parent_process contains "cmd" or parent_process contains "powershell" | stats count by host, user' },
  { name: 'C2 Beacon Detection', query: 'source="network" | where bytes_out > 0 and bytes_out < 1000 | bucket _time span=5m | stats count by dest_ip | where count > 100' },
  { name: 'Credential Dumping', query: 'source="endpoint" process_name IN ("mimikatz", "procdump", "lsass") | stats count by host, user, process_name' },
  { name: 'Suspicious PowerShell', query: 'source="endpoint" process_name="powershell.exe" | where command_line contains "-enc" or command_line contains "bypass"' },
  { name: 'Unusual Outbound Traffic', query: 'source="firewall" action="allow" direction="outbound" | where dest_port NOT IN (80, 443, 53) | stats sum(bytes) by src_ip, dest_ip' },
];

const queryHistory = [
  'source="endpoint" event_type="login" status="failed" | stats count by user',
  'source="network" dest_port=4444 | table src_ip, dest_ip, timestamp',
  'source="dns" query_type="TXT" | where length(query) > 50',
];

export function QueryEditor({ onExecute, isLoading }: QueryEditorProps) {
  const [query, setQuery] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (query.trim()) {
        onExecute(query);
      }
    }
    // Tab handling for indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textareaRef.current?.selectionStart || 0;
      const end = textareaRef.current?.selectionEnd || 0;
      setQuery(query.substring(0, start) + '  ' + query.substring(end));
    }
  };

  const insertTemplate = (templateQuery: string) => {
    setQuery(templateQuery);
    textareaRef.current?.focus();
  };

  // Simple syntax highlighting by replacing with spans
  const highlightSyntax = (text: string) => {
    return text
      .replace(/(source|where|stats|bucket|table|count|sum|by|AND|OR|NOT|IN|contains)/gi, '<span class="syntax-keyword">$1</span>')
      .replace(/("[^"]*")/g, '<span class="syntax-string">$1</span>')
      .replace(/(\d+)/g, '<span class="syntax-number">$1</span>')
      .replace(/(\|)/g, '<span class="syntax-operator">$1</span>')
      .replace(/(src_ip|dest_ip|user|host|process_name|event_type|command_line|bytes|timestamp)/g, '<span class="syntax-field">$1</span>');
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/30">
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Bookmark className="w-4 h-4 mr-1" />
                Templates
                <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 bg-card border-border">
              <DropdownMenuLabel>Hunt Templates</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {huntTemplates.map((template, i) => (
                <DropdownMenuItem 
                  key={i}
                  onClick={() => insertTemplate(template.query)}
                  className="flex flex-col items-start py-2"
                >
                  <span className="font-medium">{template.name}</span>
                  <span className="text-xs text-muted-foreground font-mono truncate w-full">
                    {template.query.slice(0, 50)}...
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <History className="w-4 h-4 mr-1" />
                History
                <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 bg-card border-border">
              <DropdownMenuLabel>Recent Queries</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {queryHistory.map((q, i) => (
                <DropdownMenuItem 
                  key={i}
                  onClick={() => insertTemplate(q)}
                  className="font-mono text-xs"
                >
                  {q.slice(0, 60)}...
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Sparkles className="w-4 h-4 mr-1 text-primary" />
            AI Assist
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            Press ⌘ + Enter to run
          </span>
          <Button 
            onClick={() => query.trim() && onExecute(query)}
            disabled={!query.trim() || isLoading}
            size="sm"
            className="bg-primary hover:bg-primary/90"
          >
            <Play className="w-4 h-4 mr-1" />
            {isLoading ? 'Running...' : 'Run Query'}
          </Button>
        </div>
      </div>

      {/* Editor */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your hunt query... (e.g., source=&quot;endpoint&quot; | where process_name contains &quot;powershell&quot;)"
          className={cn(
            "w-full min-h-[120px] p-4 bg-transparent text-foreground font-mono text-sm resize-y",
            "focus:outline-none focus:ring-0 placeholder:text-muted-foreground/50"
          )}
          spellCheck={false}
        />
      </div>
    </div>
  );
}
