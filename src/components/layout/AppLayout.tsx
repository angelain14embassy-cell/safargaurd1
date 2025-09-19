"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Home,
  ShieldAlert,
  User,
  FileScan,
  Settings,
  QrCode,
  Users,
  Search,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";

const menuItems = [
  { href: "/", label: "home", icon: Home },
  { href: "/dashboard", label: "incidents", icon: ShieldAlert },
  { href: "/explore", label: "explore", icon: Search },
  { href: "/profile", label: "profile", icon: User },
  { href: "/leaderboard", label: "leaderboard", icon: Users },
  { href: "/documents", label: "documents", icon: FileScan },
  { href: "/scanner", label: "scan_qr", icon: QrCode },
  { href: "/settings", label: "settings", icon: Settings },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const t = useTranslations("Sidebar");

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  as={Link}
                  href={item.href}
                  isActive={pathname === item.href}
                  tooltip={{ children: t(item.label as any) }}
                >
                  <item.icon />
                  <span>{t(item.label as any)}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <p className="text-xs text-sidebar-foreground/70 p-2">
            © {new Date().getFullYear()} SAFARGAURD
          </p>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
