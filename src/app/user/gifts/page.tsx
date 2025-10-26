
'use client';

import { SubscriptionNotice } from "@/components/dashboard/SubscriptionNotice";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/icons";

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

const EmptyBoxIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        {...props}
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <path d="M21 10h-2.1c-.5-3.8-3.9-6.9-7.9-6.9S3.6 6.2 3.1 10H1"/>
        <path d="M21 10v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10"/>
        <path d="m16 5-4-4-4 4"/>
        <path d="M12 10v12"/>
        <path d="M12 16.5h0"/>
        <path d="M12 22h0"/>
    </svg>
);

export default function GiftsPage() {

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
                    <EmptyBoxIcon className="w-24 h-24 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Belum ada amplop masuk nih...</p>
                </CardContent>
            </Card>
        </div>
    );
}
