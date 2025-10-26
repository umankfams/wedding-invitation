
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Icons } from '@/components/icons';
import { TemplateWrapper, useCountdown, CountdownUnit } from '@/components/templates/TemplateWrapper';
import { MapPin, ChevronRight, ArrowDown } from 'lucide-react';

export const ModernMinimalist = ({ data }: { data: any }) => {
    const timeLeft = useCountdown(data.event.targetDate);

    return (
        <TemplateWrapper data={data}>
            <div className="bg-white text-gray-800 font-sans">

                {/* Hero Section */}
                <section className="h-screen flex flex-col items-center justify-center text-center relative p-4">
                    <div className="absolute top-8 left-8 text-lg font-bold tracking-widest">
                        {data.couple.bride.name.charAt(0)} & {data.couple.groom.name.charAt(0)}
                    </div>
                    <p className="tracking-[0.3em] text-gray-500">THE WEDDING OF</p>
                    <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter my-4">
                        {data.couple.bride.name} & {data.couple.groom.name}
                    </h1>
                    <p className="text-lg text-gray-600">{data.event.date}</p>
                    <div className="absolute bottom-10 animate-bounce">
                        <ArrowDown className="h-6 w-6 text-gray-400" />
                    </div>
                </section>

                {/* Couple Section */}
                <section className="py-24 px-4 bg-gray-50">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[60vh]">
                            <Image src={data.couple.bride.photo} alt={data.couple.bride.name} layout="fill" objectFit="cover" className="grayscale" data-ai-hint={data.couple.bride.photoHint} />
                        </div>
                        <div className="text-left">
                            <h2 className="text-5xl font-extralight tracking-tighter mb-6">The Couple</h2>
                            <div>
                                <h3 className="text-3xl font-light">{data.couple.bride.name}</h3>
                                <p className="text-gray-500 mt-1">Daughter of {data.couple.bride.parents}</p>
                            </div>
                            <Separator className="my-8 w-16" />
                            <div>
                                <h3 className="text-3xl font-light">{data.couple.groom.name}</h3>
                                <p className="text-gray-500 mt-1">Son of {data.couple.groom.parents}</p>
                            </div>
                        </div>
                    </div>
                </section>
                
                {/* Event Details Section */}
                <section className="py-24 px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-5xl font-extralight tracking-tighter mb-4">Event Details</h2>
                        <p className="text-gray-500 mb-12">Join us as we celebrate our union.</p>
                        
                        <div className="border-t border-b border-gray-200 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <h4 className="text-lg font-semibold tracking-wider uppercase text-gray-500">Ceremony</h4>
                                <p className="text-xl mt-2">{data.event.main.time}</p>
                            </div>
                            <div className="text-center md:border-l md:border-r md:border-gray-200 px-8">
                                <h4 className="text-lg font-semibold tracking-wider uppercase text-gray-500">Location</h4>
                                <p className="text-xl mt-2">{data.event.main.address}</p>
                            </div>
                            <div className="text-center">
                                <h4 className="text-lg font-semibold tracking-wider uppercase text-gray-500">Date</h4>
                                <p className="text-xl mt-2">{data.event.date}</p>
                            </div>
                        </div>

                        <Button variant="link" className="mt-8 text-gray-600">
                           Get Directions <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                    </div>
                </section>
                
                {/* Countdown */}
                <section className="py-24 px-4 bg-gray-900 text-white">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="flex justify-center gap-8 sm:gap-16">
                            <CountdownUnit value={timeLeft.days} label="Days" className="text-7xl font-extralight" />
                            <CountdownUnit value={timeLeft.hours} label="Hours" className="text-7xl font-extralight" />
                            <CountdownUnit value={timeLeft.minutes} label="Minutes" className="text-7xl font-extralight" />
                            <CountdownUnit value={timeLeft.seconds} label="Seconds" className="text-7xl font-extralight" />
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-16 text-center text-gray-500">
                    <p className="tracking-widest">WE ARE GETTING MARRIED</p>
                    <p className="text-2xl mt-2">{data.couple.bride.name} & {data.couple.groom.name}</p>
                </footer>
            </div>
        </TemplateWrapper>
    );
};
