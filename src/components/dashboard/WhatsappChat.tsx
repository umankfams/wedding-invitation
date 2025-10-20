'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';

export function WhatsappChat() {
  const [isOpen, setIsOpen] = useState(false);
  const supportAvatar = PlaceHolderImages.find((img) => img.id === 'support-avatar');

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Chat Popup */}
      <div className={cn("mb-4 w-80 rounded-lg shadow-xl overflow-hidden transition-all duration-300", isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none")}>
        <Card className='p-0 m-0'>
            <div className="bg-primary text-primary-foreground p-3 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-white">
                        {supportAvatar && <AvatarImage src={supportAvatar.imageUrl} alt="Support" data-ai-hint={supportAvatar.imageHint} />}
                        <AvatarFallback>S</AvatarFallback>
                        <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-primary" />
                    </Avatar>
                    <div>
                        <p className="font-bold text-sm">Butuh bantuan? Chat Kami</p>
                        <p className="text-xs">Support Inveet.id</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary-foreground hover:bg-primary/80" onClick={() => setIsOpen(false)}>
                    <Icons.x className="h-5 w-5" />
                </Button>
            </div>
            <div className="p-4 bg-background">
                <div className="bg-accent p-3 rounded-lg mb-4 text-sm text-accent-foreground">
                    Hi Kak 🙂<br />Ada yang bisa Kami bantu?
                </div>
                <div className="relative">
                    <Input placeholder="Ketik pesan..." className="pr-10" />
                    <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-primary">
                        <Icons.play className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </Card>
      </div>

      {/* Main Button */}
      <Button
        className="rounded-full w-16 h-16 shadow-lg flex items-center justify-center"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open chat"
      >
        <Icons.whatsapp className="w-8 h-8" />
      </Button>
    </div>
  );
}
