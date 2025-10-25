
'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Upload, ChevronRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");
  const [profileImage, setProfileImage] = useState<string>(userAvatar?.imageUrl || '/male.svg');
  const imageRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if(event.target?.result) {
          setProfileImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="flex items-center gap-4">
                    <Image src={profileImage} alt="User profile" width={80} height={80} className="rounded-full" data-ai-hint="person face" />
                    <div>
                    <Button type="button" onClick={() => imageRef.current?.click()}>
                        <Upload className="mr-2 h-4 w-4" />
                        Pilih Foto
                    </Button>
                    <input ref={imageRef} type="file" hidden accept="image/*" onChange={handleImageChange} />
                    <p className="text-xs text-muted-foreground mt-2">JPG, PNG. Maks 2MB.</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input id="name" placeholder="Nama Lengkap..." defaultValue="Luqmanul Hakeem" required />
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
