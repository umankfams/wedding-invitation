
'use client';

import { SubscriptionNotice } from "@/components/dashboard/SubscriptionNotice";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/icons";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const StatCard = ({ title, value, icon, action }: { title: string, value: string, icon: React.ReactNode, action?: React.ReactNode }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            {action}
        </CardContent>
    </Card>
);

export default function GiftsPage() {
    const emptyBoxImage = PlaceHolderImages.find(p => p.id === 'empty-box');

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <SubscriptionNotice />

            <div className="grid gap-6 md:grid-cols-2">
                 <StatCard 
                    title="Total Saldo Terkumpul"
                    value="Rp. 0"
                    icon={<Icons.mail className="h-4 w-4 text-muted-foreground" />}
                />
                 <StatCard 
                    title="Saldo Aktif"
                    value="Rp. 0"
                    icon={<Icons.wallet className="h-4 w-4 text-muted-foreground" />}
                    action={<Button className="mt-4">Tarik Saldo</Button>}
                />
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Amplop yang masuk</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center text-center py-16">
                    {emptyBoxImage && <Image src={emptyBoxImage.imageUrl} alt="No gifts yet" width={120} height={120} className="mb-4" data-ai-hint={emptyBoxImage.imageHint} />}
                    <p className="text-muted-foreground">Belum ada amplop masuk nih...</p>
                </CardContent>
            </Card>
        </div>
    );
}
