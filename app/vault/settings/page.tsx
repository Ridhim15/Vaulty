import { PageHeader } from '@/components/page-header';
import { Settings, Fingerprint, Shield } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <PageHeader
        icon={<Settings className="w-8 h-8" />}
        title="Settings"
        subtitle="Manage how you log in, control auto-lock settings, and configure who can access your family vault."
      />

      <div className="space-y-6">
        {/* Security & Access Section */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Security & Access</h2>
          </div>

          {/* Login & Security */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Login & Security</h3>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <Fingerprint className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Biometric Login</p>
                  <p className="text-xs text-muted-foreground">Use TouchID or Windows Hello to sign in quickly.</p>
                </div>
              </div>
              <div className="relative w-12 h-6 bg-primary rounded-full cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border my-6"></div>

          {/* Family Members */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Family Members</h3>

            <div className="space-y-2">
              {[
                { name: 'John Smith', role: 'Owner' },
                { name: 'Jane Smith', role: 'Admin' },
                { name: 'Emma Smith', role: 'Viewer' },
              ].map((member, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-bold text-sm text-primary">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <button className="text-xs px-3 py-1 text-muted-foreground hover:text-foreground hover:bg-background rounded-lg transition-colors">
                    Manage
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-lg font-semibold text-foreground mb-6">Preferences</h2>

          <div className="space-y-4">
            {[
              {
                title: 'Auto-lock Timeout',
                description: 'Lock vault after 5 minutes of inactivity',
              },
              {
                title: 'Two-Factor Authentication',
                description: 'Add extra layer of security to your vault',
              },
              {
                title: 'Notifications',
                description: 'Get alerts for vault access and updates',
              },
            ].map((pref, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{pref.title}</p>
                  <p className="text-xs text-muted-foreground">{pref.description}</p>
                </div>
                <button className="text-xs px-3 py-1 text-muted-foreground hover:text-foreground hover:bg-background rounded-lg transition-colors">
                  Configure
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6 space-y-4">
          <h2 className="text-lg font-semibold text-destructive mb-6">Danger Zone</h2>

          <button className="w-full px-4 py-3 bg-destructive/10 text-destructive border border-destructive/20 rounded-lg hover:bg-destructive/20 transition-colors text-sm font-medium">
            Export Vault Data
          </button>
          <button className="w-full px-4 py-3 bg-destructive/10 text-destructive border border-destructive/20 rounded-lg hover:bg-destructive/20 transition-colors text-sm font-medium">
            Delete Vault & All Data
          </button>
        </div>
      </div>
    </div>
  );
}
