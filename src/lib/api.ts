import { supabase } from '@/lib/supabase';

export async function submitReview(data: { rating: number; comment: string; email: string }) {
    const { rating, comment, email } = data;

    if (!rating || !comment) {
        throw new Error('Missing fields');
    }

    const { error } = await supabase.from('reviews').insert({
        rating,
        comment,
        customer_email: email || 'anonymous@example.com',
        status: 'pending'
    });

    if (error) {
        console.error('Error submitting review:', error);
        throw new Error('Failed to submit review');
    }
}

export async function createProduct(data: any) {
    const { error } = await supabase.from('products').insert(data);

    if (error) {
        console.error('Error creating product:', error);
        throw new Error('Failed to create product');
    }
}

export async function updateProduct(id: string, data: any) {
    const { error } = await supabase.from('products').update({
        ...data,
        updated_at: new Date().toISOString(),
    }).eq('id', id);

    if (error) {
        console.error('Error updating product:', error);
        throw new Error('Failed to update product');
    }
}

export async function deleteProduct(id: string) {
    const { error } = await supabase.from('products').delete().eq('id', id);

    if (error) {
        console.error('Error deleting product:', error);
        throw new Error('Failed to delete product');
    }
}

export async function createCampaign(data: any) {
    const { error } = await supabase.from('campaigns').insert({
        ...data,
        performance_total: 100, // Default mock goal
        performance_generated: 0
    });

    if (error) {
        console.error('Error creating campaign:', error);
        throw new Error('Failed to create campaign');
    }
}

export async function updateCampaign(id: string, data: any) {
    const { error } = await supabase.from('campaigns').update({
        ...data,
        updated_at: new Date().toISOString(),
    }).eq('id', id);

    if (error) {
        console.error('Error updating campaign:', error);
        throw new Error('Failed to update campaign');
    }
}
