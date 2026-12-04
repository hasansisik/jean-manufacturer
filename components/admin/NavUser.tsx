"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ChevronsUpDown, LogOut } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { fetchMe, logout, selectAuth } from "@/lib/store/slices/authSlice";
import { Avatar, AvatarFallback } from "@/components/admin/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/admin/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/admin/ui/sidebar";
import { Skeleton } from "@/components/admin/ui/skeleton";

/** Signed-in admin from Redux. Verifies the session once (expired → /admin-login). */
export default function NavUser() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { admin } = useAppSelector(selectAuth);

  useEffect(() => {
    dispatch(fetchMe()); // no-op if the session was already checked
  }, [dispatch]);

  if (!admin) return <Skeleton className="h-12 w-full rounded-md" />;

  const initials = admin.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const signOut = async () => {
    await dispatch(logout());
    router.replace("/admin-login");
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
              <Avatar className="size-8 rounded-md">
                <AvatarFallback className="rounded-md">{initials}</AvatarFallback>
              </Avatar>
              <span className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{admin.name}</span>
                <span className="truncate text-xs text-muted-foreground">{admin.email}</span>
              </span>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <span className="block text-sm font-medium">{admin.name}</span>
              <span className="block text-xs text-muted-foreground">{admin.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={signOut}>
              <LogOut />
              Çıkış yap
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
