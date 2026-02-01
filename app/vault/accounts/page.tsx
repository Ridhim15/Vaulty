'use client';

import { PageHeader } from '@/components/page-header';
import { Landmark, Eye, EyeOff, Plus, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const accounts = [
  {
    id: 1,
    name: 'Chase Total Checking',
    type: 'Primary',
    last4: '4589',
    balance: '$12,450.00',
    icon: 'C',
  },
  {
    id: 2,
    name: 'Wells Fargo Savings',
    type: 'Savings',
    last4: '9921',
    balance: '$45,230.50',
    icon: 'W',
  },
  {
    id: 3,
    name: 'BOA Money Market',
    type: 'Investment',
    last4: '5502',
    balance: '$28,750.00',
    icon: 'B',
  },
  {
    id: 4,
    name: 'Charles Schwab IRA',
    type: 'Retirement',
    last4: '7821',
    balance: '$156,340.00',
    icon: 'CS',
  },
  {
    id: 5,
    name: 'Apple Pay Cash',
    type: 'Digital',
    last4: '3847',
    balance: '$5,200.25',
    icon: 'AP',
  },
];

export default function AccountsPage() {
  const [showBalances, setShowBalances] = useState(true);

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <PageHeader
        icon={<Landmark className="w-8 h-8" />}
        title="Bank Accounts"
        subtitle="Manage your connected financial institutions and cards."
        action={
          <Link
            href="/vault/add"
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add New
          </Link>
        }
      />

      {/* Accounts List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Your Accounts ({accounts.length})</h3>
          <button
            onClick={() => setShowBalances(!showBalances)}
            className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          >
            {showBalances ? (
              <Eye className="w-5 h-5" />
            ) : (
              <EyeOff className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="space-y-2">
          {accounts.map((account) => (
            <Link
              key={account.id}
              href={`/vault/accounts/${account.id}`}
              className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:bg-muted transition-colors group"
            >
              {/* Account Icon */}
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center font-bold text-sm text-primary flex-shrink-0">
                {account.icon}
              </div>

              {/* Account Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-foreground truncate">{account.name}</h4>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded flex-shrink-0">
                    {account.type}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  •••• {account.last4}
                </p>
              </div>

              {/* Balance */}
              <div className="text-right flex-shrink-0">
                <p className="font-semibold text-foreground">
                  {showBalances ? account.balance : '••••••'}
                </p>
                <p className="text-xs text-muted-foreground">Available</p>
              </div>

              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
