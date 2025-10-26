

'use client';

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight } from "lucide-react";

const SectionCard = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <Card>
        <CardHeader>
            <CardTitle className="text-xl font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {children}
            </div>
        </CardContent>
    </Card>
);

const FormField = ({ label, placeholder, defaultValue }: { label: string, placeholder?: string, defaultValue?: string }) => (
    <div className="space-y-2">
        <Label>{label}</Label>
        <Input placeholder={placeholder} defaultValue={defaultValue} />
    </div>
);

export default function JudulPage() {
    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Pengaturan Judul</CardTitle>
                </CardHeader>
            </Card>

            <form className="space-y-8">
                <SectionCard title="Bagian Mempelai">
                    <FormField label="Judul Mempelai" defaultValue="Mempelai" />
                    <FormField label="Judul Ayah" defaultValue="Bapak" />
                    <FormField label="Judul Ibu" defaultValue="Ibu" />
                    <FormField label="Judul Pemisah (Dari)" defaultValue="dari" />
                </SectionCard>

                <SectionCard title="Bagian Cover">
                    <FormField label="Judul Cover" defaultValue="Pernikahan" />
                </SectionCard>

                <SectionCard title="Bagian Lokasi">
                    <FormField label="Judul Lokasi" defaultValue="Lokasi" />
                    <FormField label="Judul Arahkan ke Lokasi" defaultValue="Arahkan ke Lokasi" />
                </SectionCard>

                <SectionCard title="Bagian Galeri">
                    <FormField label="Judul Galeri" defaultValue="Galeri" />
                </SectionCard>

                <SectionCard title="Bagian Hitung Mundur">
                    <FormField label="Judul Hitung Mundur" defaultValue="Menghitung Hari" />
                    <FormField label="Judul Hari" defaultValue="Hari" />
                    <FormField label="Judul Jam" defaultValue="Jam" />
                    <FormField label="Judul Menit" defaultValue="Menit" />
                    <FormField label="Judul Detik" defaultValue="Detik" />
                </SectionCard>

                <SectionCard title="Bagian Amplop">
                    <FormField label="Judul Amplop Undangan" defaultValue="Amplop Undangan" />
                    <FormField label="Judul Tombol Amplop Undangan" defaultValue="Kirim Amplop Undangan" />
                    <FormField label="Judul Tombol Salin Rekening" defaultValue="Salin Rekening" />
                    <div className="space-y-2 md:col-span-2">
                        <Label>Sub Judul Amplop Undangan</Label>
                        <Textarea placeholder="Sub judul..." />
                    </div>
                </SectionCard>

                <SectionCard title="Bagian Buku Tamu">
                    <FormField label="Judul Buku Tamu" defaultValue="Buku Tamu" />
                    <FormField label="Judul Tombol Buku Tamu" defaultValue="Isi Buku Tamu" />
                    <FormField label="Judul Popup Buku Tamu" defaultValue="Buku Tamu" />
                    <FormField label="Judul Tombol Kirim" defaultValue="Kirim" />
                    <FormField label="Judul Nama" defaultValue="Nama" />
                    <FormField label="Judul Konten Ucapan" defaultValue="Ucapan dan Doa" />
                    <FormField label="Judul Konfirmasi Kehadiran" defaultValue="Konfirmasi Kehadiran" />
                    <FormField label="Judul Maks Orang RSVP" defaultValue="Orang" />
                    <FormField label="Judul Jumlah Hadir" defaultValue="Jumlah Hadir" />
                    <FormField label="Judul Status Hadir" defaultValue="Hadir" />
                    <FormField label="Judul Status Tidak Hadir" defaultValue="Tidak Hadir" />
                </SectionCard>

                <SectionCard title="Bagian Live Streaming">
                    <FormField label="Judul Live Stream" defaultValue="Live Streaming" />
                    <FormField label="Judul Tombol Live Stream" defaultValue="Kunjungi Live Streaming" />
                    <div className="space-y-2 md:col-span-2">
                        <Label>Deskripsi Live Stream</Label>
                        <Textarea defaultValue="Hadiri acara Kami secara virtual melalui live stream yang disiarkan melalui platform Youtube" />
                    </div>
                </SectionCard>
                
                <SectionCard title="Bagian Lainnya">
                    <FormField label="Judul Tutup Popup" defaultValue="Tutup" />
                </SectionCard>

                <Card>
                    <CardFooter>
                        <Button type="submit" className="w-full md:w-auto ml-auto">
                            Simpan
                            <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}
