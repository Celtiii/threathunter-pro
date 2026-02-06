import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Shield,
  Search,
  Globe,
  Hash,
  Link,
  FileText,
  Clock,
  ExternalLink,
  RefreshCw,
  Download,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface IOC {
  id: string;
  type: 'ip' | 'domain' | 'hash' | 'url';
  value: string;
  threat: string;
  confidence: 'high' | 'medium' | 'low';
  source: string;
  lastSeen: string;
  tags: string[];
}

const mockIOCs: IOC[] = [
  {
    id: '1',
    type: 'ip',
    value: '185.220.101.45',
    threat: 'APT29 Command & Control',
    confidence: 'high',
    source: 'ThreatFox',
    lastSeen: '2 hours ago',
    tags: ['APT29', 'C2', 'Russia'],
  },
  {
    id: '2',
    type: 'domain',
    value: 'malware-delivery.evil.com',
    threat: 'Phishing Campaign',
    confidence: 'high',
    source: 'PhishTank',
    lastSeen: '4 hours ago',
    tags: ['Phishing', 'Credential Theft'],
  },
  {
    id: '3',
    type: 'hash',
    value: 'a1b2c3d4e5f6789012345678901234567890abcd',
    threat: 'Emotet Malware',
    confidence: 'high',
    source: 'VirusTotal',
    lastSeen: '1 day ago',
    tags: ['Emotet', 'Trojan', 'Banking'],
  },
  {
    id: '4',
    type: 'url',
    value: 'https://download.malware.site/payload.exe',
    threat: 'Malware Distribution',
    confidence: 'medium',
    source: 'URLhaus',
    lastSeen: '6 hours ago',
    tags: ['Malware', 'Download'],
  },
  {
    id: '5',
    type: 'ip',
    value: '45.33.32.156',
    threat: 'Tor Exit Node',
    confidence: 'medium',
    source: 'AbuseIPDB',
    lastSeen: '12 hours ago',
    tags: ['Tor', 'Anonymous'],
  },
  {
    id: '6',
    type: 'domain',
    value: 'crypto-miner.xyz',
    threat: 'Cryptomining',
    confidence: 'low',
    source: 'Community Feed',
    lastSeen: '2 days ago',
    tags: ['Cryptominer', 'Resource Abuse'],
  },
];

const feeds = [
  { name: 'ThreatFox', status: 'active', lastSync: '5 min ago', indicators: 12453 },
  { name: 'VirusTotal', status: 'active', lastSync: '15 min ago', indicators: 89234 },
  { name: 'AbuseIPDB', status: 'active', lastSync: '30 min ago', indicators: 45123 },
  { name: 'PhishTank', status: 'active', lastSync: '1 hour ago', indicators: 23456 },
  { name: 'URLhaus', status: 'syncing', lastSync: 'Syncing...', indicators: 67890 },
  { name: 'MITRE ATT&CK', status: 'active', lastSync: '6 hours ago', indicators: 1234 },
];

const typeIcons = {
  ip: Globe,
  domain: Link,
  hash: Hash,
  url: FileText,
};

const confidenceStyles = {
  high: 'bg-red-500/20 text-red-400',
  medium: 'bg-yellow-500/20 text-yellow-400',
  low: 'bg-blue-500/20 text-blue-400',
};

export default function Intelligence() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredIOCs = mockIOCs.filter(ioc => {
    const matchesSearch = ioc.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ioc.threat.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || ioc.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <MainLayout title="Threat Intelligence" subtitle="IOC feeds and threat data">
      <div className="space-y-6 animate-fade-in">
        <Tabs defaultValue="iocs" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="iocs">Indicators of Compromise</TabsTrigger>
            <TabsTrigger value="feeds">Intelligence Feeds</TabsTrigger>
          </TabsList>

          <TabsContent value="iocs" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search IOCs (IP, domain, hash, URL)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-card border-border"
                />
              </div>
              
              <div className="flex rounded-lg border border-border overflow-hidden">
                {['all', 'ip', 'domain', 'hash', 'url'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={cn(
                      "px-4 py-2 text-sm capitalize transition-colors",
                      selectedType === type 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {type === 'all' ? 'All' : type.toUpperCase()}
                  </button>
                ))}
              </div>

              <Button variant="outline" className="border-border">
                <Plus className="w-4 h-4 mr-2" />
                Add IOC
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { type: 'ip', count: mockIOCs.filter(i => i.type === 'ip').length, icon: Globe, color: 'text-cyan-400 bg-cyan-500/10' },
                { type: 'domain', count: mockIOCs.filter(i => i.type === 'domain').length, icon: Link, color: 'text-purple-400 bg-purple-500/10' },
                { type: 'hash', count: mockIOCs.filter(i => i.type === 'hash').length, icon: Hash, color: 'text-orange-400 bg-orange-500/10' },
                { type: 'url', count: mockIOCs.filter(i => i.type === 'url').length, icon: FileText, color: 'text-green-400 bg-green-500/10' },
              ].map((item) => (
                <div key={item.type} className="rounded-lg border border-border bg-card p-4">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", item.color)}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{item.count}</p>
                      <p className="text-xs text-muted-foreground uppercase">{item.type}s</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* IOC Table */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Type</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Value</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Threat</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Confidence</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Source</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Last Seen</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Tags</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredIOCs.map((ioc) => {
                      const TypeIcon = typeIcons[ioc.type];
                      return (
                        <tr key={ioc.id} className="hover:bg-muted/30 transition-colors cursor-pointer">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <TypeIcon className="w-4 h-4 text-muted-foreground" />
                              <span className="text-xs uppercase text-muted-foreground">{ioc.type}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <code className="text-sm font-mono text-cyan-400">{ioc.value}</code>
                          </td>
                          <td className="px-4 py-3 text-sm text-foreground">{ioc.threat}</td>
                          <td className="px-4 py-3">
                            <Badge className={cn("text-xs capitalize", confidenceStyles[ioc.confidence])}>
                              {ioc.confidence}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">{ioc.source}</td>
                          <td className="px-4 py-3">
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {ioc.lastSeen}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-1 flex-wrap">
                              {ioc.tags.slice(0, 2).map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                              {ioc.tags.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{ioc.tags.length - 2}
                                </Badge>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="feeds" className="space-y-6">
            {/* Feeds Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {feeds.map((feed) => (
                <div key={feed.name} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{feed.name}</h3>
                        <div className="flex items-center gap-1">
                          <div className={cn(
                            "w-2 h-2 rounded-full",
                            feed.status === 'active' ? "bg-green-500" : "bg-yellow-500 animate-pulse"
                          )} />
                          <span className="text-xs text-muted-foreground capitalize">{feed.status}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Indicators</span>
                      <span className="font-medium text-foreground">{feed.indicators.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Sync</span>
                      <span className="text-foreground">{feed.lastSync}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                    <Button variant="outline" size="sm" className="flex-1 border-border">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 border-border">
                      <Download className="w-3 h-3 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
