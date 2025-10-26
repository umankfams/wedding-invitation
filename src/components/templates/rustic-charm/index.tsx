
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Icons } from '@/components/icons';
import { TemplateWrapper, useCountdown, CountdownUnit } from '@/components/templates/TemplateWrapper';
import { MapPin, BookOpen, Gift } from 'lucide-react';

export const RusticCharm = ({ data }: { data: any }) => {
    const timeLeft = useCountdown(data.event.targetDate);

    return (
        <TemplateWrapper data={data}>
            <div className="bg-[#F3EFEA] text-[#5D4037] font-[Garamond,serif] min-h-screen">
                {/* Hero Section */}
                <section 
                    className="h-screen flex flex-col items-center justify-center text-center text-white p-4 relative"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1533089201914-94bed425babc?q=80&w=1887&auto=format&fit=crop')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="z-10">
                        <p className="text-lg tracking-[0.2em] uppercase">You are invited to the wedding of</p>
                        <h1 className="text-7xl md:text-8xl font-thin tracking-wider my-4">{data.couple.bride.name} & {data.couple.groom.name}</h1>
                        <Separator className="bg-white/50 w-24 mx-auto my-6" />
                        <p className="text-lg">{data.event.date}</p>
                    </div>
                </section>

                {/* Couple Section */}
                <section className="py-24 px-4">
                    <div className="max-w-5xl mx-auto text-center">
                        <h2 className="text-5xl tracking-wide mb-12">Together is a beautiful place to be</h2>
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="text-center">
                                <Image src={data.couple.bride.photo} alt={data.couple.bride.name} width={200} height={200} className="rounded-full mx-auto shadow-xl border-4 border-white mb-4" data-ai-hint={data.couple.bride.photoHint} />
                                <h3 className="text-4xl text-[#8D6E63]">{data.couple.bride.name}</h3>
                                <p className="mt-2 text-[#795548]">Daughter of {data.couple.bride.parents}</p>
                            </div>
                             <div className="text-center">
                                <Image src={data.couple.groom.photo} alt={data.couple.groom.name} width={200} height={200} className="rounded-full mx-auto shadow-xl border-4 border-white mb-4" data-ai-hint={data.couple.groom.photoHint} />
                                <h3 className="text-4xl text-[#8D6E63]">{data.couple.groom.name}</h3>
                                <p className="mt-2 text-[#795548]">Son of {data.couple.groom.parents}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Countdown Section */}
                <section 
                    className="py-24 text-center text-white"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1470233182649-532ac7127c34?q=80&w=1887&auto=format&fit=crop')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    <div className="bg-black/30 py-16">
                        <h2 className="text-5xl tracking-wide mb-8">Counting the days</h2>
                        <div className="flex justify-center gap-8 sm:gap-16">
                            <CountdownUnit value={timeLeft.days} label="Days" className="text-6xl font-thin" />
                            <CountdownUnit value={timeLeft.hours} label="Hours" className="text-6xl font-thin" />
                            <CountdownUnit value={timeLeft.minutes} label="Minutes" className="text-6xl font-thin" />
                            <CountdownUnit value={timeLeft.seconds} label="Seconds" className="text-6xl font-thin" />
                        </div>
                    </div>
                </section>

                {/* Event Details Section */}
                <section className="py-24 px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-5xl tracking-wide mb-12">Ceremony & Reception</h2>
                        <Card className="bg-[#FDFBF7] border-[#D7CCC8] shadow-lg overflow-hidden">
                             <div className="h-64 w-full relative">
                                <Image src={data.event.main.mapImage} alt="Map" layout="fill" objectFit="cover" data-ai-hint={data.event.main.mapImageHint} />
                            </div>
                            <CardContent className="p-8">
                                <h3 className="text-3xl font-semibold text-[#6D4C41]">{data.event.main.name}</h3>
                                <p className="text-lg my-4">{data.event.date} at {data.event.main.time}</p>
                                <p className="text-[#795548]">{data.event.main.address}</p>
                                <Button variant="outline" className="mt-6 border-[#A1887F] text-[#6D4C41] hover:bg-[#D7CCC8] bg-transparent">
                                    <MapPin className="mr-2 h-4 w-4" />
                                    Get Directions
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                 {/* Guestbook & Gifts Section */}
                <section className="py-24 px-4 bg-[#EFEBE9]">
                     <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 text-center">
                        <div>
                            <BookOpen className="h-16 w-16 mx-auto text-[#8D6E63] mb-4" />
                            <h3 className="text-3xl tracking-wide mb-4">Guest Book</h3>
                            <p className="text-[#795548] mb-6">Leave a message for the happy couple.</p>
                            <Button className="bg-[#A1887F] hover:bg-[#8D6E63] text-white">Sign Guestbook</Button>
                        </div>
                        <div>
                            <Gift className="h-16 w-16 mx-auto text-[#8D6E63] mb-4" />
                            <h3 className="text-3xl tracking-wide mb-4">Digital Gift</h3>
                            <p className="text-[#795548] mb-6">Your presence is the greatest gift, but if you wish, you can contribute here.</p>
                            <Button className="bg-[#A1887F] hover:bg-[#8D6E63] text-white">Send Gift</Button>
                        </div>
                     </div>
                </section>
                
                {/* Footer */}
                <footer className="py-12 text-center text-[#A1887F]">
                    <p>Made with love for</p>
                    <p className="text-2xl mt-2">{data.couple.bride.name} & {data.couple.groom.name}</p>
                </footer>
            </div>
        </TemplateWrapper>
    );
};
