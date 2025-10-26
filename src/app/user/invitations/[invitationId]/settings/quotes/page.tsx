
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight } from "lucide-react";

export default function QuotesPage() {
  return (
    <form>
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan Quotes</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    <Label htmlFor="wedding_quotes">Quotes Undangan</Label>
                    <Textarea
                        id="wedding_quotes"
                        placeholder="Masukkan quotes terbaik Kamu..."
                        rows={8}
                        defaultValue="Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
                    />
                </div>
            </CardContent>
            <CardFooter>
                 <Button type="submit" className="w-full md:w-auto ml-auto">
                    Simpan
                    <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}
