

'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Icons } from "@/components/icons";
import Link from 'next/link';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card>
        <CardContent className="p-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold font-headline">Pengaturan</h1>
            <Button asChild variant="outline">
                <Link href="/user/home">
                    <Icons.chevronRight className="mr-2 h-4 w-4 -scale-100" />
                    Kembali ke Beranda
                </Link>
            </Button>
        </CardContent>
    </Card>
    <div className="mt-6">
        {children}
    </div>
</div>
  );
}
