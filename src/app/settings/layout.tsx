import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Header } from "@/components/layout/Header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-col w-full">
        <Header />
        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-8">
              <Button asChild variant="outline" className="mb-4">
                <Link href="/settings">
                  <Icons.chevronRight className="mr-2 -scale-x-100" />
                  Kembali ke Pengaturan
                </Link>
              </Button>
            {children}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
