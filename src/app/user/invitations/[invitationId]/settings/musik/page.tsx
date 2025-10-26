
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Music, Upload, PlayCircle, CheckCircle, ArrowRight } from "lucide-react";

const recommendedMusic = [
    { id: 'music-1', title: "Marry Your Daughter - Brian McKnight" },
    { id: 'music-2', title: "Christina Perri - A Thousand Years" },
    { id: 'music-3', title: "Say You Won't Let Go - James Arthur" },
    { id: 'music-4', title: "Shane Filan - Beautiful In White" },
    { id: 'music-5', title: "Calum Scott - You Are The Reason" },
    { id: 'music-6', title: "Calum Scott - You Are The Reason (Saxo cover by by Juozas Kuraitis)" },
    { id: 'music-7', title: "Elvis Presley - Can't Help Falling In Love With You (Saxophone Cover by Alexandra)" },
];

export default function MusikPage() {
    const [selectedMusic, setSelectedMusic] = useState('music-2');

  return (
    <div className="space-y-6">
        <Card>
            <CardContent className="p-6 space-y-4">
                <Alert>
                    <AlertTitle>Informasi</AlertTitle>
                    <AlertDescription>
                        Musik akan mulai <strong>autoplay</strong> ketika tamu sudah ada interaksi di halaman undangan (klik / tap sesuatu).
                    </AlertDescription>
                </Alert>
                <div className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:bg-accent">
                    <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
                        <Music className="h-12 w-12" />
                        <h4 className="text-lg font-semibold">Pilih musik yang ingin diunggah</h4>
                        <Button variant="outline">
                            <Upload className="mr-2 h-4 w-4" />
                            Unggah File
                        </Button>
                    </div>
                </div>
                 <small className="text-muted-foreground">
                    Lagu undangan berukuran maksimal 10MB, ekstensi .mp3
                </small>
            </CardContent>
        </Card>

        <form className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle>Pengaturan Musik</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <h6 className="font-semibold">Aktifkan Musik</h6>
                            <p className="text-sm text-muted-foreground">Tamu dapat mendengar musik pada halaman undangan</p>
                        </div>
                        <Switch id="is_music_enabled" defaultChecked />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                     <CardTitle>Rekomendasi Musik</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {recommendedMusic.map((music) => (
                            <label key={music.id} className="w-full">
                                <input
                                    type="radio"
                                    className="card-input-element sr-only"
                                    name="selected_music"
                                    value={music.id}
                                    checked={selectedMusic === music.id}
                                    onChange={() => setSelectedMusic(music.id)}
                                />
                                <Card className={`flex flex-col h-full transition-all ${selectedMusic === music.id ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}>
                                    <CardContent className="p-4 flex-grow">
                                        <h4 className="font-semibold">{music.title}</h4>
                                    </CardContent>
                                    <CardFooter className="gap-2">
                                        <Button size="sm" variant="outline" type="button">
                                            <PlayCircle className="mr-2"/>
                                            Play
                                        </Button>
                                        <Button size="sm" type="button" onClick={() => setSelectedMusic(music.id)} disabled={selectedMusic === music.id}>
                                            <CheckCircle className="mr-2"/>
                                            Pilih
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </label>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div>
                <Button className="w-full font-bold" type="submit">
                    Simpan
                    <ArrowRight className="ml-2"/>
                </Button>
            </div>
        </form>
    </div>
  );
}
