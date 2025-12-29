import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import ProductForm from '../ProductForm';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: PageProps) {
    const { id } = await params;
    const { data: product } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

    if (!product) {
        notFound();
    }

    return <ProductForm product={product} />;
}
