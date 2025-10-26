
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  title: string;
  icon: LucideIcon | React.FC<any>;
  href: string;
  isNew?: boolean;
}

const features: Feature[] = [
  { title: "Profile", icon: Icons.user, href: "/user/settings/profile" },
  { title: "Mempelai", icon: Icons.brideGroom, href: "/user/settings/mempelai" },
  { title: "Lokasi & Waktu", icon: Icons.location, href: "/user/settings/lokasi-waktu", isNew: true },
  { title: "Desain", icon: Icons.design, href: "/user/settings/desain" },
  { title: "Judul", icon: Icons.title, href: "/user/settings/judul" },
  { title: "Musik", icon: Icons.music, href: "/user/settings/musik" },
  { title: "Prokes", icon: Icons.prokes, href: "/user/settings/prokes" },
  { title: "Quotes", icon: Icons.quotes, href: "/user/settings/quotes" },
  { title: "Live Streaming", icon: Icons.livestream, href: "/user/settings/live-streaming" },
  { title: "Invitation Popup", icon: Icons.popup, href: "/user/settings/invitation-popup", isNew: true },
  { title: "Amplop Digital", icon: Icons.wallet, href: "/user/settings/amplop-digital" },
  { title: "Thumbnail Whatsapp", icon: Icons.whatsappThumbnail, href: "/user/settings/thumbnail-whatsapp" },
  { title: "Notifikasi", icon: Icons.notification, href: "#" },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <Link href={feature.href} className="block group">
      <Card className="h-full text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-card">
        <CardContent className="p-6 flex flex-col items-center justify-center gap-4">
          <Icon className="h-16 w-16 text-primary" />
          <h6 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {feature.title}
            {feature.isNew && (
              <Badge variant="secondary" className="ml-2 bg-green-100 text-green-800">Baru</Badge>
            )}
          </h6>
        </CardContent>
      </Card>
    </Link>
  );
}

export function FeatureGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {features.map((feature) => (
        <FeatureCard key={feature.title} feature={feature} />
      ))}
    </div>
  );
}
