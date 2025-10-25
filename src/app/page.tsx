import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Header } from "@/components/layout/Header";
import { SubscriptionNotice } from "@/components/dashboard/SubscriptionNotice";
import { WeddingInfoCard } from "@/components/dashboard/WeddingInfoCard";
import { FeatureGrid } from "@/components/dashboard/FeatureGrid";
import { WhatsappChat } from "@/components/dashboard/WhatsappChat";

export default function Home() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-col w-full">
        <Header />
        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-8">
            <SubscriptionNotice />
            <WeddingInfoCard />
            <FeatureGrid />
          </div>
          <footer className="footer footer-static footer-light border-t mt-auto py-4">
            <div className="container text-sm text-muted-foreground flex flex-col sm:flex-row justify-between items-center gap-2">
                <p>
                    © 2019 - 2024
                    <a className="ml-1 hover:text-primary" href="https://invite.umank.id/" target="_blank" rel="noopener noreferrer">
                        Invited.id
                    </a>
                    , All rights Reserved
                </p>
                <p>
                    Made with<span className="text-red-500 mx-1">❤️</span> by
                    <a className="ml-1 hover:text-primary" href="https://instagram.com/umank_creative" target="_blank" rel="noopener noreferrer">
                        Umank Creative
                    </a>
                </p>
            </div>
          </footer>
        </SidebarInset>
      </div>
      <WhatsappChat />
    </SidebarProvider>
  );
}
