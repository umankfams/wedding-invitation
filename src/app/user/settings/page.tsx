

'use client';

import { FeatureGrid } from "@/components/dashboard/FeatureGrid";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function SettingsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan Undangan</CardTitle>
                <CardDescription>Akses cepat untuk mengubah setiap bagian dari undangan Kamu.</CardDescription>
            </CardHeader>
            <CardContent>
                <FeatureGrid />
            </CardContent>
        </Card>
    );
}
