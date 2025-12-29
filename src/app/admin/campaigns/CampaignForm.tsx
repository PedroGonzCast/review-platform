'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { createCampaign, updateCampaign } from '../../actions';
import { supabase } from '@/lib/supabase';

interface CampaignFormProps {
    campaign?: {
        id: string;
        name: string;
        status: string;
        goal: string | null;
        incentive: string | null;
        performance_total: number;
        performance_generated: number;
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
            {pending ? 'Saving...' : (isEdit ? 'Update Campaign' : 'Create Campaign')}
            {!pending && <span className="material-symbols-outlined text-sm">save</span>}
        </button>
    );
}

export default function CampaignForm({ campaign }: CampaignFormProps) {
    const isEdit = !!campaign;
    const action = isEdit ? updateCampaign.bind(null, campaign.id) : createCampaign;

    const [distribution, setDistribution] = useState('qr');

    const [selectedProducts, setSelectedProducts] = useState<any[]>([
        { id: '1', name: 'Espresso Roast Bean 1kg' },
        { id: '2', name: 'Signature Latte Series' }
    ]);

    // Search State
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value;
        setSearchTerm(term);

        if (term.length < 2) {
            setSearchResults([]);
            setShowResults(false);
            return;
        }

        setIsSearching(true);
        setShowResults(true);

        try {
            const { data } = await supabase
                .from('products')
                .select('id, name, sku, category, image_url')
                .or(`name.ilike.%${term}%,sku.ilike.%${term}%,category.ilike.%${term}%`)
                .limit(5);

            if (data) {
                setSearchResults(data.filter(p => !selectedProducts.some(sp => sp.id === p.id)));
            }
        } catch (error) {
            console.error('Error searching products:', error);
        } finally {
            setIsSearching(false);
        }
    };

    const addProduct = (product: any) => {
        setSelectedProducts(prev => [...prev, { id: product.id, name: product.name, image_url: product.image_url }]);
        setSearchTerm('');
        setSearchResults([]);
        setShowResults(false);
    };

    const removeProduct = (productId: string) => {
        setSelectedProducts(prev => prev.filter(p => p.id !== productId));
    };

    return (
        <div className="max-w-7xl mx-auto">
            <form action={action}>
                <div className="flex items-center justify-between mb-8">
                    {/* ... header ... */}
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <Link href="/admin/dashboard" className="hover:text-gray-900">Dashboard</Link>
                            <span>›</span>
                            <Link href="/admin/campaigns" className="hover:text-gray-900">Campaigns</Link>
                            <span>›</span>
                            <span>{isEdit ? 'Edit Campaign' : 'New Campaign'}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Campaign' : 'Create Campaign'}</h1>
                            {isEdit && (
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${(campaign.status || 'active') === 'active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-700 border-gray-200'
                                    }`}>
                                    {(campaign.status || 'active').toUpperCase()}
                                </span>
                            )}
                        </div>
                        <p className="text-gray-500 mt-1">Update your campaign strategy, QR distribution settings, and incentives.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/admin/campaigns" className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition">
                            Cancel
                        </Link>
                        <SubmitButton isEdit={isEdit} />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Form */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* 1. Campaign Details */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 overflow-hidden">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 rounded-full bg-blue-50 text-[#13b6ec] flex items-center justify-center font-bold text-sm">1</div>
                                <h2 className="font-bold text-gray-900 text-lg">Campaign Details</h2>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-1">
                                    <label className="block text-sm font-semibold text-gray-700">Campaign Name <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        name="name"
                                        defaultValue={campaign?.name}
                                        placeholder="e.g. Summer Body Lotion Launch"
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none transition text-gray-900 placeholder:text-gray-400"
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-sm font-semibold text-gray-700">Campaign Goal</label>
                                    <select
                                        name="goal"
                                        defaultValue={campaign?.goal || 'General Feedback'}
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none transition bg-white text-gray-900"
                                    >
                                        <option value="General Feedback">Overall Review Volume</option>
                                        <option value="Product Launch">Product Launch Support</option>
                                        <option value="Google Reviews">Google Maps Reviews</option>
                                    </select>
                                    <p className="text-xs text-gray-400">Currently optimizing for high volume of general feedback.</p>
                                </div>
                            </div>
                        </div>

                        {/* 2. Product Association */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 rounded-full bg-blue-50 text-[#13b6ec] flex items-center justify-center font-bold text-sm">2</div>
                                <h2 className="font-bold text-gray-900 text-lg">Product Association</h2>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-semibold text-gray-700">Linked Products</span>
                                    <button type="button" className="text-[#13b6ec] font-medium hover:underline">Manage Catalog</button>
                                </div>
                                <p className="text-xs text-gray-500">Select the products or services that this campaign's QR codes will be associated with.</p>

                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400">search</span>
                                    <input
                                        type="text"
                                        placeholder="Search products by name, SKU, or category..."
                                        className="w-full pl-10 pr-4 py-2 border-2 border-[#13b6ec] rounded-xl text-sm bg-white focus:outline-none focus:ring-0 placeholder:text-gray-400 text-gray-900"
                                        value={searchTerm}
                                        onChange={handleSearch}
                                        onFocus={() => { if (searchResults.length > 0) setShowResults(true); }}
                                        onBlur={() => setTimeout(() => setShowResults(false), 200)}
                                    />
                                    {isSearching && (
                                        <div className="absolute right-3 top-2.5">
                                            <div className="w-5 h-5 border-2 border-[#13b6ec] border-t-transparent rounded-full animate-spin"></div>
                                        </div>
                                    )}

                                    {/* Search Results Dropdown */}
                                    {showResults && searchResults.length > 0 && (
                                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                                            {searchResults.map((product) => (
                                                <button
                                                    key={product.id}
                                                    type="button"
                                                    onClick={() => addProduct(product)}
                                                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 border-b border-gray-50 last:border-0 transition-colors"
                                                >
                                                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                                                        {product.image_url ? (
                                                            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <span className="material-symbols-outlined text-gray-400">inventory_2</span>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-semibold text-gray-900">{product.name}</div>
                                                        <div className="text-xs text-gray-500 flex gap-2">
                                                            <span>SKU: {product.sku}</span>
                                                            {product.category && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span>{product.category}</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <span className="material-symbols-outlined ml-auto text-gray-300">add_circle</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                    {showResults && searchTerm.length >= 2 && searchResults.length === 0 && !isSearching && (
                                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-4 text-center text-sm text-gray-500">
                                            No products found matching "{searchTerm}"
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {selectedProducts.map((product) => (
                                            <span key={product.id} className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm hover:border-gray-300 transition cursor-default">
                                                <span className="material-symbols-outlined text-[20px] text-[#13b6ec]">inventory_2</span>
                                                {product.name}
                                                <button
                                                    type="button"
                                                    onClick={() => removeProduct(product.id)}
                                                    className="ml-1 text-gray-400 hover:text-red-500 flex items-center justify-center transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-[20px]">close</span>
                                                </button>
                                                <input type="hidden" name="products" value={product.id} />
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-[10px] text-gray-400 italic">
                                        {selectedProducts.length} products selected. Attribution is active.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input type="checkbox" id="global" className="w-4 h-4 rounded border-gray-300 text-[#13b6ec] focus:ring-[#13b6ec]" />
                                    <label htmlFor="global" className="text-sm text-gray-700">Apply globally to all products (Overrides selection)</label>
                                </div>
                            </div>
                        </div>

                        {/* 3. Distribution Method */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-50 text-[#13b6ec] flex items-center justify-center font-bold text-sm">3</div>
                                    <h2 className="font-bold text-gray-900 text-lg">Distribution Method</h2>
                                </div>
                                <span className="text-xs font-semibold text-[#13b6ec] bg-blue-50 px-2 py-1 rounded">QR Settings Active</span>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <button type="button" onClick={() => setDistribution('qr')} className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition ${distribution === 'qr' ? 'border-[#13b6ec] bg-blue-50/50 ring-1 ring-[#13b6ec]' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${distribution === 'qr' ? 'bg-[#13b6ec] text-white' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="material-symbols-outlined">qr_code_2</span>
                                    </div>
                                    <div className="text-center">
                                        <div className={`text-sm font-bold ${distribution === 'qr' ? 'text-[#13b6ec]' : 'text-gray-900'}`}>QR on Receipt</div>
                                        <div className="text-[10px] text-gray-400">Printed on bill</div>
                                    </div>
                                    {distribution === 'qr' && <span className="material-symbols-outlined text-[#13b6ec] absolute top-2 right-2 text-sm">check_circle</span>}
                                </button>
                                <button type="button" onClick={() => setDistribution('sms')} className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition ${distribution === 'sms' ? 'border-[#13b6ec] bg-blue-50/50 ring-1 ring-[#13b6ec]' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${distribution === 'sms' ? 'bg-[#13b6ec] text-white' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="material-symbols-outlined">sms</span>
                                    </div>
                                    <div className="text-center">
                                        <div className={`text-sm font-bold ${distribution === 'sms' ? 'text-[#13b6ec]' : 'text-gray-900'}`}>WhatsApp / SMS</div>
                                        <div className="text-[10px] text-gray-400">Direct message link</div>
                                    </div>
                                </button>
                                <button type="button" onClick={() => setDistribution('print')} className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition ${distribution === 'print' ? 'border-[#13b6ec] bg-blue-50/50 ring-1 ring-[#13b6ec]' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${distribution === 'print' ? 'bg-[#13b6ec] text-white' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className="material-symbols-outlined">print</span>
                                    </div>
                                    <div className="text-center">
                                        <div className={`text-sm font-bold ${distribution === 'print' ? 'text-[#13b6ec]' : 'text-gray-900'}`}>Printed Ticket</div>
                                        <div className="text-[10px] text-gray-400">Physical card</div>
                                    </div>
                                </button>
                            </div>

                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <h3 className="text-sm font-bold text-gray-900 mb-2">QR Code Assets</h3>
                                <p className="text-xs text-gray-500 mb-4">Download or generate QR codes for your receipts.</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-white p-3 rounded-lg border border-gray-200 flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
                                            <span className="material-symbols-outlined text-gray-400 text-2xl">qr_code</span>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">Standard QR</div>
                                            <div className="text-[10px] text-gray-500 max-w-[150px]">Single static QR code for standard placement.</div>
                                        </div>
                                    </div>
                                    <button type="button" className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 hover:border-[#13b6ec] transition group text-left">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-blue-50 text-[#13b6ec] rounded flex items-center justify-center">
                                                <span className="material-symbols-outlined text-2xl">dynamic_form</span>
                                            </div>
                                            <div>
                                                <div className="text-sm font-semibold text-gray-900 group-hover:text-[#13b6ec] transition">Generate Batch</div>
                                                <div className="text-[10px] text-gray-500">Create unique codes for tracking.</div>
                                            </div>
                                        </div>
                                        <span className="material-symbols-outlined text-gray-300 group-hover:text-[#13b6ec]">chevron_right</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* 4. Incentive Configuration */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-50 text-[#13b6ec] flex items-center justify-center font-bold text-sm">4</div>
                                    <h2 className="font-bold text-gray-900 text-lg">Incentive Configuration</h2>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-gray-900">Enable Reward</span>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" defaultChecked className="sr-only peer" />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#13b6ec]"></div>
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <div className="space-y-1">
                                    <label className="block text-sm font-semibold text-gray-700">Select Reward Type</label>
                                    <select
                                        name="incentive"
                                        defaultValue={campaign?.incentive || '10% Off Next Purchase Coupon'}
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none transition bg-white text-gray-900"
                                    >
                                        <option value="10% Off Next Purchase Coupon">10% Off Next Purchase Coupon</option>
                                        <option value="$5 Gift Card">$5 Gift Card</option>
                                        <option value="Free Shipping">Free Shipping</option>
                                        <option value="Loyalty Points">Loyalty Points (100pts)</option>
                                    </select>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs font-bold text-gray-400 uppercase">OR</span>
                                </div>
                                <button type="button" className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 font-medium hover:border-gray-400 hover:text-gray-700 transition flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined">add</span>
                                    Create New Reward Type
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* Right Column - Live Preview */}
                    <div className="space-y-6">
                        <div className="sticky top-8">
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="material-symbols-outlined text-gray-900 text-sm">visibility</span>
                                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Live Preview</h3>
                                </div>

                                <div className="border-[10px] border-gray-800 rounded-[2.5rem] overflow-hidden bg-white shadow-2xl relative mx-auto max-w-[300px] h-[600px] flex flex-col">
                                    {/* Notch */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-gray-800 rounded-b-xl z-10"></div>

                                    {/* Phone Screen Content (Mock of Landing) */}
                                    <div className="flex-1 overflow-y-auto bg-white flex flex-col">
                                        <div className="p-8 pb-4 flex flex-col items-center text-center mt-12 space-y-4">
                                            <div className="w-16 h-16 bg-blue-50 text-[#13b6ec] rounded-full flex items-center justify-center">
                                                <span className="material-symbols-outlined text-3xl">storefront</span>
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-gray-900">How did we do?</h4>
                                                <p className="text-sm text-gray-500 mt-2">Tell us about your experience to unlock a <span className="text-[#13b6ec] font-bold">10% OFF</span> coupon for your next visit!</p>
                                            </div>
                                        </div>

                                        <div className="px-6 py-2">
                                            <div className="flex justify-center gap-2 mb-6">
                                                {[1, 2, 3, 4, 5].map((i) => (
                                                    <span key={i} className="material-symbols-outlined text-gray-300 text-3xl hover:text-yellow-400 cursor-pointer">star</span>
                                                ))}
                                            </div>

                                            <button className="w-full bg-[#13b6ec] text-white py-3 rounded-lg font-bold shadow-md shadow-blue-500/20 text-sm">
                                                Submit Review
                                            </button>
                                            <div className="text-center mt-3">
                                                <button className="text-xs text-gray-400 underline">No thanks</button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 border-t border-gray-100 p-4 text-center text-[10px] text-gray-400">
                                        Preview of the landing page customers will see after scanning the QR code.
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-4 mt-6">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#13b6ec] shadow-sm flex-shrink-0">
                                    <span className="material-symbols-outlined">lightbulb</span>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#13b6ec]">Pro Tip</h4>
                                    <p className="text-xs text-blue-800 mt-1 leading-relaxed">
                                        Campaigns with incentives see a <span className="font-bold">35% higher conversion rate</span> than those without. Consider offering a small discount for maximum impact.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
