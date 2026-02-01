'use client';

import { useState } from 'react';
import { Fingerprint, Lock, Eye } from 'lucide-react';
import Link from 'next/link';

export function UnlockScreen() {
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleUnlock = async () => {
    setIsUnlocking(true);
    // Simulate unlock delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsUnlocking(false);
    window.location.href = '/dashboard';
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Family Vault</h1>
          <p className="text-sm text-muted-foreground">Locked</p>
        </div>

        {/* Content Card */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
          {/* Welcome */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Fingerprint className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-foreground">Secure Access</h2>
                <p className="text-xs text-muted-foreground">Welcome back, Jonathan</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={handleUnlock}
              disabled={isUnlocking}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50"
            >
              <Fingerprint className="w-5 h-5" />
              {isUnlocking ? 'Unlocking...' : 'Unlock with Biometric'}
            </button>
            <button className="w-full flex items-center justify-center gap-2 bg-muted text-foreground px-4 py-3 rounded-lg hover:bg-muted/80 transition-colors text-sm">
              <Eye className="w-4 h-4" />
              Use PIN instead
            </button>
          </div>

          {/* Security Badge */}
          <div className="p-3 bg-muted rounded-lg flex items-center gap-2">
            <Lock className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">End-to-end encrypted</span>
          </div>

          {/* Help Link */}
          <div className="text-center">
            <Link href="#" className="text-xs text-primary hover:underline">
              Forgot your credentials?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
