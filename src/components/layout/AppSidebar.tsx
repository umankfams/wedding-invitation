
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/user/home", label: "Beranda", icon: Icons.home },
  { href: "/user/profile", label: "Profil", icon: Icons.user },
  { href: "/user/invitations/nuna-rafi/settings", label: "Pengaturan", icon: Icons.settings, matchStartsWith: "/user/invitations" },
  { href: "/user/gifts", label: "Amplop Masuk", icon: Icons.shoppingBag },
  { href: "/user/upgrade", label: "Upgrade Undangan", icon: Icons.shoppingCart },
];

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string, matchStartsWith?: string) => {
    if (matchStartsWith) {
      return pathname.startsWith(matchStartsWith);
    }
    return pathname === href;
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Icons.logo className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold font-headline text-foreground group-data-[collapsible=icon]:hidden">
            Inveet.id
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href, item.matchStartsWith)}
                tooltip={{ children: item.label, side: "right" }}
                className="justify-start"
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
