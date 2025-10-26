
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Check, QrCode, Landmark } from "lucide-react";
import { cn } from '@/lib/utils';

export default function AmplopDigitalPage() {
    const [selectedModel, setSelectedModel] = useState('inveet');

  return (
    <div className="space-y-6">
        <form>
            <Card>
                 <CardHeader>
                    <CardTitle>Pengaturan Amplop Digital</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <h6 className="font-semibold">Aktifkan Amplop</h6>
                            <p className="text-sm text-muted-foreground">Tamu dapat mengirimkan amplop pada halaman undangan</p>
                        </div>
                        <Switch id="is_donation_enabled" defaultChecked />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full">Simpan</Button>
                </CardFooter>
            </Card>
        </form>

        <Card>
            <CardHeader>
                <CardTitle>Pilih Model Amplop</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className={cn(
                        "text-center flex flex-col", 
                        selectedModel === 'pribadi' && 'ring-2 ring-primary'
                    )}>
                        <CardHeader>
                            <QrCode className="h-20 w-20 mx-auto text-primary" />
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <h3 className="text-xl font-bold">Rekening / QRCode Pribadi</h3>
                            <p className="text-muted-foreground mt-2">
                                Amplop undangan menggunakan Nomor rekening / QRCode sendiri. Dana akan masuk langsung ke rekening mempelai.
                            </p>
                            <ul className="text-left mt-4 space-y-2">
                                <li className="flex items-start">
                                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                                    <span>Amplop langsung masuk rekening pribadi</span>
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="flex-col gap-2">
                            <p className="text-sm font-semibold">
                                Status: 
                                <span className={cn("font-normal", selectedModel === 'pribadi' ? 'text-green-600' : 'text-muted-foreground')}>
                                    {selectedModel === 'pribadi' ? ' Sedang digunakan' : ' Sedang tidak digunakan'}
                                </span>
                            </p>
                            <Button 
                                className="w-full" 
                                variant={selectedModel === 'pribadi' ? 'secondary' : 'outline'}
                                onClick={() => setSelectedModel('pribadi')}
                                disabled={selectedModel === 'pribadi'}
                            >
                                {selectedModel === 'pribadi' ? 'Digunakan' : 'Gunakan Ini'}
                            </Button>
                        </CardFooter>
                    </Card>

                    <Card className={cn(
                        "text-center flex flex-col", 
                        selectedModel === 'inveet' && 'ring-2 ring-primary'
                    )}>
                        <CardHeader>
                            <Landmark className="h-20 w-20 mx-auto text-primary" />
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <h3 className="text-xl font-bold">Sistem Amplop Inveet.id</h3>
                            <p className="text-muted-foreground mt-2">
                                Dana tersimpan sementara di rekening inveet.id yang nantinya dapat di withdraw.
                            </p>
                             <ul className="text-left mt-4 space-y-2">
                                <li className="flex items-start">
                                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                                    <span>Tamu memiliki banyak opsi pengiriman (OVO, DANA, Bank, dll)</span>
                                </li>
                                <li className="flex items-start">
                                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                                    <span>Tamu dapat mengirim amplop secara anonim</span>
                                </li>
                                <li className="flex items-start">
                                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                                    <span>Rekapan transaksi amplop dapat dilihat langsung pada dashboard</span>
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="flex-col gap-2">
                             <p className="text-sm font-semibold">
                                Status: 
                                <span className={cn("font-normal", selectedModel === 'inveet' ? 'text-green-600' : 'text-muted-foreground')}>
                                    {selectedModel === 'inveet' ? ' Sedang digunakan' : ' Sedang tidak digunakan'}
                                </span>
                            </p>
                           <Button 
                                className="w-full" 
                                variant={selectedModel === 'inveet' ? 'secondary' : 'outline'}
                                onClick={() => setSelectedModel('inveet')}
                                disabled={selectedModel === 'inveet'}
                            >
                                {selectedModel === 'inveet' ? 'Digunakan' : 'Gunakan Ini'}
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}

