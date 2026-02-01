'use client';

import { PageHeader } from '@/components/page-header';
import { Landmark, Eye, EyeOff, Copy, Edit2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AccountDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [showAccountNumber, setShowAccountNumber] = useState(false);
  const [copied, setCopied] = useState(false);

  const accountData = {
    name: 'Chase Bank - Total Checking',
    accountNumber: '•••• •••• •••• 8829',
    balance: '$14,250.00',
    updated: 'Oct 24, 2023 • 2:30 PM',
    holder: 'John & Jane Doe',
    type: 'Joint Checking',
    username: 'DoeFamily2024',
    card: '•••• •••• •••• 4242',
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(accountData.username);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-2">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <PageHeader
        icon={<Landmark className="w-8 h-8" />}
        title="Chase Checking"
        action={
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
            <Edit2 className="w-4 h-4" />
            Edit Account
          </button>
        }
      />

      {/* Account Details */}
      <div className="space-y-6">
        {/* Header Info */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Account</p>
            <p className="font-semibold text-foreground">{accountData.name}</p>
            <p className="text-xs text-muted-foreground mt-1">Last updated: {accountData.updated}</p>
          </div>
        </div>

        {/* Financial Info */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Account Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Current Balance</p>
              <p className="text-2xl font-bold text-primary">{accountData.balance}</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-muted-foreground">Account Number</p>
                <button
                  onClick={() => setShowAccountNumber(!showAccountNumber)}
                  className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showAccountNumber ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="font-mono text-sm text-foreground">
                {showAccountNumber ? '1234 5678 9012 8829' : accountData.accountNumber}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground mb-2">Account Holder</p>
              <p className="text-sm text-foreground">{accountData.holder}</p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground mb-2">Account Type</p>
              <p className="text-sm text-foreground">{accountData.type}</p>
            </div>
          </div>
        </div>

        {/* Login Credentials */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Login Credentials</h3>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Username / ID</p>
            <div className="flex items-center justify-between gap-2 p-3 bg-muted rounded-lg">
              <p className="font-mono text-sm text-foreground">{accountData.username}</p>
              <button
                onClick={handleCopy}
                className={`p-2 rounded-lg transition-colors ${
                  copied ? 'text-green-500 bg-green-500/10' : 'text-muted-foreground hover:text-foreground hover:bg-background'
                }`}
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Access Cards */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Quick Access</h3>

          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/5 to-transparent rounded-lg border border-primary/20">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-primary">VI</span>
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Card</p>
              <p className="font-mono font-semibold text-foreground">{accountData.card}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
