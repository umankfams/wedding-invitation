
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

const iconStyles = [
    { id: 'style1', icon: <Icons.whatsapp className="w-8 h-8" /> },
    { id: 'style2', icon: <Icons.whatsapp className="w-8 h-8" style={{ borderRadius: '20%' }} /> },
    { id: 'style3', icon: <Icons.whatsapp className="w-8 h-8" style={{ transform: 'rotate(15deg)' }} /> },
    { id: 'style4', icon: <Icons.whatsapp className="w-8 h-8 opacity-75" /> },
    { id: 'style5', icon: <Icons.whatsapp className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" /> },
];

const colorOptions = [
    { id: 'green', color: 'bg-green-500' },
    { id: 'blue', color: 'bg-blue-500' },
    { id: 'red', color: 'bg-red-500' },
    { id: 'purple', color: 'bg-purple-500' },
    { id: 'black', color: 'bg-gray-900' },
];

export default function ThumbnailWhatsappPage() {
    const [selectedIcon, setSelectedIcon] = useState(iconStyles[0]);
    const [selectedColor, setSelectedColor] = useState(colorOptions[0]);

  return (
    <form>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Pengaturan Tombol Chat Whatsapp</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Pilih Model Ikon</h3>
                        <div className="flex gap-4">
                            {iconStyles.map((style) => (
                                <button
                                    key={style.id}
                                    type="button"
                                    onClick={() => setSelectedIcon(style)}
                                    className={cn(
                                        "p-4 rounded-lg border-2 flex items-center justify-center transition-colors",
                                        selectedIcon.id === style.id ? "border-primary bg-primary/10" : "border-border hover:bg-accent"
                                    )}
                                >
                                    {style.icon}
                                </button>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-semibold mb-4">Pilih Warna Tombol</h3>
                        <div className="flex gap-4">
                            {colorOptions.map((option) => (
                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => setSelectedColor(option)}
                                    className={cn(
                                        "w-10 h-10 rounded-full border-2",
                                        option.color,
                                        selectedColor.id === option.id ? "border-primary ring-2 ring-primary ring-offset-2" : "border-transparent"
                                    )}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Live Preview</h3>
                        <div className="p-8 bg-muted rounded-lg flex items-center justify-center">
                             <div className={cn("rounded-full w-16 h-16 shadow-lg flex items-center justify-center text-white", selectedColor.color)}>
                                {selectedIcon.icon}
                            </div>
                        </div>
                    </div>

                </CardContent>
            </Card>

            <Card>
                <CardFooter>
                    <Button type="submit" className="w-full md:w-auto ml-auto">
                        Simpan
                        <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </div>
    </form>
  );
}
