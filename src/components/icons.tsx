import {
  ArrowUpCircle,
  BellRing,
  CalendarClock,
  Check,
  Clapperboard,
  Copy,
  Edit,
  Eye,
  HeartHandshake,
  Home,
  Link,
  LogOut,
  MailOpen,
  Menu,
  MessageSquare,
  Music,
  Package,
  Palette,
  Quote,
  RefreshCcw,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Type,
  User,
  Users,
  Wallet,
  X,
  ChevronRight,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

export const Icons = {
  home: Home,
  settings: Settings,
  shoppingBag: MessageSquare,
  shoppingCart: ShoppingCart,
  feedback: MessageSquare,
  user: User,
  logout: LogOut,
  menu: Menu,
  upgrade: ArrowUpCircle,
  link: Link,
  edit: Edit,
  copy: Copy,
  package: Package,
  eye: Eye,
  check: Check,
  x: X,
  users: Users,
  refresh: RefreshCcw,
  brideGroom: HeartHandshake,
  location: CalendarClock,
  design: Palette,
  title: Type,
  music: Music,
  prokes: ShieldCheck,
  quotes: Quote,
  livestream: Clapperboard,
  popup: MailOpen,
  wallet: Wallet,
  whatsappThumbnail: MessageSquare,
  notification: BellRing,
  chevronRight: ChevronRight,
  whatsapp: (props: LucideProps) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16.75 13.96c.25.13.4.26.46.4.08.17.1.38.04.61s-.17.45-.3.58c-.14.13-.3.2-.48.24-.18.04-.45.03-.83-.09-.38-.13-.8-.28-1.28-.5-1.14-.5-2.13-1.13-2.93-1.9-.9-.83-1.58-1.8-1.95-2.73-.02-.05-.03-.1-.03-.15s0-.1.02-.14c.02-.04.05-.1.1-.17.05-.07.1-.12.13-.15.04-.03.1-.07.14-.1.04-.03.1-.05.13-.05.03,0,.1,0,.18.02.08.03.14.04.2.06.05.02.1.04.16.08.06.03.1.08.15.13.05.05.1.1.13.15.03.05.05.1.07.14.02.04.03.1.03.15s0,.1-.02.14c-.02.04-.05.1-.1.17-.05.07-.1.12-.13.15-.04.03-.1.07-.14.1-.04.03-.1.05-.13.05-.03,0-.1,0-.18-.02-.08-.03-.14-.04-.2-.06a.6.6,0,0,1-.16-.08.56.56,0,0,1-.15-.13c-.05-.05-.1-.1-.13-.15-.03-.05-.05-.1-.07-.14-.02-.04-.03-.1-.03-.15s0-.1.02-.14c.02-.04.05-.1.1-.17.05-.07.1-.12.13-.15.04-.03.1-.07.14-.1.04-.03.1-.05.13-.05.03,0,.1,0,.18.02.08.03.14.04.2.06.05.02.1.04.16.08.06.03.1.08.15.13.05.05.1.1.13.15.03.05.05.1.07.14.02.04.03.1.03.15z" /><path d="M19.1,4.9C15.2,1,8.8,1,4.9,4.9S1,15.2,4.9,19.1,15.2,23,19.1,19.1,23,8.8,19.1,4.9zM12,21.1c-5,0-9-4-9-9s4-9,9-9,9,4,9,9-4,9-9,9z" />
    </svg>
  ),
  play: (props: LucideProps) => (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      stroke="currentColor" 
      strokeWidth="0" 
      strokeLinecap="round" 
      strokeLinejoin="round">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
  ),
  logo: (props: LucideProps) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className="h-6 w-6"
    >
      <rect width="256" height="256" fill="none" />
      <path
        d="M128,24A104,104,0,1,0,232,128,104.2,104.2,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-48V128a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm0-80V80a8,8,0,0,1,16,0v8a8,8,0,0,1-16,0Z"
        fill="currentColor"
      />
    </svg>
  ),
};
