import React, { useState, useEffect } from 'react';
import { getReviews, updateReviewStatus } from '@/lib/api';

type Review = {
    id: string;
    rating: number;
    comment: string;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    customer_email: string;
};

export default function ReviewsPage() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    const fetchReviews = async () => {
        setLoading(true);
        try {
            const data = await getReviews(filter);
            setReviews(data as Review[]);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, [filter]);

    const handleStatusUpdate = async (id: string, status: 'approved' | 'rejected') => {
        try {
            await updateReviewStatus(id, status);
            fetchReviews(); // Refresh list
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in-up">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Reviews</h1>
                    <p className="text-gray-500 text-sm">Manage and moderate customer feedback.</p>
                </div>
                <div className="flex bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
                    {['all', 'pending', 'approved', 'rejected'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${filter === status
                                ? 'bg-[#13b6ec] text-white shadow-sm'
                                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 flex justify-center">
                        <div className="w-8 h-8 border-4 border-gray-200 border-t-[#13b6ec] rounded-full animate-spin"></div>
                    </div>
                ) : reviews.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                        No reviews found for this filter.
                    </div>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Author</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Rating</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-1/3">Comment</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {reviews.map((review) => (
                                <tr key={review.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                                        {new Date(review.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                        {review.customer_email || 'Anonymous'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex text-[#ffb400]">
                                            {[...Array(5)].map((_, i) => (
                                                <span key={i} className={`material-symbols-outlined text-base ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                                                    star
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 line-clamp-2">
                                        {review.comment}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                            ${review.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                review.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'}`}>
                                            {review.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        {review.status === 'pending' && (
                                            <>
                                                <button
                                                    onClick={() => handleStatusUpdate(review.id, 'approved')}
                                                    className="text-green-600 hover:text-green-900 text-sm font-medium"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleStatusUpdate(review.id, 'rejected')}
                                                    className="text-red-600 hover:text-red-900 text-sm font-medium"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {review.status !== 'pending' && (
                                            <button
                                                onClick={() => handleStatusUpdate(review.id, review.status === 'approved' ? 'rejected' : 'approved')}
                                                className="text-gray-400 hover:text-gray-600 text-sm"
                                            >
                                                {review.status === 'approved' ? 'Reject' : 'Approve'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
