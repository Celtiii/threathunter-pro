import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Users,
  Search,
  Plus,
  Shield,
  Target,
  Activity,
  Mail,
  MoreVertical,
  Clock
} from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'hunter' | 'analyst' | 'responder';
  status: 'online' | 'away' | 'offline';
  avatar: string;
  lastActive: string;
  casesAssigned: number;
  queriesRun: number;
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Ali Moradi',
    email: 'ali.moradi7@ut.ac.ir',
    role: 'hunter',
    status: 'online',
    avatar: 'AM',
    lastActive: 'Now',
    casesAssigned: 3,
    queriesRun: 156,
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah.chen@company.com',
    role: 'hunter',
    status: 'online',
    avatar: 'SC',
    lastActive: '5 min ago',
    casesAssigned: 5,
    queriesRun: 234,
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.j@company.com',
    role: 'analyst',
    status: 'away',
    avatar: 'MJ',
    lastActive: '1 hour ago',
    casesAssigned: 2,
    queriesRun: 89,
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.d@company.com',
    role: 'responder',
    status: 'online',
    avatar: 'ED',
    lastActive: '10 min ago',
    casesAssigned: 4,
    queriesRun: 67,
  },
  {
    id: '5',
    name: 'James Wilson',
    email: 'james.w@company.com',
    role: 'admin',
    status: 'offline',
    avatar: 'JW',
    lastActive: '2 days ago',
    casesAssigned: 0,
    queriesRun: 45,
  },
];

const roleStyles = {
  admin: { bg: 'bg-purple-500/10', text: 'text-purple-400', label: 'Administrator' },
  hunter: { bg: 'bg-green-500/10', text: 'text-green-400', label: 'Threat Hunter' },
  analyst: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', label: 'SOC Analyst' },
  responder: { bg: 'bg-orange-500/10', text: 'text-orange-400', label: 'Responder' },
};

const statusStyles = {
  online: 'bg-green-500',
  away: 'bg-yellow-500',
  offline: 'bg-gray-500',
};

export default function Team() {
  return (
    <MainLayout title="Team" subtitle="Manage your security team">
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search team members..."
              className="pl-9 bg-card border-border"
            />
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Invite Member
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{teamMembers.length}</p>
                <p className="text-xs text-muted-foreground">Team Members</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {teamMembers.filter(m => m.status === 'online').length}
                </p>
                <p className="text-xs text-muted-foreground">Online Now</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {teamMembers.reduce((sum, m) => sum + m.casesAssigned, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Active Cases</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {teamMembers.reduce((sum, m) => sum + m.queriesRun, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Queries This Week</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="rounded-xl border border-border bg-card p-5 hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                      {member.avatar}
                    </div>
                    <div className={cn(
                      "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card",
                      statusStyles[member.status]
                    )} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{member.name}</h3>
                    <Badge className={cn("text-xs", roleStyles[member.role].bg, roleStyles[member.role].text)}>
                      {roleStyles[member.role].label}
                    </Badge>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-card border-border">
                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                    <DropdownMenuItem>Assign Case</DropdownMenuItem>
                    <DropdownMenuItem>Send Message</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Last active: {member.lastActive}</span>
                </div>
              </div>

              <div className="flex gap-4 mt-4 pt-4 border-t border-border">
                <div className="text-center flex-1">
                  <p className="text-lg font-bold text-foreground">{member.casesAssigned}</p>
                  <p className="text-xs text-muted-foreground">Cases</p>
                </div>
                <div className="text-center flex-1">
                  <p className="text-lg font-bold text-foreground">{member.queriesRun}</p>
                  <p className="text-xs text-muted-foreground">Queries</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
