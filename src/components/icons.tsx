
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
  PackageOpen,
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
  packageOpen: PackageOpen,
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
    >
      <path
        d="M16.75 13.96c.27.13.45.3.56.49.12.19.18.39.18.61 0 .2-.06.39-.18.57s-.29.33-.5.45c-.21.12-.45.21-.73.28s-.58.1-s.9.1a4.23 4.23 0 0 1-2.04-.49c-.58-.25-1.12-.6-1.6-1.03s-.84-.9-1.11-1.38a5.41 5.41 0 0 1-.52-1.85c0-.35.03-.68.1-1.02s.18-.65.31-.93a1.4 1.4 0 0 1 .49-.68 1.35 1.35 0 0 1 .71-.34c.23-.05.47-.07.7-.07a1.3 1.3 0 0 1 .95.34c.26.24.4.53.4.88 0 .14-.02.29-.05.43s-.08.29-.14.43c-.06.14-.13.28-.2.43s-.16.29-.26.43l-.16.26c-.09.13-.18.26-.26.39-.08.13-.15.25-.21.36-.06.11-.11.23-.15.34s-.06.23-.06.34c0 .13.01.25.04.36s.08.22.14.31c.06.09.14.17.22.25.29.28.6.51.93.68.22.12.45.21.7.28.1.03.2.04.3.04.23 0 .46-.06.68-.18.22-.12.4-.29.53-.51s.2-.47.23-.74a.82.82 0 0 0-.07-.52 1.46 1.46 0 0 0-.55-.79c-.19-.16-.39-.24-.59-.24-.22 0-.43.06-.63.18-.2.12-.38.29-.54.51a.6.6 0 0 1-.41.2c-.1 0-.21-.02-.3-.07s-.18-.12-.25-.21c-.07-.09-.13-.19-.17-.3s-.06-.23-.06-.35a.98.98 0 0 1 .28-.72c.19-.18.42-.27.7-.27.2 0 .39.04.57.11s.35.18.49.34c.14.16.26.35.35.59s.13.49.13.75-.01.51-.04.74-.1.46-.19.66a2.8 2.8 0 0 1-.49 1.03c-.26.33-.58.6-s.95.79a3.25 3.25 0 0 1-1.27.42 4.4 4.4 0 0 1-1.39.12 5.07 5.07 0 0 1-2.43-.58 6.8 6.8 0 0 1-2.14-1.6 7.2 7.2 0 0 1-1.5-2.2c-.34-.8-.5-1.68-.5-2.62a7.3 7.3 0 0 1 .45-2.5 5.07 5.07 0 0 1 1.25-1.95 4.31 4.31 0 0 1 1.88-1.24 4.92 4.92 0 0 1 2.38-.44h.02c.83 0 1.6.14 2.28.42a4.9 4.9 0 0 1 1.8 1.18 5.7 5.7 0 0 1 1.2, 1.77 6.07 6.07 0 0 1 .6, 2.23c.03.78-.07 1.52-.3 2.22"
      />
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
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
