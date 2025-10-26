
'use client';

import { WeddingInfoCard } from "@/components/dashboard/WeddingInfoCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Icons } from "@/components/icons";
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const invitationId = params.invitationId as string;

  // In a real app, you would fetch this data based on the invitationId
  const weddingData = {
    'nuna-rafi': { title: 'Nuna & Rafi', package: 'Diamond' },
    'adi-fitri': { title: 'Adi & Fitri', package: 'Silver' },
    'budi-sari': { title: 'Budi & Sari', package: 'Bronze' },
  };

  const currentWedding = weddingData[invitationId as keyof typeof weddingData] || { title: 'Wedding', package: 'Free' };


  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        
         <Card>
            <CardContent className="p-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold font-headline">Pengaturan</h1>
                <Button asChild variant="outline">
                    <Link href="/user/home">
                        <Icons.chevronRight className="mr-2 h-4 w-4 -scale-100" />
                        Kembali ke Semua Undangan
                    </Link>
                </Button>
            </CardContent>
        </Card>
        <WeddingInfoCard 
            invitationId={invitationId}
            title={currentWedding.title}
            currentPackage={currentWedding.package}
        />
        <div className="mt-6">
            {children}
        </div>
    </div>
  );
}
