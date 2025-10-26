
'use client';

import { useRef, useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Upload, AtSign, ChevronRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import nunaRafiData from '@/data/nuna-rafi.json';
import adiFitriData from '@/data/adi-fitri.json';
import budiSariData from '@/data/budi-sari.json';

const invitationsData: Record<string, any> = {
    'nuna-rafi': nunaRafiData,
    'adi-fitri': adiFitriData,
    'budi-sari': budiSariData,
};

export default function MempelaiPage() {
  const params = useParams();
  const invitationId = params.invitationId as string;

  const invitation = useMemo(() => {
    return invitationsData[invitationId] || nunaRafiData;
  }, [invitationId]);

  const { couple } = invitation;

  const [maleProfileImage, setMaleProfileImage] = useState<string>(couple.groom.photo || '/male.svg');
  const [femaleProfileImage, setFemaleProfileImage] = useState<string>(couple.bride.photo || '/female.svg');

  const maleImageRef = useRef<HTMLInputElement>(null);
  const femaleImageRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, setImage: React.Dispatch<React.SetStateAction<string>>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if(event.target?.result) {
          setImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Informasi Mempelai</CardTitle>
      </CardHeader>
      <CardContent>
        <Alert className="mb-6">
          <AlertTitle>Informasi</AlertTitle>
          <AlertDescription>
            Disarankan untuk melakukan kompresi pada foto yang akan diunggah, ukuran maksimal per file foto adalah <strong>2MB</strong>.
          </AlertDescription>
        </Alert>

        <form>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Groom's Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Image src={maleProfileImage} alt="Male Profile" width={80} height={80} className="rounded-md object-cover" />
                <div>
                  <Button type="button" onClick={() => maleImageRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Pilih Foto
                  </Button>
                  <input ref={maleImageRef} type="file" hidden accept="image/*" onChange={(e) => handleImageChange(e, setMaleProfileImage)} />
                  <p className="text-xs text-muted-foreground mt-2">JPG, PNG. Maks 2MB.</p>
                </div>
              </div>
              
              <Separator />

              <div className="space-y-2">
                <Label htmlFor="male_name">Nama Lengkap Pria <span className="text-destructive">*</span></Label>
                <Input id="male_name" placeholder="Nama Lengkap..." defaultValue={couple.groom.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="male_nickname">Nama Panggilan Pria <span className="text-destructive">*</span></Label>
                <Input id="male_nickname" placeholder="Nama Panggilan..." defaultValue={couple.groom.name} required />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="male_father_name">Nama Ayah Pria <span className="text-destructive">*</span></Label>
                <Input id="male_father_name" placeholder="Nama Ayah..." defaultValue={couple.groom.parents.split(' & ')[0].replace('Bapak ', '')} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="male_mother_name">Nama Ibu Pria <span className="text-destructive">*</span></Label>
                <Input id="male_mother_name" placeholder="Nama Ibu..." defaultValue={couple.groom.parents.split(' & ')[1].replace('Ibu ', '')} required />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="male_family_sequence">Urutan Anak Pria <span className="text-destructive">*</span></Label>
                <Input id="male_family_sequence" placeholder="cth: Putra Pertama" defaultValue="Putra" required />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="male_instagram">Username Instagram</Label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="male_instagram" placeholder="Username Instagram" className="pl-8" />
                </div>
              </div>
            </div>

            {/* Bride's Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Image src={femaleProfileImage} alt="Female Profile" width={80} height={80} className="rounded-md object-cover" />
                <div>
                  <Button type="button" onClick={() => femaleImageRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Pilih Foto
                  </Button>
                  <input ref={femaleImageRef} type="file" hidden accept="image/*" onChange={(e) => handleImageChange(e, setFemaleProfileImage)} />
                  <p className="text-xs text-muted-foreground mt-2">JPG, PNG. Maks 2MB.</p>
                </div>
              </div>
              
              <Separator />

              <div className="space-y-2">
                <Label htmlFor="female_name">Nama Lengkap Wanita <span className="text-destructive">*</span></Label>
                <Input id="female_name" placeholder="Nama Lengkap..." defaultValue={couple.bride.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="female_nickname">Nama Panggilan Wanita <span className="text-destructive">*</span></Label>
                <Input id="female_nickname" placeholder="Nama Panggilan..." defaultValue={couple.bride.name} required />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="female_father_name">Nama Ayah Wanita <span className="text-destructive">*</span></Label>
                <Input id="female_father_name" placeholder="Nama Ayah..." defaultValue={couple.bride.parents.split(' & ')[0].replace('Bapak ', '')} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="female_mother_name">Nama Ibu Wanita <span className="text-destructive">*</span></Label>
                <Input id="female_mother_name" placeholder="Nama Ibu..." defaultValue={couple.bride.parents.split(' & ')[1].replace('Ibu ', '')} required />
              </div>

              <Separator />
              
              <div className="space-y-2">
                <Label htmlFor="female_family_sequence">Urutan Anak Wanita <span className="text-destructive">*</span></Label>
                <Input id="female_family_sequence" placeholder="cth: Putri Kedua" defaultValue="Putri" required />
              </div>
              
              <Separator />

              <div className="space-y-2">
                <Label htmlFor="female_instagram">Username Instagram</Label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="female_instagram" placeholder="Username Instagram" className="pl-8" />
                </div>
              </div>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button type="submit" className="w-full md:w-auto ml-auto">
          Simpan
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
