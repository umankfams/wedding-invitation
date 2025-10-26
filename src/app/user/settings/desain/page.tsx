

'use client';

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check } from "lucide-react";

type Design = {
  id: string;
  name: string;
  image: string;
  imageHint: string;
  isPremium?: boolean;
};

const designTemplates: Design[] = [
  { id: 'template-1', name: "Elegant Floral", image: "elegant-floral", imageHint: "elegant floral" },
  { id: 'template-2', name: "Modern Minimalist", image: "modern-minimalist", imageHint: "modern minimalist", isPremium: true },
  { id: 'template-3', name: "Rustic Charm", image: "rustic-charm", imageHint: "rustic charm" },
  { id: 'template-4', name: "Vintage Classic", image: "vintage-classic", imageHint: "vintage classic" },
  { id: 'template-5', name: "Bohemian Dream", image: "bohemian-dream", imageHint: "bohemian dream", isPremium: true },
  { id: 'template-6', name: "Tropical Paradise", image: "tropical-paradise", imageHint: "tropical paradise" },
  { id: 'template-7', name: "Art Deco", image: "art-deco", imageHint: "art deco" },
  { id: 'template-8', name: "Nautical Navy", image: "nautical-navy", imageHint: "nautical navy" },
  { id: 'template-9', name: "Garden Party", image: "garden-party", imageHint: "garden party", isPremium: true },
  { id: 'template-10', name: "Fairytale Romance", image: "fairytale-romance", imageHint: "fairytale romance" },
  { id: 'template-11', name: "Urban Chic", image: "urban-chic", imageHint: "urban chic" },
  { id: 'template-12', name: "Gatsby Glamour", image: "gatsby-glamour", imageHint: "gatsby glamour", isPremium: true },
];

const ITEMS_PER_PAGE = 6;

export default function DesainPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDesign, setSelectedDesign] = useState('template-1');

  const totalPages = Math.ceil(designTemplates.length / ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const currentDesigns = designTemplates.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <Card>
      <CardContent className="pt-6">
        <h2 className="text-2xl font-bold mb-4">Pilih Desain Undangan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {currentDesigns.map((design) => {
            const placeholder = PlaceHolderImages.find(p => p.id === design.image);
            const isSelected = selectedDesign === design.id;
            return (
              <Card key={design.id} className={`overflow-hidden relative ${isSelected ? 'ring-2 ring-primary' : ''}`}>
                <div className="relative">
                  {placeholder && (
                    <Image
                      src={placeholder.imageUrl}
                      alt={design.name}
                      width={400}
                      height={250}
                      className="w-full h-auto object-cover"
                      data-ai-hint={placeholder.imageHint}
                    />
                  )}
                  {design.isPremium && <Badge className="absolute top-2 right-2" variant="destructive">Premium</Badge>}
                   {isSelected && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Check className="h-12 w-12 text-white" />
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{design.name}</h3>
                  <Button 
                    className="w-full" 
                    onClick={() => setSelectedDesign(design.id)}
                    variant={isSelected ? "secondary" : "default"}
                    disabled={isSelected}
                  >
                    {isSelected ? 'Terpilih' : 'Pilih Desain'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); handlePageChange(Math.max(1, currentPage - 1))}} />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <PaginationItem key={page}>
                <PaginationLink href="#" onClick={(e) => { e.preventDefault(); handlePageChange(page)}} isActive={currentPage === page}>
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            {totalPages > 5 && <PaginationItem><PaginationEllipsis /></PaginationItem>}
            <PaginationItem>
              <PaginationNext href="#" onClick={(e) => { e.preventDefault(); handlePageChange(Math.min(totalPages, currentPage + 1))}} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardContent>
    </Card>
  );
}
