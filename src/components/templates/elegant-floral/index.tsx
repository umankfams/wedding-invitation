
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Icons } from '@/components/icons';
import { TemplateWrapper, useCountdown, CountdownUnit } from '@/components/templates/TemplateWrapper';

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

export const ElegantFloral = ({ data }: { data: any }) => {
    const timeLeft = useCountdown(data.event.targetDate);

    return (
        <TemplateWrapper data={data}>
            <div className="bg-[#FAF6F3] text-stone-700 font-sans">
                {/* Hero Section */}
                <section className="h-screen bg-gray-600 flex flex-col items-center justify-center text-white relative overflow-hidden">
                    <Image 
                        src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?q=80&w=1965&auto=format&fit=crop"
                        alt="Elegant Floral Background"
                        layout="fill"
                        objectFit="cover"
                        className="opacity-40"
                    />
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="text-center z-10 p-4">
                        <div className="relative w-64 h-64 mx-auto">
                            <div className="absolute inset-0 border-2 border-rose-200/50 rotate-45"></div>
                            <div className="absolute inset-2 border border-rose-200/40 rotate-12"></div>
                            <div className="absolute inset-4 flex flex-col items-center justify-center">
                                <p className="text-sm tracking-widest text-rose-100">WEDDING INVITATION</p>
                                <h1 className="font-serif text-5xl my-2">{data.couple.bride.name} & {data.couple.groom.name}</h1>
                                <p className="text-sm text-rose-100">{data.event.date}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* The Happy Couple */}
                <section className="py-20 text-center bg-cover bg-center" style={{ backgroundImage: "url('/paper-texture.png')" }}>
                    <h2 className="font-serif text-4xl text-stone-800 mb-2">The Happy Couple</h2>
                    <p className="text-stone-500 mb-12 max-w-2xl mx-auto px-4">Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan kami:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 max-w-4xl mx-auto px-4">
                        <div className="flex flex-col items-center">
                            <Image src={data.couple.bride.photo} alt={data.couple.bride.name} width={150} height={150} className="rounded-full shadow-lg mb-4" data-ai-hint={data.couple.bride.photoHint} />
                            <h3 className="font-serif text-3xl text-rose-800">{data.couple.bride.name}</h3>
                            <p className="mt-2 text-stone-600">Putri dari {data.couple.bride.parents}</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <Image src={data.couple.groom.photo} alt={data.couple.groom.name} width={150} height={150} className="rounded-full shadow-lg mb-4" data-ai-hint={data.couple.groom.photoHint} />
                            <h3 className="font-serif text-3xl text-rose-800">{data.couple.groom.name}</h3>
                            <p className="mt-2 text-stone-600">Putra dari {data.couple.groom.parents}</p>
                        </div>
                    </div>
                </section>

                {/* Countdown */}
                <section className="py-20 bg-rose-50/50" style={{ backgroundImage: "url('/watercolor-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-serif text-4xl text-stone-800 mb-8">Menghitung Hari</h2>
                        <div className="flex justify-center gap-8 sm:gap-16">
                            <CountdownUnit value={timeLeft.days} label="Hari" className="text-4xl font-serif font-bold text-stone-700" />
                            <CountdownUnit value={timeLeft.hours} label="Jam" className="text-4xl font-serif font-bold text-stone-700" />
                            <CountdownUnit value={timeLeft.minutes} label="Menit" className="text-4xl font-serif font-bold text-stone-700" />
                            <CountdownUnit value={timeLeft.seconds} label="Detik" className="text-4xl font-serif font-bold text-stone-700" />
                        </div>
                    </div>
                </section>

                 {/* Location */}
                <section className="py-20" style={{ backgroundImage: "url('/paper-texture.png')"}}>
                    <div className="text-center max-w-3xl mx-auto px-4">
                        <h2 className="font-serif text-4xl text-stone-800 mb-12">Lokasi</h2>
                        <Card className="bg-white/80 backdrop-blur-sm border-stone-300 shadow-lg text-left overflow-hidden">
                            <div className="h-48 w-full relative">
                                <Image src={data.event.main.mapImage} alt="Map" layout="fill" objectFit="cover" data-ai-hint={data.event.main.mapImageHint} />
                            </div>
                            <CardContent className="p-6">
                                <h3 className="font-bold text-xl text-stone-800">{data.event.main.name}</h3>
                                <p className="text-stone-600 my-2">{data.event.main.time}</p>
                                <p className="text-sm text-stone-500">{data.event.main.address}</p>
                                <Button variant="outline" className="mt-4 border-stone-400 text-stone-600 hover:bg-stone-100">Arahkan ke Lokasi</Button>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* Guest Book */}
                <section className="py-20 bg-rose-50/50" style={{ backgroundImage: "url('/watercolor-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="max-w-4xl mx-auto px-4">
                        <h2 className="font-serif text-4xl text-stone-800 text-center mb-12">Buku Tamu</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {data.guestBook.map((entry: any, index: number) => (
                                <GuestBookEntry key={index} initial={entry.initial} name={entry.name} message={entry.message} />
                            ))}
                        </div>
                        <div className="text-center">
                            <Button className="bg-[#4a4a6a] hover:bg-[#3e3e57] text-white">Isi Buku Tamu</Button>
                        </div>
                    </div>
                </section>
            </div>
        </TemplateWrapper>
    );
};
