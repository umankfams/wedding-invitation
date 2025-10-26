

'use client';

import { WeddingInfoCard } from "@/components/dashboard/WeddingInfoCard";
import { SubscriptionNotice } from "@/components/dashboard/SubscriptionNotice";
import { FeatureGrid } from "@/components/dashboard/FeatureGrid";
import { WhatsappChat } from "@/components/dashboard/WhatsappChat";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from "next/image";

const data = [
  { name: '20 Okt', visitors: 120 },
  { name: '21 Okt', visitors: 150 },
  { name: '22 Okt', visitors: 200 },
  { name: '23 Okt', visitors: 180 },
  { name: '24 Okt', visitors: 250 },
  { name: '25 Okt', visitors: 230 },
  { name: '26 Okt', visitors: 300 },
];

export default function DashboardPage() {
    const weddingIllustration = PlaceHolderImages.find((p) => p.id === 'wedding-illustration');
    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <WeddingInfoCard />
            <SubscriptionNotice />

            <Card>
                <CardHeader>
                    <CardTitle>Statistik Pengunjung</CardTitle>
                    <CardDescription>Grafik pengunjung undangan Kamu selama 7 hari terakhir.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="visitors" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Pengaturan Undangan</CardTitle>
                            <CardDescription>Akses cepat untuk mengubah setiap bagian dari undangan Kamu.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <FeatureGrid />
                        </CardContent>
                    </Card>
                </div>
                <div className="flex flex-col gap-6">
                    <Card className="flex-grow">
                        <CardHeader>
                            <CardTitle>Desain Terpilih</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {weddingIllustration && <Image src={weddingIllustration.imageUrl} alt="Wedding Illustration" width={400} height={250} className="rounded-md" data-ai-hint={weddingIllustration.imageHint} />}
                            <p className="font-semibold text-center mt-4">Elegant Floral</p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <WhatsappChat />
        </div>
    );
}
