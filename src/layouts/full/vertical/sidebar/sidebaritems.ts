import { uniqueId } from "lodash";
import {
  BookOpen,
  CircleUserRound,
  FormInput,
  House,
  Lock,
  LogIn,
  LucideIcon,
  NotebookText,
  ShieldCheck,
  Smile,
  Table2,
  Ticket,
  UserPlus,
} from "lucide-react";

export interface ChildItem {
  id?: number | string;
  name: string;
  icon?: LucideIcon;
  items?: ChildItem[];
  item?: unknown;
  url?: string;
  color?: string;
  disabled?: boolean;
  subtitle?: string;
  badge?: boolean;
  badgeType?: string;
  badgeContent?: string;
  isActive?: boolean;
  external?: boolean;
  isPro?: boolean;
}

export interface MenuItem {
  heading?: string;
  name?: string;
  icon?: LucideIcon;
  id?: number;
  to?: string;
  item?: MenuItem[];
  items?: ChildItem[];
  url?: string;
  disabled?: boolean;
  subtitle?: string;
  badgeType?: string;
  badge?: boolean;
  badgeContent?: string;
  isActive?: boolean;
  isPro?: boolean;
}

const SidebarContent: MenuItem[] = [
  {
    heading: "Overview",
    items: [
      {
        id: uniqueId(),
        name: "Support Desk",
        icon: House,
        url: "/",
      },
    ],
  },
  {
    heading: "Workspace",
    items: [
      {
        id: uniqueId(),
        name: "Ticket Queue",
        icon: Ticket,
        url: "/apps/tickets",
      },
      {
        id: uniqueId(),
        name: "Agent Notes",
        icon: NotebookText,
        url: "/apps/notes",
      },
      {
        name: "Knowledge Base",
        id: uniqueId(),
        icon: BookOpen,
        items: [
          {
            id: uniqueId(),
            name: "Articles",
            url: "/apps/blog/post",
          },
          {
            id: uniqueId(),
            name: "Article Detail",
            url: "/apps/blog/detail/streaming-video-way-before-it-was-cool-go-dark-tomorrow",
          },
          {
            id: uniqueId(),
            name: "Write Article",
            url: "/apps/blog/create",
          },
          {
            id: uniqueId(),
            name: "Manage Articles",
            url: "/apps/blog/manage-blog",
          },
        ],
      },
    ],
  },
  {
    heading: "Operations",
    items: [
      {
        id: uniqueId(),
        name: "SLA Directory",
        icon: Table2,
        url: "/pages/tables",
      },
      {
        id: uniqueId(),
        name: "Intake Forms",
        icon: FormInput,
        url: "/pages/form",
      },
      {
        id: uniqueId(),
        name: "Agent Profile",
        icon: CircleUserRound,
        url: "/pages/user-profile",
      },
      {
        id: uniqueId(),
        name: "Icons Library",
        icon: Smile,
        url: "/icons/iconify",
      },
    ],
  },
  {
    heading: "Access",
    items: [
      {
        name: "Sign In",
        id: uniqueId(),
        icon: LogIn,
        url: "/auth/auth2/login",
      },
      {
        name: "Register",
        id: uniqueId(),
        icon: UserPlus,
        url: "/auth/auth2/register",
      },
      {
        name: "Reset Password",
        id: uniqueId(),
        icon: Lock,
        url: "/auth/auth2/forgot-password",
      },
      {
        name: "Two-Factor",
        id: uniqueId(),
        icon: ShieldCheck,
        url: "/auth/auth2/two-steps",
      },
    ],
  },
];

export default SidebarContent;
