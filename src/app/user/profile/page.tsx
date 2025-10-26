
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function ProfilePage() {
    const userAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar');
    const profileCover = { imageUrl: "https://picsum.photos/seed/profile-cover/500/200", imageHint: "abstract background" };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
                <Card className="overflow-hidden">
                    <div className="relative h-40">
                         <Image src={profileCover.imageUrl} alt="Profile Cover" layout="fill" objectFit="cover" data-ai-hint={profileCover.imageHint} />
                    </div>
                    <CardContent className="text-center -mt-16">
                        <Avatar className="h-24 w-24 mx-auto border-4 border-card">
                             {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint} />}
                            <AvatarFallback>LH</AvatarFallback>
                        </Avatar>
                        <h3 className="text-xl font-bold mt-4">Luqmanul Hakeem</h3>
                        <p className="text-muted-foreground">luqman@example.com</p>
                        <Badge variant="secondary" className="mt-2">Paket Bronze</Badge>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <form>
                    <Card>
                        <CardHeader>
                            <CardTitle>Ubah Profil</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nama</Label>
                                    <Input id="name" defaultValue="Luqmanul Hakeem" disabled />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" defaultValue="luqman@example.com" disabled />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password Baru</Label>
                                    <Input id="password" type="password" placeholder="Masukkan password baru" />
                                    <p className="text-xs text-muted-foreground">Password minimal 6 karakter.</p>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password_confirmation">Ulangi Password</Label>
                                    <Input id="password_confirmation" type="password" placeholder="Ulangi password" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit">Simpan</Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </div>
    );
}
