

'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, ArrowRight, ExternalLink, Activity, Users, Mail } from "lucide-react";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from '@/components/icons';

const events = [
  {
    id: "evt-1",
    bride: "Luqmanul Hakeem",
    groom: "sfacsvasv",
    date: "24 Agustus 2024",
    status: "Published",
    template: "Elegant Floral",
    templateImageId: "elegant-floral",
    visitors: 2,
    guestCountEnabled: false,
    wishesCountEnabled: false,
    link: 'https://ccggcj.inveet.id/'
  },
  // {
  //   id: "evt-2",
  //   bride: "Rina",
  //   groom: "Budi",
  //   date: "12 September 2024",
  //   status: "Draft",
  //   template: "Modern Minimalist",
  //   templateImageId: "modern-minimalist",
  // },
];

const StatCard = ({ title, value, icon, actionLink, actionText }: { title: string, value?: string | number, icon: React.ReactNode, actionLink?: string, actionText?: string }) => (
    <Card>
        <CardContent className="p-4">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    {value !== undefined ? (
                        <h2 className="text-2xl font-bold">{value}</h2>
                    ) : (
                        <Link href={actionLink || '#'} className="text-sm text-primary hover:underline">
                            {actionText}
                        </Link>
                    )}
                    <p className="text-sm text-muted-foreground">{title}</p>
                </div>
                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    {icon}
                </div>
            </div>
        </CardContent>
    </Card>
);


export default function BerandaPage() {
    const mainEvent = events.length > 0 ? events[0] : null;
    const weddingIllustration = PlaceHolderImages.find(p => p.id === 'wedding-illustration');

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold font-headline">Beranda</h1>
        <Button asChild>
          <Link href="/home">
            <PlusCircle className="mr-2 h-4 w-4" />
            Buat Undangan Baru
          </Link>
        </Button>
      </div>

      {mainEvent ? (
          <div className='space-y-6'>
            <Card className="text-center">
                <CardContent className="p-6">
                    {weddingIllustration && <Image src={weddingIllustration.imageUrl} alt="Wedding Illustration" width={300} height={200} className="mx-auto mb-4" data-ai-hint={weddingIllustration.imageHint} />}
                    <h2 className="text-2xl font-bold font-headline">Undangan Pernikahan {mainEvent.bride} &amp; {mainEvent.groom}</h2>
                    <p className="text-muted-foreground my-4">
                        Gunakan menu <Link href="/" className="font-bold text-primary hover:underline">Pengaturan</Link> untuk melihat link undangan, merubah informasi dasar, lokasi, tema dan lainnya.
                    </p>
                    <Button asChild variant="outline">
                        <Link href={mainEvent.link} target='_blank'>
                            <ExternalLink className='mr-2 h-4 w-4' />
                            Lihat Undangan
                        </Link>
                    </Button>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <StatCard title="Pengunjung" value={mainEvent.visitors} icon={<Activity className="w-6 h-6" />} />
                <StatCard 
                    title="Jumlah Tamu" 
                    icon={<Users className="w-6 h-6" />} 
                    actionText="Upgrade untuk menggunakan fitur ini"
                    actionLink="/upgrade"
                />
                <StatCard 
                    title="Jumlah Ucapan" 
                    icon={<Mail className="w-6 h-6" />} 
                    actionText="Upgrade untuk menggunakan fitur ini"
                    actionLink="/upgrade"
                />
            </div>
          </div>
      ) : (
         <Card className="flex flex-col items-center justify-center border-2 border-dashed bg-muted/50 hover:bg-muted/75 transition-colors h-96">
            <CardContent className="p-6 text-center">
                <Button variant="ghost" className="h-auto p-4 flex flex-col items-center justify-center gap-2">
                    <PlusCircle className="h-10 w-10 text-muted-foreground" />
                    <span className="text-muted-foreground font-semibold">Buat Undangan Baru</span>
                </Button>
                <p className="mt-4 text-muted-foreground">Anda belum memiliki undangan.</p>
            </CardContent>
        </Card>