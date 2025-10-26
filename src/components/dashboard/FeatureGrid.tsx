
'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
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
  { title: "Profile", icon: Icons.user, href: "/profile" },
  { title: "Mempelai", icon: Icons.brideGroom, href: "/mempelai" },
  { title: "Lokasi & Waktu", icon: Icons.location, href: "/lokasi-waktu", isNew: true },
  { title: "Daftar Tamu", icon: Icons.users, href: "/guest-list", isNew: true },
  { title: "Desain", icon: Icons.design, href: "/desain" },
  { title: "Judul", icon: Icons.title, href: "/judul" },
  { title: "Musik", icon: Icons.music, href: "/musik" },
  { title: "Prokes", icon: Icons.prokes, href: "/prokes" },
  { title: "Quotes", icon: Icons.quotes, href: "/quotes" },
  { title: "Live Streaming", icon: Icons.livestream, href: "/live-streaming" },
  { title: "Invitation Popup", icon: Icons.popup, href: "/invitation-popup", isNew: true },
  { title: "Amplop Digital", icon: Icons.wallet, href: "/amplop-digital" },
  { title: "Thumbnail Whatsapp", icon: Icons.whatsappThumbnail, href: "/thumbnail-whatsapp" },
];

function FeatureCard({ feature, baseUrl }: { feature: Feature, baseUrl: string }) {
  const Icon = feature.icon;
  return (
    <Link href={`${baseUrl}${feature.href}`} className="block group">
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
  const params = useParams();
  const invitationId = params.invitationId as string;
  const baseUrl = `/user/invitations/${invitationId}/settings`;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {features.map((feature) => (
        <FeatureCard key={feature.title} feature={feature} baseUrl={baseUrl} />
      ))}
    </div>
  );
}
