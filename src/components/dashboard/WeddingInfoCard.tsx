
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/icons";
import Link from 'next/link';
import { useToast } from "@/hooks/use-toast";
import { EditLinkDialog } from './EditLinkDialog';

export function WeddingInfoCard({ invitationId, title, currentPackage }: { invitationId: string; title: string; currentPackage: string; }) {
  const { toast } = useToast();
  const [fullLink, setFullLink] = useState('');

  useEffect(() => {
    // This ensures the code runs only on the client, after hydration
    setFullLink(`${window.location.origin}/${invitationId}`);
  }, [invitationId]);


  const copyToClipboard = () => {
    if (typeof navigator !== 'undefined') {
        navigator.clipboard.writeText(fullLink);
        toast({
        title: "Berhasil disalin!",
        description: "Link undangan telah disalin ke clipboard.",
        });
    }
  }

  return (
    <Card className="mb-6 overflow-hidden bg-card">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="p-6">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold font-headline text-foreground">{title}</h1>
            <EditLinkDialog invitationId={invitationId} />
          </div>
          <Link href={`/${invitationId}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors my-2">
            <Icons.link className="h-4 w-4" />
            <span>{fullLink}</span>
          </Link>
          <div className="flex gap-2 mt-4">
             <Button asChild size="sm">
                <Link href={`/user/invitations/${invitationId}/settings/mempelai`}>
                    <Icons.edit className="mr-2 h-4 w-4" />
                    Ubah Data
                </Link>
            </Button>
            <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={!fullLink}>
                <Icons.copy className="mr-2 h-4 w-4" />
                Salin link
            </Button>
          </div>
        </div>
        <div className="p-6 border-t lg:border-t-0 lg:border-l border-border">
          <ul className="space-y-4">
            <li className="flex justify-between items-center text-muted-foreground">
                <div className="flex items-center gap-3">
                    <Icons.package className="h-5 w-5" />
                    <span className="font-medium">Paket Aktif</span>
                </div>
                <Badge variant="default" className="font-bold">Paket {currentPackage}</Badge>
            </li>
             <li className="flex justify-between items-center text-muted-foreground">
                <div className="flex items-center gap-3">
                    <Icons.eye className="h-5 w-5" />
                    <Label htmlFor="publication" className="font-medium cursor-pointer">Publikasikan</Label>
                </div>
                <Switch id="publication" defaultChecked />
            </li>
             <li className="flex justify-between items-center text-muted-foreground">
                <div className="flex items-center gap-3">
                    <Icons.users className="h-5 w-5" />
                    <span className="font-medium">Pengunjung</span>
                </div>
                <Button variant="outline" size="sm">
                    <Icons.refresh className="mr-2 h-4 w-4" />
                    Reset
                </Button>
            </li>
          </ul>
        </div>
      </div>
    </Card>
  )
}
