import { supabase } from '@/lib/supabase';
import ProductsTable from './ProductsTable';
import Link from 'next/link';

// Force dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
    const { data: products } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Products</h1>
                    <p className="text-gray-500 mt-1">Manage your product catalog and view ratings.</p>
                </div>
                <Link
                    href="/admin/products/new"
                    className="bg-[#13b6ec] hover:bg-[#10a5d6] text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-sm shadow-blue-100"
                >
                    <span className="material-symbols-outlined text-xl">add</span>
                    Add Product
                </Link>
            </div>

            <ProductsTable initialProducts={products || []} />
        </div>
    );
}
