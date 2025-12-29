import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import CampaignForm from '../CampaignForm';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditCampaignPage({ params }: PageProps) {
    const { id } = await params;

    const { data: campaign } = await supabase
        .from('campaigns')
        .select('*')
        .eq('id', id)
        .single();

    if (!campaign) {
        return notFound();
    }

    return <CampaignForm campaign={campaign} />;
}
