
'use client';

import { useState, useEffect, useMemo } from 'react';
import { ElegantFloral } from '@/components/templates/elegant-floral';
import { RusticCharm } from '@/components/templates/rustic-charm';
import { ModernMinimalist } from '@/components/templates/modern-minimalist';

// In a real app, this data would be fetched from your database based on the slug
const invitationsData = {
    'nuna-rafi': {
        templateId: 'elegant-floral',
        couple: {
            groom: { name: "Rafi", parents: "Bapak Dolor & Ibu Sit", photo: "https://picsum.photos/seed/rafi/200/200", photoHint: "man portrait" },
            bride: { name: "Nuna", parents: "Bapak Lorem & Ibu Ipsum", photo: "https://picsum.photos/seed/nuna/200/200", photoHint: "woman portrait" }
        },
        event: {
            date: "Sabtu, 28 Desember 2024",
            targetDate: "2024-12-28T11:00:00",
            main: {
                name: "Resepsi Pernikahan",
                time: "Pukul 11:00 - Selesai",
                address: "Gedung Serbaguna, Jl. Kebahagiaan No. 123, Jakarta, Indonesia",
                mapImage: "https://picsum.photos/seed/map/800/200",
                mapImageHint: "city map",
            }
        },
        guest: "Tamu Undangan",
        guestBook: [
            { initial: "D", name: "Dias", message: "Selamat ya Nuna & Rafi! Semoga samawa." },
            { initial: "A", name: "Andi", message: "Congrats! Lancar sampai hari H." },
            { initial: "S", name: "Siti", message: "Barakallah, semoga menjadi keluarga yang sakinah, mawaddah, warahmah." },
            { initial: "B", name: "Budi", message: "Selamat menempuh hidup baru!" }
        ],
        giftImage: "https://picsum.photos/seed/envelope/100/100",
        giftImageHint: "wedding gift",
    },
    'adi-fitri': {
        templateId: 'rustic-charm',
        couple: {
            groom: { name: "Adi", parents: "Bapak Ahmad & Ibu Siti", photo: "https://picsum.photos/seed/adi/200/200", photoHint: "man portrait" },
            bride: { name: "Fitri", parents: "Bapak Budi & Ibu Wati", photo: "https://picsum.photos/seed/fitri/200/200", photoHint: "woman portrait" }
        },
        event: {
            date: "Minggu, 12 Januari 2025",
            targetDate: "2025-01-12T10:00:00",
            main: {
                name: "Akad & Resepsi",
                time: "Pukul 10:00 - 14:00",
                address: "The Grand Ballroom, Jl. Merdeka No. 45, Bandung, Indonesia",
                mapImage: "https://picsum.photos/seed/map-bandung/800/200",
                mapImageHint: "city map",
            }
        },
        guest: "Sahabat & Keluarga",
        guestBook: [
            { initial: "R", name: "Rina", message: "Selamat berbahagia, Adi & Fitri!" },
            { initial: "E", name: "Eko", message: "Semoga menjadi pasangan yang abadi. Selamat!" },
        ],
        giftImage: "https://picsum.photos/seed/gift-box/100/100",
        giftImageHint: "gift box",
    },
    'budi-sari': {
        templateId: 'modern-minimalist',
        couple: {
            groom: { name: "Budi", parents: "Bapak Joko & Ibu Ani", photo: "https://picsum.photos/seed/budi/200/200", photoHint: "man portrait" },
            bride: { name: "Sari", parents: "Bapak Eko & Ibu Wati", photo: "https://picsum.photos/seed/sari/200/200", photoHint: "woman portrait" }
        },
        event: {
            date: "Sabtu, 22 Februari 2025",
            targetDate: "2025-02-22T19:00:00",
            main: {
                name: "Wedding Celebration",
                time: "Pukul 19:00 - 22:00",
                address: "Skylight Lounge, Jl. Sudirman No. 1, Surabaya, Indonesia",
                mapImage: "https://picsum.photos/seed/map-surabaya/800/200",
                mapImageHint: "city map",
            }
        },
        guest: "Honorable Guest",
        guestBook: [],
        giftImage: "https://picsum.photos/seed/present/100/100",
        giftImageHint: "present"
    }
} as const;


// Template Map
const templates = {
    'elegant-floral': ElegantFloral,
    'rustic-charm': RusticCharm,
    'modern-minimalist': ModernMinimalist,
    // Add other templates here as you create them
};

export default function InvitationPage({ params }: { params: { slug: string } }) {
    const { slug } = params;

    const invitation = useMemo(() => {
        return invitationsData[slug as keyof typeof invitationsData] || invitationsData['nuna-rafi'];
    }, [slug]);

    const SelectedTemplate = templates[invitation.templateId as keyof typeof templates] || ElegantFloral;

    return <SelectedTemplate data={invitation} />;
}
