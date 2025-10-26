
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight } from "lucide-react";

export default function ProkesPage() {
  return (
    <form>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Pengaturan Informasi Prokes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <h6 className="font-semibold">Tampilkan Informasi</h6>
                            <p className="text-sm text-muted-foreground">
                                Menampilkan informasi prokes ke tamu undangan
                            </p>
                        </div>
                        <Switch id="show_covid_protocol" defaultChecked />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="information_title">Judul Informasi</Label>
                        <Input id="information_title" placeholder="Judul informasi..." />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="covid_protocol_text">Isi Informasi</Label>
                        <Textarea
                            id="covid_protocol_text"
                            placeholder="Masukkan informasi sesuai dengan keinginan Kamu..."
                            rows={8}
                        />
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
