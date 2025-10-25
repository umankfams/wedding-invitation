
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, ArrowRight } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const events = [
  {
    id: "evt-1",
    bride: "Siti",
    groom: "Joko",
    date: "24 Agustus 2024",
    status: "Published",
    template: "Elegant Floral",
    templateImageId: "elegant-floral",
  },
  {
    id: "evt-2",
    bride: "Rina",
    groom: "Budi",
    date: "12 September 2024",
    status: "Draft",
    template: "Modern Minimalist",
    templateImageId: "modern-minimalist",
  },
];


export default function BerandaPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold font-headline">Beranda</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Buat Undangan Baru
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => {
           const image = PlaceHolderImages.find(p => p.id === event.templateImageId);
           return (
            <Card key={event.id} className="flex flex-col">
              <CardHeader>
                {image && (
                    <div className="relative h-40 w-full mb-4">
                        <Image src={image.imageUrl} alt={event.template} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={image.imageHint} />
                    </div>
                )}
                <CardTitle className="font-headline">{event.bride} & {event.groom}</CardTitle>
                <CardDescription>{event.date}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>Template: {event.template}</span>
                    <Badge variant={event.status === 'Published' ? 'default' : 'secondary'}>{event.status}</Badge>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="/">
                    Kelola Undangan
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
           )
        })}
         <Card className="flex flex-col items-center justify-center border-2 border-dashed bg-muted/50 hover:bg-muted/75 transition-colors">
            <CardContent className="p-6 text-center">
                <Button variant="ghost" className="h-auto p-4 flex flex-col items-center justify-center gap-2">
                    <PlusCircle className="h-10 w-10 text-muted-foreground" />
                    <span className="text-muted-foreground font-semibold">Buat Undangan Baru</span>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
