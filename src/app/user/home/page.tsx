
'use client';

import Link from 'next/link';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PlusCircle } from 'lucide-react';

const invitations = [
    {
        id: 'nuna-rafi',
        title: 'Nuna & Rafi',
        status: 'Published',
        package: 'Diamond',
        image: 'elegant-floral',
        imageHint: 'elegant floral'
    },
    {
        id: 'adi-fitri',
        title: 'Adi & Fitri',
        status: 'Draft',
        package: 'Silver',
        image: 'rustic-charm',
        imageHint: 'rustic charm'
    },
    {
        id: 'budi-sari',
        title: 'Budi & Sari',
        status: 'Expired',
        package: 'Bronze',
        image: 'modern-minimalist',
        imageHint: 'modern minimalist'
    }
];

const statusVariant = {
    Published: 'secondary',
    Draft: 'default',
    Expired: 'destructive'
} as const;

export default function InvitationsListPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">My Invitations</h1>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Invitation
                </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {invitations.map((invitation) => {
                    const placeholder = PlaceHolderImages.find(p => p.id === invitation.image);
                    return (
                        <Card key={invitation.id}>
                            <CardHeader>
                                {placeholder && (
                                     <Image 
                                        src={placeholder.imageUrl} 
                                        alt={invitation.title} 
                                        width={400}
                                        height={250}
                                        className="rounded-lg aspect-video object-cover"
                                        data-ai-hint={placeholder.imageHint}
                                    />
                                )}
                            </CardHeader>
                            <CardContent>
                                <CardTitle>{invitation.title}</CardTitle>
                                <div className="flex gap-2 mt-2">
                                     <Badge variant={statusVariant[invitation.status as keyof typeof statusVariant]}>{invitation.status}</Badge>
                                     <Badge variant="outline">{invitation.package}</Badge>
                                </div>
                            </CardContent>
                            <CardFooter className="gap-2">
                                <Button asChild className="w-full">
                                    <Link href={`/user/invitations/${invitation.id}/settings`}>Manage</Link>
                                </Button>
                                 <Button asChild variant="outline" className="w-full">
                                    <Link href={`/${invitation.id}`} target="_blank">View</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
