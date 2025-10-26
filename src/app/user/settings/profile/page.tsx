

'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Camera } from "lucide-react";

export default function ProfilePage() {
    const userAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar');

    return (
        <Card>
            <CardHeader>
                <CardTitle>Profil Pengguna</CardTitle>
                <CardDescription>Perbarui informasi profil dan gambar Anda.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <Avatar className="h-24 w-24">
                             {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint} />}
                            <AvatarFallback>LH</AvatarFallback>
                        </Avatar>
                        <Button size="icon" variant="outline" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 bg-background">
                            <Camera className="h-4 w-4" />
                            <span className="sr-only">Change picture</span>
                        </Button>
                    </div>
                    <div>
                         <p className="text-sm text-muted-foreground">Klik ikon kamera untuk mengubah foto profil Anda. Ukuran yang disarankan 200x200 piksel.</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input id="name" defaultValue="Luqmanul Hakeem" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="luqman@example.com" disabled />
                </div>

            </CardContent>
            <CardFooter className="border-t pt-6">
                <Button>Simpan Perubahan</Button>
            </CardFooter>
        </Card>
    );
}
