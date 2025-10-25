
'use client';

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const designTemplates = [
  { id: 'template-1', name: "Elegant Floral", image: "elegant-floral", imageHint: "elegant floral" },
  { id: 'template-2', name: "Modern Minimalist", image: "modern-minimalist", imageHint: "modern minimalist", isPremium: true },
  { id: 'template-3', name: "Rustic Charm", image: "rustic-charm", imageHint: "rustic charm" },
  { id: 'template-4', name: "Vintage Classic", image: "vintage-classic", imageHint: "vintage classic" },
  { id: 'template-5', name: "Bohemian Dream", image: "bohemian-dream", imageHint: "bohemian dream", isPremium: true },
  { id: 'template-6', name: "Tropical Paradise", image: "tropical-paradise", imageHint: "tropical paradise" },
];

export default function AdminTemplatesPage() {

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold font-headline">Manage Templates</h1>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Template
            </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {designTemplates.map((design) => {
            const placeholder = PlaceHolderImages.find(p => p.id === design.image);
            return (
              <Card key={design.id} className="overflow-hidden group">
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
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-4">{design.name}</h3>
                   <div className="flex gap-2">
                     <Button variant="outline" size="icon">
                        <Edit className="h-4 w-4" />
                     </Button>
                     <Button variant="destructive" size="icon">
                        <Trash2 className="h-4 w-4" />
                     </Button>
                   </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Add/Edit Template</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Input placeholder="Template Name" />
                <Textarea placeholder="Template Description" />
                <Input type="file" />
                <div className="flex items-center space-x-2">
                    <input type="checkbox" id="isPremium" />
                    <label htmlFor="isPremium">Premium Template</label>
                </div>
            </CardContent>
            <CardFooter>
                <Button>Save Template</Button>
            </CardFooter>
        </Card>
    </div>
  );
}
