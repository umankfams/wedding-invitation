
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, FileUp } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const guests = [
    { id: 'gst-001', name: 'Bapak Adi & Istri', group: 'Teman Kantor', phone: '081234567890' },
    { id: 'gst-002', name: 'Ibu Nata & Suami', group: 'Warga Perumahan', phone: '082345678901' },
    { id: 'gst-003', name: 'Ibu Mitha Sekeluarga', group: 'Teman SMA', phone: '083456789012' },
    { id: 'gst-004', name: 'John Doe', group: 'Teman Kuliah', phone: '084567890123' },
];

export default function GuestListPage() {
  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold font-headline">Daftar Tamu</h1>
            <div className="flex gap-2">
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Tambah Tamu
                </Button>
                <Button variant="outline">
                    <FileUp className="mr-2 h-4 w-4" />
                    Import from Excel/CSV
                </Button>
            </div>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Semua Tamu</CardTitle>
                <CardDescription>Daftar semua tamu yang diundang ke acara Anda.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nama</TableHead>
                            <TableHead>Grup</TableHead>
                            <TableHead>Nomor Telepon</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {guests.map(guest => (
                            <TableRow key={guest.id}>
                                <TableCell className="font-medium">{guest.name}</TableCell>
                                <TableCell>
                                    <Badge variant="outline">{guest.group}</Badge>
                                </TableCell>
                                <TableCell>{guest.phone}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Buka menu</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                            <DropdownMenuItem>Ubah Tamu</DropdownMenuItem>
                                            <DropdownMenuItem>Salin Link</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Hapus</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            <CardFooter>
                <div className="text-xs text-muted-foreground">
                    Menampilkan <strong>{guests.length}</strong> dari <strong>{guests.length}</strong> tamu.
                </div>
            </CardFooter>
        </Card>
    </div>
  );
}
