import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router';

export function NavSecondary() {
  return (
    <div className="-mx-4 border-t border-b border-border px-5 py-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 shrink-0" />
                <span className="font-medium text-sm text-foreground">SLA Attainment</span>
              </div>
              <span className="font-medium text-sm text-foreground">96%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-foreground/10 overflow-hidden">
              <div className="h-full w-[96%] bg-foreground rounded-full" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            142/148 tickets inside target SLA
          </p>
        </div>
        <Link
          to="/apps/tickets"
          className="w-full cursor-pointer h-9 flex items-center justify-center bg-foreground text-background hover:bg-foreground/90 rounded-lg text-sm font-medium"
        >
          Open Ticket Queue
        </Link>
      </div>
    </div>
  );
}
