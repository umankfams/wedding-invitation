
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SubscriptionNotice } from "@/components/dashboard/SubscriptionNotice";
import { WeddingInfoCard } from "@/components/dashboard/WeddingInfoCard";
import { FeatureGrid } from "@/components/dashboard/FeatureGrid";
import { WhatsappChat } from "@/components/dashboard/WhatsappChat";
import { Icons } from "@/components/icons";

export default function SettingsPage() {
  return (
    <>
      <div className="p-4 sm:p-6 lg:p-8">
        <SubscriptionNotice />
        <WeddingInfoCard />
        <FeatureGrid />
      </div>
      <footer className="footer footer-static footer-light border-t mt-auto py-4">
        <div className="container text-sm text-muted-foreground flex flex-col sm:flex-row justify-between items-center gap-2">
            <p>
                © 2019 - 2024
                <a className="ml-1 hover:text-primary" href="https://invete.umank.id/" target="_blank" rel="noopener noreferrer">
                    Inveet.id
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
      <WhatsappChat />
    </>
  );
}
