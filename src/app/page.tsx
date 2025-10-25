
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Home, Heart, Calendar, Gift, BookOpen, Music, Pause, Play, Clapperboard, MailHeart } from 'lucide-react';
import { Icons } from '@/components/icons';

const CountdownUnit = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="text-4xl font-serif font-bold text-stone-700">{value}</div>
    <div className="text-sm text-stone-500">{label}</div>
  </div>
);

const GuestBookEntry = ({ initial, name, message }: { initial: string; name: string; message: string }) => (
    <Card className="bg-rose-50 border-rose-100">
        <CardContent className="p-4">
            <div className="flex items-start gap-4">
                <Avatar className="bg-rose-200 text-rose-700">
                    <AvatarFallback>{initial}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-bold text-stone-800">{name}</p>
                    <p className="text-sm text-stone-600">{message}</p>
                </div>
            </div>
        </CardContent>
    </Card>
);


export default function InvitationPage() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(true);
    const [timeLeft, setTimeLeft] = useState({
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
    });

     useEffect(() => {
        const targetDate = new Date('2024-12-31T23:59:59').getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(interval);
                setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            setTimeLeft({
                days: String(days).padStart(2, '0'),
                hours: String(hours).padStart(2, '0'),
                minutes: String(minutes).padStart(2, '0'),
                seconds: String(seconds).padStart(2, '0'),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);


  return (
    <div className="bg-[#FAF6F3] text-stone-700 font-sans min-h-screen">
      
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-70 backdrop-blur-sm">
            <Card className="w-full max-w-sm text-center p-8 m-4">
                <CardContent className="p-0">
                    <div className="mb-6 flex justify-center">
                      <div className="relative p-4 rounded-full bg-rose-50 border border-rose-100">
                        <MailHeart className="w-12 h-12 text-primary" />
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm tracking-wider">Undangan Pernikahan</p>
                    <h2 className="font-serif text-4xl my-2 text-primary">Nuna & Rafi</h2>
                    <p className="text-muted-foreground mt-4 mb-8">Anda diundang untuk hadir dalam acara pernikahan Kami.</p>
                    <Button onClick={() => setIsPopupOpen(false)} className="w-full" size="lg">
                        <Heart className="mr-2 h-4 w-4" />
                        Buka Undangan
                    </Button>
                </CardContent>
            </Card>
        </div>
      )}

      {/* Hero Section */}
      <section className="h-screen bg-[#5D5D5D] flex flex-col items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
         <div className="absolute -top-20 -left-20 opacity-10">
            <Icons.logo className="w-96 h-96 text-white" />
        </div>
         <div className="absolute -bottom-20 -right-20 opacity-10">
            <Icons.logo className="w-96 h-96 text-white" />
        </div>
        <div className="text-center z-10 p-4">
             <div className="relative w-48 h-48 mx-auto mb-4">
                <div className="absolute inset-0 border-2 border-rose-200/50 rotate-45"></div>
                <div className="absolute inset-2 border border-rose-200/40 rotate-12"></div>
                <div className="absolute inset-4 flex flex-col items-center justify-center">
                    <p className="text-sm tracking-widest text-rose-100">WEEDING INVITATION</p>
                    <h1 className="font-serif text-5xl my-2">Nuna & Rafi</h1>
                    <p className="text-sm text-rose-100">Sabtu, 28 Desember 2024</p>
                </div>
            </div>
        </div>
      </section>

      {/* The Happy Couple */}
      <section className="py-20 text-center bg-cover bg-center" style={{ backgroundImage: "url('/paper-texture.png')"}}>
        <h2 className="font-serif text-4xl text-stone-800 mb-2">The Happy Couple</h2>
        <p className="text-stone-500 mb-12">Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan kami:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 max-w-4xl mx-auto px-4">
          <div className="flex flex-col items-center">
            <Image src="https://picsum.photos/seed/nuna/200/200" alt="Nuna" width={150} height={150} className="rounded-full shadow-lg mb-4" data-ai-hint="woman portrait"/>
            <h3 className="font-serif text-3xl text-rose-800">Nuna</h3>
            <p className="mt-2 text-stone-600">Putri dari Bapak Lorem & Ibu Ipsum</p>
          </div>
          <div className="flex flex-col items-center">
            <Image src="https://picsum.photos/seed/rafi/200/200" alt="Rafi" width={150} height={150} className="rounded-full shadow-lg mb-4" data-ai-hint="man portrait"/>
            <h3 className="font-serif text-3xl text-rose-800">Rafi</h3>
            <p className="mt-2 text-stone-600">Putra dari Bapak Dolor & Ibu Sit</p>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className="py-20 bg-rose-50/50" style={{ backgroundImage: "url('/watercolor-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-4xl text-stone-800 mb-8">Menghitung Hari</h2>
            <div className="flex justify-center gap-8 sm:gap-16">
                <CountdownUnit value={timeLeft.days} label="Hari" />
                <CountdownUnit value={timeLeft.hours} label="Jam" />
                <CountdownUnit value={timeLeft.minutes} label="Menit" />
                <CountdownUnit value={timeLeft.seconds} label="Detik" />
            </div>
        </div>
      </section>

      {/* Lokasi */}
      <section className="py-20" style={{ backgroundImage: "url('/paper-texture.png')"}}>
          <div className="text-center max-w-3xl mx-auto px-4">
              <h2 className="font-serif text-4xl text-stone-800 mb-12">Lokasi</h2>
              <Card className="bg-white/80 backdrop-blur-sm border-stone-300 shadow-lg text-left overflow-hidden">
                <div className="h-48 w-full relative">
                    <Image src="https://picsum.photos/seed/map/800/200" alt="Map" fill objectFit="cover" data-ai-hint="city map" />
                </div>
                <CardContent className="p-6">
                    <h3 className="font-bold text-xl text-stone-800">Resepsi Pernikahan</h3>
                    <p className="text-stone-600 my-2">Pukul 11:00 - Selesai</p>
                    <p className="text-sm text-stone-500">Alamat: Gedung Serbaguna, Jl. Kebahagiaan No. 123, Jakarta, Indonesia</p>
                    <Button variant="outline" className="mt-4 border-stone-400 text-stone-600 hover:bg-stone-100">Arahkan ke Lokasi</Button>
                </CardContent>
              </Card>
          </div>
      </section>
      
      {/* Live Streaming */}
      <section className="py-20 bg-rose-50/50" style={{ backgroundImage: "url('/watercolor-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="text-center max-w-md mx-auto px-4">
            <Card className="bg-white/90 backdrop-blur-sm border-stone-300 shadow-lg">
                <CardContent className="p-8 flex flex-col items-center">
                    <Clapperboard className="w-16 h-16 text-rose-400 mb-4" />
                    <h2 className="font-serif text-4xl text-stone-800 mb-2">Live Streaming</h2>
                    <p className="text-stone-500 mb-6">Hadiri acara kami secara virtual melalui tautan di bawah ini.</p>
                    <Button className="bg-[#4a4a6a] hover:bg-[#3e3e57] text-white">Kunjungi Live Streaming</Button>
                </CardContent>
            </Card>
        </div>
      </section>

      {/* Protokol Kesehatan */}
      <section className="py-20 text-center" style={{ backgroundImage: "url('/paper-texture.png')"}}>
          <h2 className="font-serif text-4xl text-stone-800 mb-4">Protokol Kesehatan</h2>
          <p className="max-w-xl mx-auto text-stone-500 px-4">
            Demi menjaga kesehatan dan keselamatan bersama, kami menghimbau para tamu undangan untuk mematuhi protokol kesehatan yang berlaku.
          </p>
      </section>
      
      <Separator className="bg-rose-200 max-w-sm mx-auto" />

      {/* Amplop Undangan */}
      <section className="py-20 text-center" style={{ backgroundImage: "url('/paper-texture.png')"}}>
           <Image src="https://picsum.photos/seed/envelope/100/100" alt="Envelope" width={80} height={80} className="mx-auto mb-4" data-ai-hint="wedding gift" />
          <h2 className="font-serif text-4xl text-stone-800 mb-4">Amplop Undangan</h2>
          <Button className="bg-[#4a4a6a] hover:bg-[#3e3e57] text-white">Kirim Amplop Undangan</Button>
      </section>

      {/* Buku Tamu */}
      <section className="py-20 bg-rose-50/50" style={{ backgroundImage: "url('/watercolor-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="font-serif text-4xl text-stone-800 text-center mb-12">Buku Tamu</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <GuestBookEntry initial="D" name="Dias" message="Selamat ya Nuna & Rafi! Semoga samawa." />
                <GuestBookEntry initial="A" name="Andi" message="Congrats! Lancar sampai hari H." />
                <GuestBookEntry initial="S" name="Siti" message="Barakallah, semoga menjadi keluarga yang sakinah, mawaddah, warahmah." />
                <GuestBookEntry initial="B" name="Budi" message="Selamat menempuh hidup baru!" />
            </div>
            <div className="text-center">
                <Button className="bg-[#4a4a6a] hover:bg-[#3e3e57] text-white">Isi Buku Tamu</Button>
            </div>
        </div>
      </section>

      {/* Floating Nav */}
      <footer className="sticky bottom-4 w-full z-50">
        <div className="flex justify-center">
            <div className="bg-[#4a4a6a] text-white rounded-full shadow-lg flex items-center gap-4 px-4 py-2">
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Home className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Heart className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Calendar className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Gift className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><BookOpen className="w-5 h-5" /></Button>
                <Separator orientation="vertical" className="h-6 bg-white/30" />
                <Button onClick={() => setIsPlaying(!isPlaying)} variant="ghost" size="icon" className="rounded-full hover:bg-white/20">
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </Button>
            </div>
        </div>
      </footer>
    </div>
  );
}
