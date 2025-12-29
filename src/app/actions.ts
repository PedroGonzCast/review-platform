'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function submitReview(formData: FormData) {
    const rating = parseInt(formData.get('rating') as string);
    const comment = formData.get('comment') as string;
    const email = formData.get('email') as string;

    if (!rating || !comment) {
        // In a real app, handle error properly
        throw new Error('Missing fields');
    }

    // Insert into Supabase
    const { error } = await supabase.from('reviews').insert({
        rating,
        comment,
        customer_email: email || 'anonymous@example.com', // Fallback if no email provided/mocked
        status: 'pending' // Default status
    });

    if (error) {
        console.error('Error submitting review:', error);
        throw new Error('Failed to submit review');
    }

    // Generate a coupon code (mock logic or real DB insert if needed)
    // For now, we assume the success page fetches or displays a static/generated coupon.
    // We could also create a coupon here and pass the code.

    // Revalidate admin pages
    revalidatePath('/admin/reviews');
    revalidatePath('/admin/dashboard');

    redirect('/success');
}

export async function createProduct(formData: FormData) {
    const name = formData.get('name') as string;
    const sku = formData.get('sku') as string;
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string) || 0;
    const status = formData.get('status') as string || 'draft';
    const imageUrl = formData.get('image_url') as string;

    const { error } = await supabase.from('products').insert({
        name,
        sku,
        category,
        description,
        price,
        status,
        image_url: imageUrl,
    });

    if (error) {
        console.error('Error creating product:', error);
        throw new Error('Failed to create product');
    }

    revalidatePath('/admin/products');
    redirect('/admin/products');
}

export async function updateProduct(id: string, formData: FormData) {
    const name = formData.get('name') as string;
    const sku = formData.get('sku') as string;
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string) || 0;
    const status = formData.get('status') as string || 'draft';
    const imageUrl = formData.get('image_url') as string;

    const { error } = await supabase.from('products').update({
        name,
        sku,
        category,
        description,
        price,
        status,
        image_url: imageUrl,
        updated_at: new Date().toISOString(),
    }).eq('id', id);

    if (error) {
        console.error('Error updating product:', error);
        throw new Error('Failed to update product');
    }

    revalidatePath('/admin/products');
    revalidatePath(`/admin/products/${id}`);
    redirect('/admin/products');
}

export async function deleteProduct(id: string) {
    const { error } = await supabase.from('products').delete().eq('id', id);

    if (error) {
        console.error('Error deleting product:', error);
        throw new Error('Failed to delete product');
    }

    revalidatePath('/admin/products');
}

export async function createCampaign(formData: FormData) {
    const name = formData.get('name') as string;
    const goal = formData.get('goal') as string;
    const incentive = formData.get('incentive') as string;
    const status = formData.get('status') as string || 'active';
    // const products = formData.getAll('products'); // TODO: Logic for campaign_products

    const { error } = await supabase.from('campaigns').insert({
        name,
        goal,
        incentive,
        status,
        performance_total: 100, // Default mock goal
        performance_generated: 0
    });

    if (error) {
        console.error('Error creating campaign:', error);
        throw new Error('Failed to create campaign');
    }

    revalidatePath('/admin/campaigns');
    redirect('/admin/campaigns');
}

export async function updateCampaign(id: string, formData: FormData) {
    const name = formData.get('name') as string;
    const goal = formData.get('goal') as string;
    const incentive = formData.get('incentive') as string;
    const status = formData.get('status') as string;

    const { error } = await supabase.from('campaigns').update({
        name,
        goal,
        incentive,
        status,
        updated_at: new Date().toISOString(),
    }).eq('id', id);

    if (error) {
        console.error('Error updating campaign:', error);
        throw new Error('Failed to update campaign');
    }

    revalidatePath('/admin/campaigns');
    revalidatePath(`/admin/campaigns/${id}`);
    redirect('/admin/campaigns');
}
