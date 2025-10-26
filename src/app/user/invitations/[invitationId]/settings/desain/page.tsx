
'use client';

import { useRef, useState, useMemo } from "react";
import { useParams } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check, Edit, PlusCircle, Trash2, Upload } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import nunaRafiData from '@/data/nuna-rafi.json';
import adiFitriData from '@/data/adi-fitri.json';
import budiSariData from '@/data/budi-sari.json';

type Design = {
  id: string;
  name: string;
  image: string;
  imageHint: string;
  isPremium?: boolean;
};

const designTemplates: Design[] = [
  { id: 'elegant-floral', name: "Elegant Floral", image: "elegant-floral", imageHint: "elegant floral" },
  { id: 'rustic-charm', name: "Rustic Charm", image: "rustic-charm", imageHint: "rustic charm" },
  { id: 'modern-minimalist', name: "Modern Minimalist", image: "modern-minimalist", imageHint: "modern minimalist", isPremium: true },
];

const invitationsData: Record<string, any> = {
    'nuna-rafi': nunaRafiData,
    'adi-fitri': adiFitriData,
    'budi-sari': budiSariData,
};


const SettingSwitch = ({ id, label, description, defaultChecked }: { id: string, label: string, description: string, defaultChecked?: boolean }) => (
    <div className="flex items-center justify-between py-3">
        <div>
            <h6 className="font-semibold mb-1">{label}</h6>
            <span className="text-sm text-muted-foreground">{description}</span>
        </div>
        <Switch id={id} defaultChecked={defaultChecked} />
    </div>
);

const SettingSelect = ({ id, label, description, children, defaultValue }: { id: string, label: string, description: string, children: React.ReactNode, defaultValue?: string }) => (
     <div className="flex items-center justify-between py-3">
        <div>
            <h6 className="font-semibold mb-1">{label}</h6>
            <span className="text-sm text-muted-foreground">{description}</span>
        </div>
        <Select defaultValue={defaultValue}>
            <SelectTrigger id={id} className="w-[280px]">
                <SelectValue placeholder="Pilih..." />
            </SelectTrigger>
            <SelectContent>
                {children}
            </SelectContent>
        </Select>
    </div>
);


export default function DesainPage() {
  const params = useParams();
  const invitationId = params.invitationId as string;

  const invitation = useMemo(() => {
    return invitationsData[invitationId] || nunaRafiData;
  }, [invitationId]);
  
  const [selectedDesign, setSelectedDesign] = useState(invitation.templateId);
  const [coverImage, setCoverImage] = useState<string>('https://placehold.co/100x100/e2e8f0/e2e8f0');
  const coverImageRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target?.result) {
                setCoverImage(event.target.result as string);
            }
        };
        reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
        <Card>
            <CardContent className="p-6 space-y-6">
                 <Alert>
                    <AlertTitle>Informasi</AlertTitle>
                    <AlertDescription>
                        Disarankan untuk melakukan kompresi pada foto yang akan
                        diunggah, ukuran maksmal per file foto adalah <strong>2MB</strong>
                    </AlertDescription>
                </Alert>
                <div className="flex justify-center">
                    <div className="flex items-center gap-4">
                        <Image src={coverImage} id="cover-upload-img" alt="cover image" height="100" width="100" className="rounded-md object-cover" />
                        <div className="space-y-2">
                            <div className="flex gap-2">
                                <Button size="sm" onClick={() => coverImageRef.current?.click()}>
                                    <Upload className="mr-2 h-4 w-4"/>
                                    Pilih
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => setCoverImage('https://placehold.co/100x100/e2e8f0/e2e8f0')}>
                                    <Trash2 className="mr-2 h-4 w-4"/>
                                    Hapus Cover
                                </Button>
                            </div>
                            <input type="file" id="cover-upload" hidden name="wedding_cover" accept="image/*" ref={coverImageRef} onChange={handleImageChange} />
                            <p className="text-xs text-muted-foreground">Ekstensi File JPG, PNG, Ukuran Maksimal File 2MB</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Pilih Desain Undangan</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {designTemplates.map((design) => {
                    const placeholder = PlaceHolderImages.find(p => p.id === design.image);
                    const isSelected = selectedDesign === design.id;
                    return (
                        <label key={design.id} className="cursor-pointer">
                        <input
                            type="radio"
                            name="selected_theme"
                            value={design.id}
                            className="sr-only"
                            checked={isSelected}
                            onChange={() => setSelectedDesign(design.id)}
                        />
                        <Card className={`overflow-hidden transition-all ${isSelected ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}>
                            <div className="p-2">
                            {placeholder && (
                                <Image
                                src={placeholder.imageUrl}
                                alt={design.name}
                                width={400}
                                height={250}
                                className="w-full h-auto object-cover rounded"
                                data-ai-hint={placeholder.imageHint}
                                />
                            )}
                            {design.isPremium && <Badge className="absolute top-4 right-4" variant="destructive">Premium</Badge>}
                            </div>
                            <CardFooter className="pt-2 text-center flex-col">
                            <h4 className="mb-1 font-bold">{design.name}</h4>
                            </CardFooter>
                        </Card>
                        </label>
                    );
                    })}
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Pengaturan Tambahan</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="divide-y divide-border">
                    <SettingSwitch id="is_navbar_enabled" label="Navigation Bar" description="Bar navigasi untuk mempermudah perpindahan antar halaman" defaultChecked />
                    <SettingSwitch id="is_navigation_enabled" label="Penunjuk Arah" description="Tombol penunjuk arah yang akan otomatis memberikan rute lewat Google Maps" defaultChecked />
                    <SettingSwitch id="is_countdown_enabled" label="Tampilkan Countdown" description="Menampilkan countdown acara" defaultChecked />
                    <SettingSwitch id="is_enable_photo" label="Tampilkan Foto Mempelai" description="Menampilkan kedua foto mempelai" defaultChecked />
                    <SettingSwitch id="is_show_date_cover" label="Tanggal Pada Cover" description="Menampilkan tanggal acara utama pada cover undangan" defaultChecked />
                    <SettingSelect id="date_format" label="Format Tanggal" description="Format tanggal pada undangan" defaultValue="date_format_id_d_dd_mm_yyyy">
                        <SelectItem value="date_format_id_d_dd_mm_yyyy">Rabu, 17 Februari 2020</SelectItem>
                        <SelectItem value="date_format_en_d_dd_mm_yyyy">Wednesday, 17 February 2020</SelectItem>
                        <SelectItem value="date_format_en_d_mm_dd_yyyy">Wednesday, February 17, 2020</SelectItem>
                        <SelectItem value="date_format_id_dd_mm_yyyy">17 Februari 2020</SelectItem>
                        <SelectItem value="date_format_en_dd_mm_yyyy">17 February 2020</SelectItem>
                        <SelectItem value="date_format_d_m_yyyy">17 - 02 - 2020</SelectItem>
                    </SettingSelect>
                     <SettingSelect id="name_position" label="Posisi Nama Mempelai" description="Posisi mempelai yang ditampilkan lebih dahulu" defaultValue="female">
                        <SelectItem value="male">Pria - Wanita (Dewa - Dewi)</SelectItem>
                        <SelectItem value="female">Wanita - Pria (Dewi - Dewa)</SelectItem>
                    </SettingSelect>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Bagian Penutup</CardTitle>
            </CardHeader>
            <CardContent>
                 <Textarea
                    id="wedding_closing"
                    placeholder="Masukkan kalimat penutup Kamu..."
                    rows={6}
                 />
            </CardContent>
        </Card>

        <Card>
            <CardFooter>
                <Button className="w-full">Simpan Desain</Button>
            </CardFooter>
        </Card>
    </div>
  );
}

    