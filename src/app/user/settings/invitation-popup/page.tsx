

'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Upload, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function InvitationPopupPage() {
    const [popupImage, setPopupImage] = useState<string>('/love.png');
    const imageRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setPopupImage(event.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <form className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Pengaturan Invitation Popup</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <Alert>
                        <AlertTitle>Informasi</AlertTitle>
                        <AlertDescription>
                            Popup undangan akan muncul untuk link undangan yang dikirimkan ke tamu khusus,
                            <Link href="#" className="font-bold text-primary hover:underline ml-1">
                                Lihat Contoh
                            </Link>
                        </AlertDescription>
                    </Alert>

                    <div className="flex items-center gap-4">
                        <Image src={popupImage} alt="Invitation Popup" width={80} height={80} className="rounded-md" />
                        <div>
                            <Button type="button" onClick={() => imageRef.current?.click()}>
                                <Upload className="mr-2 h-4 w-4" />
                                Pilih
                            </Button>
                            <input ref={imageRef} type="file" hidden accept="image/*" onChange={handleImageChange} />
                            <p className="text-xs text-muted-foreground mt-2">Ekstensi File JPG, PNG, Ukuran Maksimal File 1MB</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="popup_title">Judul Popup</Label>
                            <Input id="popup_title" placeholder="Undangan Pernikahan" defaultValue="Undangan Pernikahan" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="popup_for">Judul Kepada</Label>
                            <Input id="popup_for" placeholder="Kepada" defaultValue="Kepada" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="popup_footer">Footer</Label>
                        <Textarea 
                            id="popup_footer"
                            defaultValue="Anda diundang untuk hadir dalam acara pernikahan Kami."
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="popup_button">Judul Tombol</Label>
                        <Input id="popup_button" placeholder="Buka Undangan" defaultValue="Buka Undangan" />
                    </div>

                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full md:w-auto ml-auto">
                        Simpan
                        <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </form>
    );
}
