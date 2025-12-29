'use client';

import { useState } from 'react';

export default function ReviewsTable({ initialReviews }: { initialReviews: any[] }) {
    const [filter, setFilter] = useState('All');
    const [reviews, setReviews] = useState(initialReviews);

    // Simple client-side filtering logic for the demo
    const filteredReviews = reviews.filter(r => {
        if (filter === 'All') return true;
        return r.status.toLowerCase() === filter.toLowerCase();
    });

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Table Toolbar */}
            <div className="p-4 border-b border-gray-100 flex flex-wrap gap-4 justify-between items-center">
                <div className="relative w-full max-w-sm">
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400">search</span>
                    <input
                        type="text"
                        placeholder="Search by customer, order ID, or keyword..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#13b6ec] outline-none text-gray-900 placeholder:text-gray-400"
                    />
                </div>

                <div className="flex gap-2">
                    <select
                        className="bg-white border border-gray-200 text-gray-900 text-sm font-medium py-2 pl-3 pr-8 rounded-lg outline-none focus:border-[#13b6ec]"
                    >
                        <option>Product: All</option>
                    </select>
                    <select
                        className="bg-white border border-gray-200 text-gray-900 text-sm font-medium py-2 pl-3 pr-8 rounded-lg outline-none focus:border-[#13b6ec]"
                        onChange={(e) => setFilter(e.target.value)}
                        value={filter}
                    >
                        <option value="All">Status: All</option>
                        <option value="pending">Status: Pending</option>
                        <option value="approved">Status: Published</option>
                        <option value="rejected">Status: Hidden</option>
                    </select>
                </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <div className="col-span-3">Customer</div>
                <div className="col-span-3">Product</div>
                <div className="col-span-4">Review</div>
                <div className="col-span-1">Status</div>
                <div className="col-span-1 text-right">Actions</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-100">
                {filteredReviews.length === 0 ? (
                    <div className="p-8 text-center text-gray-400 text-sm">No reviews found.</div>
                ) : filteredReviews.map((review) => (
                    <div key={review.id} className="grid grid-cols-12 gap-4 px-6 py-6 hover:bg-slate-50 transition-colors">

                        {/* Customer */}
                        <div className="col-span-3 flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold shrink-0">
                                {review.customer_email ? review.customer_email[0].toUpperCase() : 'A'}
                            </div>
                            <div>
                                <div className="font-bold text-gray-900 text-sm">{review.customer_email || 'Anonymous'}</div>
                                <div className="text-[10px] text-gray-400 font-medium flex items-center gap-1 mt-0.5">
                                    Verified Buyer • {new Date(review.created_at).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        {/* Product */}
                        <div className="col-span-3">
                            <div className="font-bold text-gray-900 text-sm">SaaS Analytics Pro</div>
                            <div className="text-[10px] text-gray-500 mt-0.5">Model: WE-2024</div>
                        </div>

                        {/* Review */}
                        <div className="col-span-4">
                            <div className="flex gap-0.5 mb-1">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <span key={star} className={`material-symbols-outlined text-sm ${star <= review.rating ? 'text-[#ffb400]' : 'text-gray-200'}`} style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                ))}
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                                {review.comment}
                            </p>
                        </div>

                        {/* Status */}
                        <div className="col-span-1 flex items-start">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1
                    ${review.status === 'pending' ? 'bg-yellow-50 text-yellow-600' : ''}
                    ${review.status === 'approved' ? 'bg-green-50 text-green-600' : ''}
                    ${review.status === 'rejected' ? 'bg-gray-100 text-gray-500' : ''}
                 `}>
                                <div className={`w-1.5 h-1.5 rounded-full ${review.status === 'pending' ? 'bg-yellow-400' :
                                    review.status === 'approved' ? 'bg-green-400' : 'bg-gray-400'
                                    }`}></div>
                                {review.status === 'approved' ? 'Published' :
                                    review.status === 'rejected' ? 'Hidden' : 'Pending'}
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="col-span-1 flex justify-end relative">
                            <button className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors">
                                <span className="material-symbols-outlined">more_horiz</span>
                            </button>
                            {/* Dropdown would go here in full implementation */}
                        </div>

                    </div>
                ))}
            </div>

            {/* Pagination Footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <div>Showing 1 to {filteredReviews.length} of {initialReviews.length} results</div>
                <div className="flex gap-2">
                    <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">Previous</button>
                    <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">Next</button>
                </div>
            </div>
        </div>
    );
}
