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
      <path d="M16.75 13.96c.25.13.4.26.46.4.08.17.1.38.04.61s-.17.45-.3.58c-.14.13-.3.2-.48.24-.18.04-.45.03-.83-.09-.38-.13-.8-.28-1.28-.5-1.14-.5-2.13-1.13-2.93-1.9-.9-.83-1.58-1.8-1.95-2.73-.02-.05-.03-.1-.03-.15s0-.1.02-.14c.02-.04.05-.1.1-.17.05-.07.1-.12.13-.15.04-.03.1-.07.14-.1.04-.03.1-.05.13-.05.03,0,.1,0,.18.02.08.03.14.04.2.06.05.02.1.04.16.08.06.03.1.08.15.13.05.05.1.1.13.15.03.05.05.1.07.14.02.04.03.1.03.15s0-.1-.02-.14c-.02.04-.05-.1-.1-.17-.05-.07-.1-.12-.13-.15-.04-.03-.1-.07-.14-.1-.04.03-.1.05-.13.05-.03,0-.1,0-.18-.02-.08-.03-.14-.04-.2-.06a.6.6,0,0,1-.16-.08.56.56,0,0,1-.15-.13c-.05-.05-.1-.1-.13-.15-.03-.05-.05-.1-.07-.14-.02-.04-.03-.1-.03-.15s0-.1.02-.14c.02-.04.05-.1.1-.17.05-.07.1-.12.13-.15.04-.03.1-.07.14-.1.04-.03.1-.05.13-.05.03,0,.1,0,.18.02.08.03.14.04.2.06.05.02.1.04.16.08.06.03.1.08.15.13.05.05.1.1.13.15s.05.1.07.14c.02.04.03.1.03.15s0-.1-.02-.14c-.02.04-.05-.1-.1-.17-.05-.07-.1-.12-.13-.15l.1.17c.05.08.1.15.13.2.03.05.05.1.05.14s0,.1-.02.14a1.34,1.34,0,0,1-.39.58c-.14.13-.3.2-.48.24-.18.04-.45.03-.83-.09-1.1-.3-2.14-.83-3.02-1.5-.88-.67-1.6-1.5-2.1-2.43-.5-1-.8-2.07-.8-3.13,0-1.2.35-2.35,1-3.45.65-1.1,1.5-2,2.5-2.7s2.1-.9,3.2-.9c.5,0,1,0,1.4.1s.8.2,1.2.4c.4.2.7.4,1,.7s.5.6.7.9.3.6.4.9c.1.3.1.6.1.9s0,.6-.1.9c-.1.3-.2.6-.4.9s-.4.5-.7.7a2.07,2.07,0,0,1-2.6-2.6c.2-.3.5-.5.7-.7.3-.2.6-.4.9-.4.3-.1.6-.1.9-.1s.6,0,.9.1.6.2.9.4.5.4.7.7.3.5.4.8.1.6.1.9,0,.6-.1.9c-.1.3-.2.6-.4.8s-.4.5-.7.7a2.07,2.07,0,0,1-2.6-2.6c.3-.3.5-.5.8-.7.3-.2.6-.4._9-.4.3-.1.6-.1.9-.1,1,0,2,.3,2.8.9.8.6,1.4,1.4,1.7,2.3.3.9.3,1.9,0,2.8-.3.9-1,1.7-1.7,2.3a4.65,4.65,0,0,1-6.1-4.5c.3-.9.8-1.7,1.5-2.3.6.7,1,1.5,1.1,2.4.2.9,0,1.9-.4,2.7s-1,1.5-1.8,2a5,5,0,0,1-6.8-.4c-.5-.4-1-.8-1.3-1.3s-.5-1-.6-1.6a5.4,5.4,0,0,1-3.3-3.3,5.4,5.4,0,0,1,3.3,3.3c.6.1,1.1.4,1.6.6s1,.5,1.3,1.3a5,5,0,0,1,.4,6.8,5,5,0,0,1-6.8-.4,4.65,4.65,0,0,1,4.5-6.1c.9.3,1.7.8,2.3,1.5.6.7,1,1.5,1.1,2.4.2.9,0,1.9-.4,2.7s-1,1.5-1.8,2a5,5,0,0,1-6.8-.4c-.5-.4-1-.8-1.3-1.3s-.5-1-.6-1.6a5.4,5.4,0,0,1-3.3-3.3,5.4,5.4,0,0,1,3.3,3.3c.6.1,1.1.4,1.6.6s1,.5,1.3,1.3a5,5,0,0,1-7.2,0,5,5,0,0,1,0,7.2,5.2,5.2,0,0,1,10.4,0,5.2,5.2,0,0,1,0,10.4Z" />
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

    