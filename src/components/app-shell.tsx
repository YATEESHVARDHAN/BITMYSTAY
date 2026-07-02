import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter,
  SidebarProvider, SidebarTrigger, useSidebar,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyProfile } from "@/lib/profile.functions";
import { LogOut, Settings as SettingsIcon, User as UserIcon, Bell } from "lucide-react";

export type NavItem = { title: string; url: string; icon: React.ComponentType<{ className?: string }>; badge?: string };
export type NavGroup = { label: string; items: NavItem[] };

export function AppShell({
  groups, title, headerRight,
}: { groups: NavGroup[]; title: string; headerRight?: ReactNode; children?: ReactNode }) {
  return (
    <SidebarProvider>
      <ShellInner groups={groups} title={title} headerRight={headerRight} />
    </SidebarProvider>
  );
}

function ShellInner({ groups, title, headerRight, children }: { groups: NavGroup[]; title: string; headerRight?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar groups={groups} />
      <div className="flex flex-1 flex-col">
        <TopBar title={title} right={headerRight} />
        <main className="flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}

function AppSidebar({ groups }: { groups: NavGroup[] }) {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b px-4 py-4">
        {collapsed ? (
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">B</span>
        ) : <Logo />}
      </SidebarHeader>
      <SidebarContent>
        {groups.map(g => (
          <SidebarGroup key={g.label}>
            {!collapsed && <SidebarGroupLabel className="text-[10px] uppercase tracking-wider">{g.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map(item => {
                  const active = pathname === item.url || (item.url !== "/" && pathname.startsWith(item.url + "/")) || pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                        <Link to={item.url} className="flex items-center gap-3">
                          <item.icon className="h-4 w-4 shrink-0" />
                          <span>{item.title}</span>
                          {item.badge && <span className="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">{item.badge}</span>}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => signOut()} tooltip="Sign out" className="text-destructive">
              <LogOut className="h-4 w-4" /><span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

async function signOut() {
  await supabase.auth.signOut();
  window.location.href = "/";
}

function TopBar({ title, right }: { title: string; right?: ReactNode }) {
  const fetchProfile = useServerFn(getMyProfile);
  const { data: me } = useQuery({ queryKey: ["me"], queryFn: () => fetchProfile() });
  const initials = ((me?.profile?.first_name?.[0] ?? "") + (me?.profile?.last_name?.[0] ?? "")).toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b glass-strong px-4 sm:px-6">
      <SidebarTrigger className="-ml-1" />
      <div className="flex-1">
        <h1 className="font-display text-lg text-ink">{title}</h1>
      </div>
      {right}
      <Button variant="ghost" size="icon" className="relative rounded-full">
        <Bell className="h-4 w-4" />
        <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-full p-1 pr-3 hover:bg-secondary">
            <Avatar className="h-8 w-8"><AvatarImage src={me?.profile?.avatar_url ?? undefined} /><AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">{initials}</AvatarFallback></Avatar>
            <span className="hidden text-sm font-medium text-ink sm:inline">{me?.profile?.first_name ?? "You"}</span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="font-normal">
            <div className="text-sm font-semibold">{me?.profile?.first_name} {me?.profile?.last_name}</div>
            <div className="text-xs text-muted-foreground">{me?.profile?.email}</div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild><Link to="/app/profile"><UserIcon className="h-4 w-4" /> Profile</Link></DropdownMenuItem>
          <DropdownMenuItem asChild><Link to="/app/settings"><SettingsIcon className="h-4 w-4" /> Account Settings</Link></DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={signOut} className="text-destructive"><LogOut className="h-4 w-4" /> Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

// Hook to use shell with children
export function Shell({ groups, title, children, headerRight }: { groups: NavGroup[]; title: string; children: ReactNode; headerRight?: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar groups={groups} />
        <div className="flex flex-1 flex-col min-w-0">
          <TopBar title={title} right={headerRight} />
          <main className="flex-1 overflow-x-hidden">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
