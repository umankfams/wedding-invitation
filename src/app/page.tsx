

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, Star, Sparkles, Gift, BookOpen, MapPin, Clapperboard, Music, Images, Users, ShoppingCart, Lock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from '@/components/icons';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-foreground/80 hover:text-primary transition-colors">
    {children}
  </Link>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="flex items-start gap-4">
    <div className="bg-primary/10 text-primary p-3 rounded-lg flex-shrink-0">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-foreground/70">{description}</p>
    </div>
  </div>
);

const StepCard = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <Card className="text-center shadow-lg">
    <CardContent className="p-6">
      <div className="mx-auto mb-4 bg-primary/10 text-primary w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">{number}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-foreground/70">{description}</p>
    </CardContent>
  </Card>
);

const DesignCard = ({ name, imageUrl, imageHint }: { name: string; imageUrl?: string, imageHint?: string }) => (
  <div className="text-center">
    {imageUrl && <Image src={imageUrl} alt={name} width={250} height={500} className="rounded-2xl mx-auto shadow-2xl" data-ai-hint={imageHint} />}
    <p className="mt-4 font-semibold">{name}</p>
  </div>
);

const PriceCard = ({ title, price, features, isPopular = false }: { title: string; price: string; features: string[]; isPopular?: boolean }) => (
  <Card className={`flex flex-col ${isPopular ? 'border-2 border-primary shadow-2xl relative' : ''}`}>
    {isPopular && <div className="absolute -top-3 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1"><Sparkles className="w-4 h-4" /> BEST VALUE</div>}
    <CardHeader>
      <CardTitle className="font-bold text-center text-primary">{title}</CardTitle>
      <p className="text-center text-4xl font-bold">{price}<span className="text-base font-normal text-foreground/70">/selamanya</span></p>
    </CardHeader>
    <CardContent className="flex-grow">
      <ul className="space-y-3">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-foreground/80">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
    <CardFooter>
      <Button className="w-full" variant={isPopular ? 'default' : 'outline'}>Pilih Paket</Button>
    </CardFooter>
  </Card>
);


export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-devices');
  const designImages = {
    elegant: PlaceHolderImages.find(p => p.id === 'elegant-floral-phone'),
    rustic: PlaceHolderImages.find(p => p.id === 'rustic-charm-phone'),
    minimal: PlaceHolderImages.find(p => p.id === 'modern-minimalist-phone'),
    boho: PlaceHolderImages.find(p => p.id === 'bohemian-dream-phone'),
    classic: PlaceHolderImages.find(p => p.id === 'vintage-classic-phone'),
    gatsby: PlaceHolderImages.find(p => p.id === 'gatsby-glamour-phone'),
  };
  const testimonialAvatar1 = PlaceHolderImages.find(p => p.id === 'testimonial-avatar-1');
  const testimonialAvatar2 = PlaceHolderImages.find(p => p.id === 'testimonial-avatar-2');
  const testimonialAvatar3 = PlaceHolderImages.find(p => p.id === 'testimonial-avatar-3');


  return (
    <div className="bg-background text-foreground antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Icons.logo className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold">Inveet.id</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <NavLink href="#">Fitur</NavLink>
            <NavLink href="#">Harga</NavLink>
            <NavLink href="#">Desain</NavLink>
            <NavLink href="#">Kontak</NavLink>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/user/home">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/user/home">Buat Undangan</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">Undangan Pernikahan Online</h1>
              <p className="mt-4 text-lg text-foreground/70">Buat undangan pernikahan online impianmu dengan cepat, mudah, dan harga terjangkau ✨</p>
              <Button size="lg" className="mt-8">Buat Undangan Gratis</Button>
            </div>
            <div>
              {heroImage && <Image src={heroImage.imageUrl} alt="App preview on devices" width={600} height={400} data-ai-hint={heroImage.imageHint}/>}
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Mengapa memilih Inveet.id?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-foreground/70">Kami memberikan layanan terbaik untuk hari spesial Anda. Dengan fitur-fitur canggih dan desain yang menawan.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 text-left">
              <FeatureCard icon={<Sparkles />} title="Desain Eksklusif" description="Pilih dari puluhan desain premium yang dibuat oleh desainer profesional." />
              <FeatureCard icon={<Icons.badgeDollar />} title="Harga Terjangkau" description="Kualitas premium dengan harga yang tidak akan membuat kantong bolong." />
              <FeatureCard icon={<Icons.gem />} title="Fitur Lengkap" description="Dari buku tamu, amplop digital, hingga live streaming, semua ada." />
              <FeatureCard icon={<Icons.headset />} title="Support Admin" description="Tim support kami siap membantu Anda jika mengalami kendala." />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Alur Mudah</h2>
            <p className="mt-4 max-w-2xl mx-auto text-foreground/70">Hanya butuh beberapa menit untuk membuat undangan pernikahan online Anda.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
              <StepCard number="1" title="Registrasi" description="Daftar akun gratis." />
              <StepCard number="2" title="Isi Informasi" description="Lengkapi data mempelai & acara." />
              <StepCard number="3" title="Pilih Desain" description="Pilih desain undangan favoritmu." />
              <StepCard number="4"title="Checkout" description="Pilih paket & lakukan pembayaran." />
              <StepCard number="5" title="Bagikan Undangan" description="Sebarkan undangan ke keluarga & teman." />
            </div>
          </div>
        </section>
        
        {/* Main Features */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Fitur Terbaik</h2>
             <p className="mt-4 max-w-2xl mx-auto text-foreground/70">Fitur-fitur unggulan yang akan membuat undangan pernikahan Anda lebih spesial.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12 text-left">
                <FeatureCard icon={<Gift />} title="Amplop Digital" description="Tamu dapat memberikan amplop secara online." />
                <FeatureCard icon={<BookOpen />} title="Buku Tamu" description="Tamu dapat mengisi ucapan & doa." />
                <FeatureCard icon={<MapPin />} title="Penunjuk Lokasi" description="Tamu bisa langsung membuka peta." />
                <FeatureCard icon={<Clapperboard />} title="Live Streaming" description="Siarkan acaramu secara langsung." />
                <FeatureCard icon={<Music />} title="Background Music" description="Pilih lagu favorit untuk acaramu." />
                <FeatureCard icon={<Images />} title="Galeri & Video" description="Bagikan momen bahagiamu." />
                <FeatureCard icon={<Users />} title="Nama Tamu" description="Sapa tamu undanganmu secara personal." />
                <FeatureCard icon={<Lock />} title="Access Control" description="Atur siapa saja yang bisa melihat undangan." />
            </div>
          </div>
        </section>

        {/* Design Showcase */}
        <section className="py-20">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold">Pilihan Desain</h2>
                <p className="mt-4 max-w-2xl mx-auto text-foreground/70">Desain yang elegan, modern, dan responsif di semua perangkat.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 mt-12">
                   <DesignCard name="Elegant" imageUrl={designImages.elegant?.imageUrl} imageHint={designImages.elegant?.imageHint} />
                   <DesignCard name="Rustic" imageUrl={designImages.rustic?.imageUrl} imageHint={designImages.rustic?.imageHint} />
                   <DesignCard name="Minimalist" imageUrl={designImages.minimal?.imageUrl} imageHint={designImages.minimal?.imageHint} />
                   <DesignCard name="Bohemian" imageUrl={designImages.boho?.imageUrl} imageHint={designImages.boho?.imageHint} />
                   <DesignCard name="Classic" imageUrl={designImages.classic?.imageUrl} imageHint={designImages.classic?.imageHint} />
                   <DesignCard name="Glamour" imageUrl={designImages.gatsby?.imageUrl} imageHint={designImages.gatsby?.imageHint} />
                </div>
                <Button variant="outline" className="mt-12">Lihat Semua Desain</Button>
            </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Mereka yang Mempercayai Kami</h2>
             <p className="mt-4 max-w-2xl mx-auto text-foreground/70">Kepuasan pelanggan adalah prioritas utama kami.</p>
            <div className="grid lg:grid-cols-3 gap-8 mt-12">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    {testimonialAvatar1 && <Image src={testimonialAvatar1.imageUrl} alt="Avatar" width={48} height={48} className="rounded-full" data-ai-hint={testimonialAvatar1.imageHint}/>}
                    <div>
                      <p className="font-semibold">Putri & Dimas</p>
                      <div className="flex text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
                    </div>
                  </div>
                  <p className="text-foreground/70 italic">"Sangat mudah digunakan, desainnya juga bagus-bagus. Recommended!"</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    {testimonialAvatar2 && <Image src={testimonialAvatar2.imageUrl} alt="Avatar" width={48} height={48} className="rounded-full" data-ai-hint={testimonialAvatar2.imageHint}/>}
                    <div>
                      <p className="font-semibold">Rian & Siska</p>
                      <div className="flex text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
                    </div>
                  </div>
                  <p className="text-foreground/70 italic">"Fitur lengkap, harga terjangkau. Tamu-tamu kami suka dengan undangannya."</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    {testimonialAvatar3 && <Image src={testimonialAvatar3.imageUrl} alt="Avatar" width={48} height={48} className="rounded-full" data-ai-hint={testimonialAvatar3.imageHint}/>}
                    <div>
                      <p className="font-semibold">Adi & Fitri</p>
                      <div className="flex text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
                    </div>
                  </div>
                  <p className="text-foreground/70 italic">"Adminnya responsif banget, dibantu sampai tuntas. Terima kasih Inveet.id!"</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Harga Undangan</h2>
            <p className="mt-4 max-w-2xl mx-auto text-foreground/70">Pilih paket yang paling sesuai dengan kebutuhan Anda. Bayar sekali untuk selamanya.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto items-end">
              <PriceCard title="Bronze" price="Rp 0" features={["1 Desain", "Informasi Mempelai", "Informasi Acara", "Countdown Timer", "Masa Aktif 3 Hari"]} />
              <PriceCard title="Diamond" price="Rp 125.000" features={["Semua Fitur Silver", "Buku Tamu & RSVP", "Galeri Foto & Video", "Nama Tamu Undangan", "Background Music", "Password Undangan", "Template Share WA"]} isPopular />
              <PriceCard title="Silver" price="Rp 79.000" features={["Semua Fitur Bronze", "Semua Desain", "Amplop Digital", "Penunjuk Lokasi", "Masa Aktif Selamanya"]} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center">Pertanyaan Umum</h2>
            <Accordion type="single" collapsible className="w-full mt-12">
              <AccordionItem value="item-1">
                <AccordionTrigger>Apakah Inveet.id gratis?</AccordionTrigger>
                <AccordionContent>Tentu, kami menyediakan paket Bronze yang bisa Anda gunakan secara gratis dengan fitur-fitur dasar. Anda bisa upgrade kapan saja.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Berapa lama masa aktif undangan?</AccordionTrigger>
                <AccordionContent>Untuk paket gratis, masa aktifnya adalah 3 hari. Untuk paket Silver dan Diamond, masa aktif undangan Anda adalah selamanya.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Apakah bisa custom desain?</AccordionTrigger>
                <AccordionContent>Saat ini kami belum melayani custom desain. Namun, kami menyediakan puluhan pilihan desain premium yang bisa Anda pilih.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Bagaimana proses pembayarannya?</AccordionTrigger>
                <AccordionContent>Kami mendukung pembayaran melalui transfer bank dan e-wallet (GoPay, OVO, Dana) untuk kemudahan Anda.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg text-white mb-4">Inveet.id</h3>
              <p className="text-gray-400">Solusi undangan pernikahan digital yang modern, elegan, dan ramah di kantong.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-4">Navigasi</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white">Fitur</Link></li>
                <li><Link href="#" className="hover:text-white">Harga</Link></li>
                <li><Link href="#" className="hover:text-white">Desain</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-4">Bantuan</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white">Kontak Kami</Link></li>
                <li><Link href="#" className="hover:text-white">FAQ</Link></li>
                <li><Link href="#" className="hover:text-white">Syarat & Ketentuan</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-4">Ikuti Kami</h3>
              <div className="flex gap-4">
                 <Link href="#" className="hover:text-white"><Icons.facebook /></Link>
                 <Link href="#" className="hover:text-white"><Icons.instagram /></Link>
                 <Link href="#" className="hover:text-white"><Icons.twitter /></Link>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
            <p>&copy; 2024 Inveet.id. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
