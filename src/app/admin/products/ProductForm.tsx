'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { createProduct, updateProduct } from '../../actions';

interface ProductFormProps {
    product?: {
        id: string;
        name: string;
        sku: string;
        category: string | null;
        price: number;
        status: string;
        description: string | null;
        image_url?: string | null;
        created_at?: string;
        updated_at?: string;
    };
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="px-6 py-2 bg-[#13b6ec] hover:bg-[#10a5d6] text-white font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
            {pending ? 'Saving...' : (isEdit ? 'Save Changes' : 'Save Product')}
            {!pending && <span className="material-symbols-outlined text-sm">save</span>}
        </button>
    );
}

export default function ProductForm({ product }: ProductFormProps) {
    const isEdit = !!product;
    const [imageUrl, setImageUrl] = useState(product?.image_url || '');
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true);

            if (!e.target.files || e.target.files.length === 0) {
                throw new Error('You must select an image to upload.');
            }

            const file = e.target.files[0];
            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('products')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            const { data } = supabase.storage.from('products').getPublicUrl(filePath);
            setImageUrl(data.publicUrl);
        } catch (error) {
            alert('Error uploading avatar!');
            console.log(error);
        } finally {
            setUploading(false);
        }
    };

    // We can use bind to pass the ID for update
    const action = isEdit ? updateProduct.bind(null, product.id) : createProduct;

    return (
        <div className="max-w-5xl mx-auto">
            <form action={action}>
                <input type="hidden" name="image_url" value={imageUrl} />
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <Link href="/admin/dashboard" className="hover:text-gray-900">Dashboard</Link>
                            <span>›</span>
                            <Link href="/admin/products" className="hover:text-gray-900">Products</Link>
                            <span>›</span>
                            <span>{isEdit ? 'Edit Product' : 'Add New'}</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Product Details' : 'Add New Product'}</h1>
                        <p className="text-gray-500 mt-1">{isEdit ? 'Update the information below to reflect the current state of your product.' : 'Enter product details to add a new item to your inventory.'}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/admin/products" className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition">
                            Cancel
                        </Link>
                        <SubmitButton isEdit={isEdit} />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* General Info Card */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-[#13b6ec]">feed</span>
                                <h2 className="font-bold text-gray-900">General Information</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="block text-sm font-semibold text-gray-700">Product Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        defaultValue={product?.name}
                                        placeholder="e.g. Enterprise CRM Plan"
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none transition text-gray-900 placeholder:text-gray-400"
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-sm font-semibold text-gray-700">SKU</label>
                                    <input
                                        type="text"
                                        name="sku"
                                        defaultValue={product?.sku}
                                        placeholder="e.g. SW-2023-001"
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none transition text-gray-900 placeholder:text-gray-400"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="block text-sm font-semibold text-gray-700">Category</label>
                                    <select
                                        name="category"
                                        defaultValue={product?.category || ''}
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none transition bg-white text-gray-900"
                                    >
                                        <option value="" disabled>Select a category</option>
                                        <option value="Software">Software</option>
                                        <option value="Service">Service</option>
                                        <option value="Physical Good">Physical Good</option>
                                        <option value="Digital Good">Digital Good</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-sm font-semibold text-gray-700">Price</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-gray-500">$</span>
                                        <input
                                            type="number"
                                            name="price"
                                            step="0.01"
                                            defaultValue={product?.price}
                                            placeholder="0.00"
                                            className="w-full pl-7 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none transition text-gray-900 placeholder:text-gray-400"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="block text-sm font-semibold text-gray-700">Description</label>
                                <div className="relative rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#13b6ec]">
                                    <div className="bg-gray-50 border-b border-gray-200 p-2 flex gap-2 text-gray-500">
                                        <button type="button" className="hover:text-gray-900"><span className="material-symbols-outlined text-lg">format_bold</span></button>
                                        <button type="button" className="hover:text-gray-900"><span className="material-symbols-outlined text-lg">format_italic</span></button>
                                        <button type="button" className="hover:text-gray-900"><span className="material-symbols-outlined text-lg">format_list_bulleted</span></button>
                                        <button type="button" className="hover:text-gray-900"><span className="material-symbols-outlined text-lg">link</span></button>
                                    </div>
                                    <textarea
                                        name="description"
                                        defaultValue={product?.description || ''}
                                        placeholder="Describe your product clearly. This text will appear on the product detail page."
                                        className="w-full h-32 p-4 outline-none resize-none text-gray-900 placeholder:text-gray-400"
                                    ></textarea>
                                </div>
                                <div className="text-right text-xs text-gray-400">0/500 characters</div>
                            </div>
                        </div>

                        {/* Visibility Card */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div>
                                <h3 className="font-bold text-gray-900">Product Visibility</h3>
                                <p className="text-sm text-gray-500">Control whether this product is visible to the public.</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" name="status" value="active" defaultChecked={product?.status === 'active'} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#13b6ec]"></div>
                                    <span className="ml-3 text-sm font-medium text-gray-900">Active</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">

                        {/* Media Card */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-[#13b6ec]">image</span>
                                <h2 className="font-bold text-gray-900">Product Media</h2>
                            </div>

                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition relative overflow-hidden">
                                {imageUrl ? (
                                    <div className="relative w-full h-48">
                                        <img
                                            src={imageUrl}
                                            alt="Product preview"
                                            className="w-full h-full object-contain rounded-lg"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setImageUrl('')}
                                            className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md text-gray-600 hover:text-red-500"
                                        >
                                            <span className="material-symbols-outlined text-sm">close</span>
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        {uploading ? (
                                            <div className="flex flex-col items-center">
                                                <div className="w-8 h-8 border-4 border-[#13b6ec] border-t-transparent rounded-full animate-spin mb-2"></div>
                                                <p className="text-sm text-gray-500">Uploading...</p>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="w-10 h-10 bg-blue-50 text-[#13b6ec] rounded-full flex items-center justify-center mb-3">
                                                    <span className="material-symbols-outlined">cloud_upload</span>
                                                </div>
                                                <p className="text-sm">
                                                    <label htmlFor="upload-image" className="text-[#13b6ec] font-semibold cursor-pointer hover:underline">
                                                        Click to upload
                                                    </label>
                                                    <span className="mx-1">or drag and drop</span>
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG or GIF (max. 800x800px)</p>
                                                <input
                                                    type="file"
                                                    id="upload-image"
                                                    accept="image/*"
                                                    onChange={handleUpload}
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                />
                                                {/* Re-implement input properly since style=none hides it from label click in some browsers if inside? No, label for works. */}
                                            </>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Metadata Card */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-gray-400 text-sm">info</span>
                                <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Metadata</h2>
                            </div>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Created</span>
                                    <span className="text-gray-900 font-medium">{product?.created_at ? new Date(product.created_at).toLocaleDateString() : 'Now'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Last Updated</span>
                                    <span className="text-gray-900 font-medium">{product?.updated_at ? 'Just now' : 'Never'}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-500">Created By</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center text-[10px] text-orange-600 font-bold">JD</div>
                                        <span className="text-gray-900 font-medium">Jane Doe</span>
                                    </div>
                                </div>
                            </div>

                            {isEdit && (
                                <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                                    <button type="button" className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center justify-center gap-2 w-full">
                                        <span className="material-symbols-outlined text-lg">delete</span>
                                        Delete Product
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </form>
        </div>
    );
}
