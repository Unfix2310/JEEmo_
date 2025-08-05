import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex h-12 items-center justify-between p-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 font-headline font-bold text-lg"
              >
                <GraduationCap className="size-6 shrink-0 text-primary" />
                <span className="truncate">JEEmo</span>
              </Link>
            </div>
            <div className="hidden group-data-[collapsible=icon]:block">
              <SidebarTrigger />
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
