import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import {
  User,
  Bell,
  Shield,
  Palette,
  Key,
  Mail,
  Smartphone,
  Save
} from 'lucide-react';

export default function Settings() {
  return (
    <MainLayout title="Settings" subtitle="Manage your preferences">
      <div className="max-w-4xl animate-fade-in">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="w-4 h-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2">
              <Palette className="w-4 h-4" />
              Appearance
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="rounded-xl border border-border bg-card p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">Profile Information</h3>
                <p className="text-sm text-muted-foreground">Update your personal details</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="Ali Moradi" className="bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="ali.moradi7@ut.ac.ir" className="bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select defaultValue="hunter">
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="admin">Administrator</SelectItem>
                      <SelectItem value="hunter">Threat Hunter</SelectItem>
                      <SelectItem value="analyst">SOC Analyst</SelectItem>
                      <SelectItem value="responder">Responder</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue="utc">
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="utc">UTC</SelectItem>
                      <SelectItem value="est">Eastern Time</SelectItem>
                      <SelectItem value="pst">Pacific Time</SelectItem>
                      <SelectItem value="cet">Central European</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button className="bg-primary hover:bg-primary/90">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <div className="rounded-xl border border-border bg-card p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">Notification Preferences</h3>
                <p className="text-sm text-muted-foreground">Configure how you receive alerts</p>
              </div>

              <div className="space-y-4">
                {[
                  { id: 'critical', label: 'Critical Alerts', description: 'Immediate notification for critical threats', icon: Bell, defaultChecked: true },
                  { id: 'high', label: 'High Priority Alerts', description: 'Notifications for high priority events', icon: Bell, defaultChecked: true },
                  { id: 'email', label: 'Email Notifications', description: 'Receive daily digest via email', icon: Mail, defaultChecked: false },
                  { id: 'mobile', label: 'Mobile Push', description: 'Push notifications to mobile app', icon: Smartphone, defaultChecked: true },
                  { id: 'hunt', label: 'Hunt Completions', description: 'Notify when scheduled hunts complete', icon: Bell, defaultChecked: true },
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <Switch defaultChecked={item.defaultChecked} />
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Change Password</h3>
                  <p className="text-sm text-muted-foreground">Update your account password</p>
                </div>

                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <Label htmlFor="current">Current Password</Label>
                    <Input id="current" type="password" className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new">New Password</Label>
                    <Input id="new" type="password" className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm">Confirm New Password</Label>
                    <Input id="confirm" type="password" className="bg-background border-border" />
                  </div>
                </div>

                <Button className="bg-primary hover:bg-primary/90">
                  <Key className="w-4 h-4 mr-2" />
                  Update Password
                </Button>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Two-Factor Authentication</h3>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Authenticator App</p>
                      <p className="text-sm text-muted-foreground">Use an authenticator app for 2FA</p>
                    </div>
                  </div>
                  <Button variant="outline" className="border-border">
                    Enable
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance">
            <div className="rounded-xl border border-border bg-card p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">Appearance Settings</h3>
                <p className="text-sm text-muted-foreground">Customize your interface</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
                  <div>
                    <p className="font-medium text-foreground">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Optimized for SOC environments</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
                  <div>
                    <p className="font-medium text-foreground">Compact View</p>
                    <p className="text-sm text-muted-foreground">Show more data with smaller spacing</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
                  <div>
                    <p className="font-medium text-foreground">Live Animations</p>
                    <p className="text-sm text-muted-foreground">Enable real-time visual effects</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
