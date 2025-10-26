
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { Separator } from '../ui/separator';

export const CountdownUnit = ({ value, label, className }: { value: string; label: string; className?: string }) => (
  <div className="flex flex-col items-center">
    <div className={className}>{value}</div>
    <div className="text-sm">{label}</div>
  </div>
);

export const FloatingNav = ({ isPlaying, onTogglePlay }: { isPlaying: boolean; onTogglePlay: () => void }) => (
    <footer className="sticky bottom-4 w-full z-50">
        <div className="flex justify-center">
            <div className="bg-[#4a4a6a] text-white rounded-full shadow-lg flex items-center gap-4 px-4 py-2">
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Icons.home className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Icons.heart className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Icons.calendar className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Icons.gift className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20"><Icons.bookOpen className="w-5 h-5" /></Button>
                <Separator orientation="vertical" className="h-6 bg-white/30" />
                <Button onClick={onTogglePlay} variant="ghost" size="icon" className="rounded-full hover:bg-white/20">
                    {isPlaying ? <Icons.pause className="w-5 h-5" /> : <Icons.playIcon className="w-5 h-5" />}
                </Button>
            </div>
        </div>
    </footer>
);

export const InvitationPopup = ({ groom, bride, guest, onOpen }: { groom: string; bride: string; guest: string; onOpen: () => void }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-70 backdrop-blur-sm">
        <Card className="w-full max-w-sm text-center p-8 m-4">
            <CardContent className="p-0">
                <div className="mb-6 flex justify-center">
                  <div className="relative p-4 rounded-full bg-rose-50 border border-rose-100">
                    <Icons.mailHeart className="w-12 h-12 text-primary" />
                  </div>
                </div>
                <p className="text-muted-foreground text-sm tracking-wider">Undangan Pernikahan</p>
                <h2 className="font-serif text-4xl my-2 text-primary">{bride} & {groom}</h2>
                <p className="font-bold my-4">Yth. Bapak/Ibu/Saudara/i</p>
                <p className="text-2xl font-serif text-primary mb-8">{guest}</p>
                <p className="text-muted-foreground mt-4 mb-8">Anda diundang untuk hadir dalam acara pernikahan Kami.</p>
                <Button onClick={onOpen} className="w-full" size="lg">
                    <Icons.heart className="mr-2 h-4 w-4" />
                    Buka Undangan
                </Button>
            </CardContent>
        </Card>
    </div>
);


export const TemplateWrapper = ({ children, data }: { children: React.ReactNode; data: any }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  const handleOpenInvitation = () => {
    setIsPopupOpen(false);
    setIsPlaying(true);
    // You can also play audio here if you have an audio element
  };
  
  return (
    <div className="min-h-screen">
      {isPopupOpen && (
        <InvitationPopup 
            groom={data.couple.groom.name} 
            bride={data.couple.bride.name} 
            guest={data.guest}
            onOpen={handleOpenInvitation} 
        />
      )}
      
      {!isPopupOpen && (
        <>
            {children}
            <FloatingNav isPlaying={isPlaying} onTogglePlay={() => setIsPlaying(!isPlaying)} />
        </>
      )}
    </div>
  );
};

export const useCountdown = (targetDate: string) => {
    const [timeLeft, setTimeLeft] = useState({
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
    });

    useEffect(() => {
        if (!targetDate) return;
        const targetTime = new Date(targetDate).getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetTime - now;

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
    }, [targetDate]);

    return timeLeft;
};

