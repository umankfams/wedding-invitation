
'use client';

import { useMemo } from 'react';
import { ElegantFloral } from '@/components/templates/elegant-floral';
import { RusticCharm } from '@/components/templates/rustic-charm';
import { ModernMinimalist } from '@/components/templates/modern-minimalist';

// In a real app, this data would be fetched from your database based on the slug
import nunaRafiData from '@/data/nuna-rafi.json';
import adiFitriData from '@/data/adi-fitri.json';
import budiSariData from '@/data/budi-sari.json';


const invitationsData = {
    'nuna-rafi': nunaRafiData,
    'adi-fitri': adiFitriData,
    'budi-sari': budiSariData,
} as const;


// Template Map
const templates = {
    'elegant-floral': ElegantFloral,
    'rustic-charm': RusticCharm,
    'modern-minimalist': ModernMinimalist,
    // Add other templates here as you create them
};


export function InvitationTemplate({ slug }: { slug: string }) {

    const invitation = useMemo(() => {
        return invitationsData[slug as keyof typeof invitationsData] || invitationsData['nuna-rafi'];
    }, [slug]);

    const SelectedTemplate = templates[invitation.templateId as keyof typeof templates] || ElegantFloral;

    return <SelectedTemplate data={invitation} />;
}
