'use client';

import { PageHeader } from '@/components/page-header';
import { VaultCard } from '@/components/vault-card';
import { Lock, Landmark, CreditCard, FileText, Badge, ChevronRight, Activity } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const recentActivities = [
    {
      title: 'Tax Return 2023 added',
      sub: 'Uploaded by Sarah • 2 hours ago',
      icon: FileText,
      color: 'text-blue-500',
    },
    {
      title: 'Netflix Password updated',
      sub: 'Updated by John • Yesterday',
      icon: Lock,
      color: 'text-purple-500',
    },
    {
      title: 'New Amex Gold added',
      sub: 'Added by Sarah • 3 days ago',
      icon: CreditCard,
      color: 'text-orange-500',
    },
  ];

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto">
      <PageHeader
        icon={<Lock className="w-8 h-8" />}
        title="The Smith Family Vault"
        subtitle="Welcome back. Your vault is secure."
      />

      {/* Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <VaultCard
          icon={<Landmark className="w-6 h-6" />}
          title="Bank Accounts"
          subtitle="5 Accounts"
          onClick={() => (window.location.href = '/vault/accounts')}
        />
        <VaultCard
          icon={<CreditCard className="w-6 h-6" />}
          title="Payment Cards"
          subtitle="3 Cards"
          onClick={() => (window.location.href = '/vault/cards')}
        />
        <VaultCard
          icon={<FileText className="w-6 h-6" />}
          title="Documents"
          subtitle="12 Files"
          onClick={() => (window.location.href = '/vault/documents')}
        />
        <VaultCard
          icon={<Badge className="w-6 h-6" />}
          title="Identity"
          subtitle="4 IDs"
        />
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">Recent Activity</h2>
          <Link href="#" className="text-sm text-primary hover:underline">
            View All
          </Link>
        </div>

        <div className="space-y-2">
          {recentActivities.map((activity, idx) => {
            const Icon = activity.icon;
            return (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
              >
                <div className="flex items-start gap-3 flex-1">
                  <div className={`w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center ${activity.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{activity.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{activity.sub}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
