
'use client';

import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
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
      <CardHeader>
        <CardTitle>Pilih Desain Undangan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-[500px] overflow-y-auto pr-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {designTemplates.map((design) => {
              const placeholder = PlaceHolderImages.find(p => p.id === design.image);
              const isSelected = selectedDesign === design.id;
              return (
                <label key={design.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="selected_theme"
                    value={design.id}
                    className="sr-only" // card-input-element
                    checked={isSelected}
                    onChange={() => setSelectedDesign(design.id)}
                  />
                  <Card className={`overflow-hidden transition-all ${isSelected ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}>
                    <div className="p-2">
                      {placeholder && (
                        <Image
                          src={placeholder.imageUrl}
                          alt={design.name}
                          width={400}
                          height={250}
                          className="w-full h-auto object-cover rounded"
                          data-ai-hint={placeholder.imageHint}
                        />
                      )}
                      {design.isPremium && <Badge className="absolute top-4 right-4" variant="destructive">Premium</Badge>}
                    </div>
                    <CardFooter className="pt-2 text-center flex-col">
                      <h4 className="mb-1 font-bold">{design.name}</h4>
                    </CardFooter>
                  </Card>
                </label>
              );
            })}
          </div>
        </div>
      </CardContent>
       <CardFooter>
         <Button className="w-full">Simpan Desain</Button>
      </CardFooter>
    </Card>
  );
}
