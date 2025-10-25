
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Header } from "@/components/layout/Header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

const features = [
  { name: "Google Maps", diamond: true, silver: true },
  { name: "Amplop Digital", diamond: true, silver: true },
  { name: "Countdown Acara", diamond: true, silver: true },
  { name: "Custom Sub-Domain", diamond: true, silver: true },
  { name: "Buku Tamu", diamond: true, silver: false },
  { name: "Galeri Foto", diamond: true, silver: false },
  { name: "Undangan Dengan Nama Tamu", diamond: true, silver: false },
  { name: "Template share ke Whatsapp", diamond: true, silver: false },
  { name: "Background Music", diamond: true, silver: true },
];

const packages = [
  {
    name: "Diamond",
    price: "125 Ribu",
  },
  {
    name: "Silver",
    price: "79 Ribu",
  },
];

const FeatureCheck = ({ included }: { included: boolean }) => {
  return included ? (
    <CheckCircle2 className="h-5 w-5 text-green-500" />
  ) : (
    <XCircle className="h-5 w-5 text-destructive" />
  );
};

export default function UpgradePage() {
  return (
    <SidebarProvider>
        <AppSidebar />
        <div className="flex flex-col w-full">
            <Header />
            <SidebarInset>
                <div className="p-4 sm:p-6 lg:p-8">
                    <Card>
                        <CardHeader>
                        <CardTitle>Upgrade Paket Undangan</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead>Fitur</TableHead>
                                {packages.map((pkg) => (
                                    <TableHead key={pkg.name} className="text-center font-bold">{pkg.name.toUpperCase()}</TableHead>
                                ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {features.map((feature) => (
                                <TableRow key={feature.name}>
                                    <TableCell className="font-medium">{feature.name}</TableCell>
                                    <TableCell className="text-center flex justify-center">
                                    <FeatureCheck included={feature.diamond} />
                                    </TableCell>
                                    <TableCell className="text-center flex justify-center">
                                    <FeatureCheck included={feature.silver} />
                                    </TableCell>
                                </TableRow>
                                ))}
                                <TableRow>
                                    <TableCell className="font-medium">Masa Aktif</TableCell>
                                    <TableCell className="text-center font-semibold">Selamanya</TableCell>
                                    <TableCell className="text-center font-semibold">Selamanya</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">Harga</TableCell>
                                    {packages.map((pkg) => (
                                        <TableCell key={pkg.name} className="text-center font-semibold">{pkg.price}</TableCell>
                                    ))}
                                </TableRow>
                            </TableBody>
                            </Table>
                        </div>
                        </CardContent>
                        <CardFooter className="justify-end gap-4">
                            <div className="w-full text-center">
                            </div>
                             {packages.map((pkg) => (
                                <div key={pkg.name} className="w-full text-center">
                                     <Button>Pilih</Button>
                                </div>
                            ))}
                        </CardFooter>
                    </Card>
                </div>
            </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
