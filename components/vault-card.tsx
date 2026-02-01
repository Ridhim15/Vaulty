'use client';

import { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface VaultCardProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  value?: string;
  onClick?: () => void;
  className?: string;
}

export function VaultCard({
  icon,
  title,
  subtitle,
  value,
  onClick,
  className = '',
}: VaultCardProps) {
  return (
    <div
      onClick={onClick}
      className={`p-4 bg-card border border-border rounded-lg hover:bg-muted transition-colors cursor-pointer ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="text-primary mt-1">{icon}</div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-foreground truncate">{title}</h3>
            {subtitle && (
              <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
            )}
          </div>
        </div>
        {value && <span className="text-sm font-semibold text-primary whitespace-nowrap">{value}</span>}
      </div>
      {onClick && (
        <div className="absolute right-4 top-4 text-muted-foreground">
          <ChevronRight className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
