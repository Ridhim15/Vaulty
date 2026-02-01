'use client';

import { PageHeader } from '@/components/page-header';
import { CreditCard, Plus, Lock } from 'lucide-react';
import Link from 'next/link';

const cards = [
  {
    id: 1,
    holder: 'Alex Morgan',
    last4: '4242',
    expires: '12/25',
    type: 'VISA',
    label: "Dad's Personal",
    default: true,
  },
  {
    id: 2,
    holder: 'Joint Account',
    last4: '9882',
    expires: '08/26',
    type: 'Mastercard',
    label: 'Joint Account',
    default: false,
  },
  {
    id: 3,
    holder: 'Jane Doe',
    last4: '3333',
    expires: '05/25',
    type: 'AMEX',
    label: "Mom's Backup",
    default: false,
  },
];

export default function CardsPage() {
  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <PageHeader
        icon={<CreditCard className="w-8 h-8" />}
        title="Cards Vault"
        subtitle="Securely manage and view your stored family payment methods."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
            <Lock className="w-4 h-4" />
            Lock Vault
          </button>
        }
      />

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-6 text-primary-foreground space-y-4 shadow-lg"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{card.type}</span>
              <div className="text-right">
                {card.default && (
                  <span className="text-xs font-medium px-2 py-1 bg-primary-foreground/20 rounded-full">Default</span>
                )}
              </div>
            </div>

            {/* Card Number */}
            <div className="flex-1">
              <p className="text-xs opacity-75 mb-2">Card Number</p>
              <p className="font-mono text-lg tracking-widest">•••• •••• •••• {card.last4}</p>
            </div>

            {/* Card Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-primary-foreground/20">
              <div>
                <p className="text-xs opacity-75">Cardholder</p>
                <p className="font-medium text-sm">{card.holder}</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-75">Expires</p>
                <p className="font-medium text-sm">{card.expires}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Card Info */}
      <div className="mt-8 p-4 bg-card border border-border rounded-lg space-y-2">
        <div className="space-y-3">
          {cards.map((card) => (
            <div key={card.id} className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-foreground">{card.label}</p>
                  <p className="text-xs text-muted-foreground">•••• {card.last4}</p>
                </div>
              </div>
              {card.default && (
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">Default</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add New Card */}
      <Link
        href="/vault/add"
        className="fixed lg:static bottom-24 lg:bottom-auto right-4 lg:right-auto w-12 h-12 lg:w-auto lg:h-auto lg:mt-6 flex items-center justify-center lg:justify-start gap-2 bg-primary text-primary-foreground rounded-full lg:rounded-lg hover:bg-primary/90 transition-colors lg:px-4 lg:py-3 shadow-lg"
      >
        <Plus className="w-6 h-6" />
        <span className="hidden lg:inline text-sm font-medium">Add New Card</span>
      </Link>
    </div>
  );
}
