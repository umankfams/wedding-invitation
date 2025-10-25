
import {
  Activity,
  ArrowUpCircle,
  BellRing,
  CalendarClock,
  Check,
  Clapperboard,
  Copy,
  Edit,
  Eye,
  Heart,
  BookOpen,
  Calendar,
  Gift,
  HeartHandshake,
  Home,
  Link,
  LogOut,
  Mail,
  MailOpen,
  Menu,
  MessageSquare,
  Music,
  Package,
  Palette,
  Pause,
  Play,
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
  Gem,
  Headset,
  Facebook,
  Instagram,
  Twitter,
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
  activity: Activity,
  mail: Mail,
  heart: Heart,
  calendar: Calendar,
  gift: Gift,
  bookOpen: BookOpen,
  pause: Pause,
  playIcon: Play,
  gem: Gem,
  headset: Headset,
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  badgeDollar: (props: LucideProps) => (
     <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  ),
  mailHeart: (props: LucideProps) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12.87a2.5 2.5 0 0 0-4.22-2.15l-.23.33-.23-.33a2.5 2.5 0 0 0-4.22 2.15V13a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-.13Z" />
      <path d="M22 4H2" />
      <path d="M22 18H2" />
      <path d="m2 4 10 7 10-7" />
    </svg>
  ),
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
        <path d="M19.05 4.94A10 10 0 0 0 4.94 19.05 10 10 0 0 0 19.05 4.94ZM12 20a8 8 0 0 1-8-8 8 8 0 1 1 16 0 8 8 0 0 1-8 8Zm-2.2-6.13c-.26 0-.51-.1-.7-.29-.18-.18-.28-.43-.28-.7 0-.27.1-.52.28-.7.19-.19.44-.29.7-.29s.51.1.7.29c.18.18.28.43.28.7 0 .27-.1.52-.28.7a.98.98 0 0 1-.7.29Zm4.4 0c-.26 0-.51-.1-.7-.29-.18-.18-.28-.43-.28-.7 0-.27.1-.52.28-.7.19-.19.44-.29.7-.29s.51.1.7.29c.18.18.28.43. ২৮.7 0 .27-.1.52-.28.7a.98.98 0 0 1-.7.29ZM8.43 7.82h7.14c.33 0 .6-.27.6-.6s-.27-.6-.6-.6H8.43c-.33 0-.6.27-.6.6s.27.6.6.6Z" />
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
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  ),
  logo: (props: LucideProps) => (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 256 256"
      fill="currentColor"
    >
      <path d="M164.87,113.55l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L124,125.32V40a8,8,0,0,1,16,0v85.32l23.55-23.09a8,8,0,0,1,11.32,11.32Z"></path>
      <path d="M216,40H176a8,8,0,0,0,0,16h40a8,8,0,0,1,8,8V192a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H80a8,8,0,0,0,0-16H40a24,24,0,0,0-24,24V192a24,24,0,0,0,24,24H216a24,24,0,0,0,24-24V64A24,24,0,0,0,216,40Z"></path>
    </svg>
  ),
};
