import { ReactNode } from 'react';
import { Lock } from 'lucide-react';

interface PageHeaderProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function PageHeader({ icon, title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 mb-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          {icon && <div className="text-primary mt-1">{icon}</div>}
          <div>
            <h1 className="text-2xl font-bold text-foreground">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg w-fit">
        <Lock className="w-4 h-4 text-primary" />
        <span className="text-xs font-medium text-muted-foreground">End-to-End Encrypted</span>
      </div>
    </div>
  );
}
