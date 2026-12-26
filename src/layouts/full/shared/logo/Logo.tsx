import { Link } from 'react-router';
import { Headset } from 'lucide-react';
import { SidebarMenuButton } from 'src/components/ui/sidebar';

const Logo = () => {
  return (
    <Link to={'/'}>
      <SidebarMenuButton
        size="lg"
        className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
      >
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
          <Headset className="size-4" strokeWidth={2.2} />
        </div>
      </SidebarMenuButton>
    </Link>
  );
};

export default Logo;
