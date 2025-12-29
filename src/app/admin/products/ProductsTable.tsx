'use client';

import { useState } from 'react';
import Link from 'next/link';
import { deleteProduct } from '../../actions';

interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    price: number;
    status: string;
    rating?: number; // Mocked or joined
    reviews_count?: number; // Mocked or joined
    image_url?: string;
    stock?: number;
}

interface ProductsTableProps {
    initialProducts: Product[];
}

export default function ProductsTable({ initialProducts }: ProductsTableProps) {
    const [products, setProducts] = useState(initialProducts);
    const [filterStatus, setFilterStatus] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(product => {
        const matchesStatus = filterStatus === 'All' || product.status.toLowerCase() === filterStatus.toLowerCase();
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.sku.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id);
                // Optimistic update
                setProducts(products.filter(p => p.id !== id));
            } catch (error) {
                alert('Failed to delete product');
            }
        }
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Filters Bar */}
            <div className="p-4 border-b border-gray-100 flex gap-4">
                <div className="relative flex-1">
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400">search</span>
                    <input
                        type="text"
                        placeholder="Search by product name, SKU, or category..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent text-sm text-gray-900 placeholder:text-gray-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-[#13b6ec] focus:border-[#13b6ec] block p-2.5"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="All">Status: All</option>
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                        <option value="archived">Archived</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold">
                            <th className="px-6 py-4 w-12">
                                <input type="checkbox" className="rounded border-gray-300 text-[#13b6ec] focus:ring-[#13b6ec]" />
                            </th>
                            <th className="px-6 py-4">Product</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Rating</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {filteredProducts.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <input type="checkbox" className="rounded border-gray-300 text-[#13b6ec] focus:ring-[#13b6ec]" />
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                                            {product.image_url ? (
                                                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover rounded-lg" />
                                            ) : (
                                                <span className="material-symbols-outlined text-xl">inventory_2</span>
                                            )}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900">{product.name}</div>
                                            <div className="text-xs text-gray-500">SKU: {product.sku}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600">{product.category || '-'}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1 font-medium text-gray-900">
                                        <span className="material-symbols-outlined text-yellow-400 text-lg fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        {product.rating || '0.0'}
                                        <span className="text-gray-400 font-normal ml-1">({product.reviews_count || 0})</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${product.status === 'active'
                                        ? 'bg-green-50 text-green-700 border-green-200'
                                        : product.status === 'archived'
                                            ? 'bg-red-50 text-red-700 border-red-200'
                                            : 'bg-gray-100 text-gray-700 border-gray-200'
                                        }`}>
                                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${product.status === 'active' ? 'bg-green-500' :
                                            product.status === 'archived' ? 'bg-red-500' : 'bg-gray-500'
                                            }`}></span>
                                        {(product.status || 'draft').charAt(0).toUpperCase() + (product.status || 'draft').slice(1)}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link
                                            href={`/admin/products/${product.id}`}
                                            className="p-2 text-gray-400 hover:text-[#13b6ec] transition-colors rounded-lg hover:bg-blue-50 inline-flex items-center justify-center"
                                        >
                                            <span className="material-symbols-outlined text-xl">edit</span>
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50"
                                        >
                                            <span className="material-symbols-outlined text-xl">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredProducts.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                    No products found matching your filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination (Static for now) */}
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                <span>Showing 1 to {filteredProducts.length} of {filteredProducts.length} results</span>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Next</button>
                </div>
            </div>
        </div>
    );
}
