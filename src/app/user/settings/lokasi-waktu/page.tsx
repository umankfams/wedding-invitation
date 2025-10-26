

'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Star, Check, X, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

type EventData = {
  title: string;
  address: string;
  locationName: string;
  date: Date | undefined;
  startTime: string;
  endTime: string;
  isEndTimeSelesai: boolean;
  timezone: string;
  showEvent: boolean;
  showMaps?: boolean;
};

const EventForm = ({ title, eventData, setEventData, isMain = false }: { title: string, eventData: EventData, setEventData: (data: EventData) => void, isMain?: boolean }) => {
    const handleInputChange = (field: keyof EventData, value: any) => {
        setEventData({ ...eventData, [field]: value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    {isMain ? (
                        <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                            <Star className="mr-2 h-4 w-4" /> Acara Utama
                        </Badge>
                    ) : (
                         <Badge variant="secondary">Acara Opsional</Badge>
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="space-y-2">
                    <Label htmlFor={`${title}-title`}>Judul Acara <span className="text-destructive">*</span></Label>
                    <Input id={`${title}-title`} value={eventData.title} onChange={(e) => handleInputChange('title', e.target.value)} placeholder="cth: Resepsi" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`${title}-address`}>Alamat Acara <span className="text-destructive">*</span></Label>
                    <Textarea id={`${title}-address`} value={eventData.address} onChange={(e) => handleInputChange('address', e.target.value)} placeholder="Alamat lengkap acara..." required />
                     {isMain && <p className="text-xs text-muted-foreground">Pointing lokasi Google Maps hanya berlaku untuk paket <strong>Silver</strong> &amp; <strong>Diamond</strong></p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`${title}-locationName`}>Nama Lokasi <span className="text-destructive">*</span></Label>
                    <Input id={`${title}-locationName`} value={eventData.locationName} onChange={(e) => handleInputChange('locationName', e.target.value)} placeholder="Nama kediaman / Gedung..." required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor={`${title}-date`}>Tanggal Acara <span className="text-destructive">*</span></Label>
                         <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal",
                                !eventData.date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {eventData.date ? format(eventData.date, "PPP") : <span>Pilih tanggal</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={eventData.date}
                                onSelect={(date) => handleInputChange('date', date)}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`${title}-startTime`}>Waktu Mulai <span className="text-destructive">*</span></Label>
                        <Input id={`${title}-startTime`} type="time" value={eventData.startTime} onChange={(e) => handleInputChange('startTime', e.target.value)} required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor={`${title}-endTime`}>Waktu Selesai <span className="text-destructive">*</span></Label>
                        <Input id={`${title}-endTime`} type="time" value={eventData.endTime} onChange={(e) => handleInputChange('endTime', e.target.value)} disabled={eventData.isEndTimeSelesai} required />
                        <div className="flex items-center space-x-2">
                            <Checkbox id={`${title}-selesai`} checked={eventData.isEndTimeSelesai} onCheckedChange={(checked) => handleInputChange('isEndTimeSelesai', checked)} />
                            <label htmlFor={`${title}-selesai`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Sampai Selesai
                            </label>
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`${title}-timezone`}>Zona Waktu <span className="text-destructive">*</span></Label>
                    <Select value={eventData.timezone} onValueChange={(value) => handleInputChange('timezone', value)}>
                        <SelectTrigger id={`${title}-timezone`}>
                            <SelectValue placeholder="Pilih zona waktu" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="WIB">WIB (Indonesia Barat)</SelectItem>
                            <SelectItem value="WITA">WITA (Indonesia Tengah)</SelectItem>
                            <SelectItem value="WIT">WIT (Indonesia Timur)</SelectItem>
                            <SelectItem value="AM">AM</SelectItem>
                            <SelectItem value="PM">PM</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Separator />
                <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                            <h6 className="font-semibold">Tampilkan Acara</h6>
                            <p className="text-sm text-muted-foreground">Menampilkan acara ini kepada tamu.</p>
                        </div>
                        <Switch checked={eventData.showEvent} onCheckedChange={(checked) => handleInputChange('showEvent', checked)} />
                    </div>
                    {isMain && (
                        <div className="flex items-center justify-between rounded-lg border p-3">
                             <div>
                                <h6 className="font-semibold">Tampilkan Preview Maps</h6>
                                <p className="text-sm text-muted-foreground">Menampilkan preview maps acara ke tamu.</p>
                            </div>
                            <Switch checked={eventData.showMaps} onCheckedChange={(checked) => handleInputChange('showMaps', checked)} />
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default function LokasiWaktuPage() {
    const [mainEvent, setMainEvent] = useState<EventData>({
        title: 'Resepsi',
        address: 'savsdv vwedsgevwdsgvweds gfwevdsgfewdsgv',
        locationName: 'ewdegrsdgv',
        date: new Date('2024-10-26'),
        startTime: '11:00',
        endTime: '14:00',
        isEndTimeSelesai: false,
        timezone: 'WIB',
        showEvent: true,
        showMaps: true,
    });

    const [optionalEvent1, setOptionalEvent1] = useState<EventData>({
        title: 'Akad',
        address: 'cvadsv',
        locationName: '',
        date: new Date('2024-10-11'),
        startTime: '',
        endTime: '',
        isEndTimeSelesai: false,
        timezone: 'WIB',
        showEvent: false,
    });

    const [optionalEvent2, setOptionalEvent2] = useState<EventData>({
        title: 'Ngunduh Mantu',
        address: '',
        locationName: '',
        date: undefined,
        startTime: '',
        endTime: '',
        isEndTimeSelesai: false,
        timezone: 'WIB',
        showEvent: false,
    });
    
    const [optionalEvent3, setOptionalEvent3] = useState<EventData>({
        title: 'Akad',
        address: '',
        locationName: '',
        date: undefined,
        startTime: '',
        endTime: '',
        isEndTimeSelesai: false,
        timezone: 'WIB',
        showEvent: false,
    });

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan Lokasi &amp; Waktu</CardTitle>
            </CardHeader>
            <CardContent>
                <Alert>
                    <AlertTitle>Informasi</AlertTitle>
                    <AlertDescription>
                        Preview maps hanya akan tampil pada acara utama saja.
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>

        <form className="space-y-6">
            <EventForm title="main" eventData={mainEvent} setEventData={setMainEvent} isMain />
            <EventForm title="optional1" eventData={optionalEvent1} setEventData={setOptionalEvent1} />
            <EventForm title="optional2" eventData={optionalEvent2} setEventData={setOptionalEvent2} />
            <EventForm title="optional3" eventData={optionalEvent3} setEventData={setOptionalEvent3} />

            <div className="flex justify-end">
                <Button type="submit">
                    Simpan Perubahan
                    <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </form>
    </div>
  );
}
