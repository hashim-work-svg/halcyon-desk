import { Link } from "react-router";
import { Headset } from "lucide-react";

const FullLogo = () => {
  return (
    <Link to={'/'} className="flex items-center gap-2.5 overflow-hidden group">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
        <Headset className="size-4" strokeWidth={2.2} />
      </div>
      <div className="flex flex-col leading-none group-data-[state=collapsed]:hidden">
        <span className="text-sm font-semibold tracking-tight text-foreground whitespace-nowrap">
          Halcyon Desk
        </span>
        <span className="text-[11px] text-muted-foreground whitespace-nowrap mt-0.5">
          Support Ops
        </span>
      </div>
    </Link>
  );
};

export default FullLogo;
