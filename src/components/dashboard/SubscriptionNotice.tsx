import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';

export function SubscriptionNotice() {
    return (
        <div className="mb-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg shadow-lg text-white p-6">
            <h4 className="mb-2 text-xl font-bold font-headline">Masa Aktif Undangan</h4>
            <p className="mb-4">
                <strong>Hai mempelai,</strong> masa aktif undangan pernikahan gratis Kamu sebentar lagi mau habis nih. Upgrade paket undangan Kamu yuk agar masa aktifnya menjadi selamanya serta mengaktifkan fitur premium lainnya. Mulai dari <strong>79 Ribu</strong> aja 😉
            </p>
            <p className="mb-4">
                <strong>Waktu Tersisa :</strong> 1 hari dari sekarang
            </p>
            <Button asChild variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                <Link href="#">
                    <Icons.upgrade className="mr-2" />
                    Upgrade Paket
                </Link>
            </Button>
        </div>
    );
}
