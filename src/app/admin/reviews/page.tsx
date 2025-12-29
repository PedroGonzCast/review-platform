import { supabase } from '@/lib/supabase';
import ReviewsTable from './ReviewsTable';

export const dynamic = 'force-dynamic'; // Ensure we always fetch fresh data

export default async function ReviewsPage() {
    const { data: reviews, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching reviews", error);
    }

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Review Management</h1>
                    <p className="text-gray-500 text-sm">Manage, moderate, and reply to your customer feedback.</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white border border-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm hover:bg-gray-50">
                        <span className="material-symbols-outlined text-base">file_download</span>
                        Export CSV
                    </button>
                    <button className="bg-[#13b6ec] hover:bg-[#10a5d6] text-white font-medium py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
                        <span className="material-symbols-outlined text-base">add</span>
                        Request Reviews
                    </button>
                </div>
            </div>

            {/* Metrics Row (Simplified Replication) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Total Verified Reviews</div>
                        <div className="text-3xl font-bold text-gray-900">{reviews?.length || 0}</div>
                        <div className="text-green-600 text-xs font-bold mt-1 max-w-max flex items-center gap-0.5">
                            <span className="material-symbols-outlined text-[10px]">trending_up</span> +12% from last month
                        </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-blue-500">
                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Average Rating</div>
                        <div className="text-3xl font-bold text-gray-900">4.8</div>
                        <div className="flex items-center gap-0.5 mt-1 text-yellow-400">
                            {[1, 2, 3, 4, 5].map(s => <span key={s} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                        </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-yellow-500">
                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Pending Actions</div>
                        <div className="text-3xl font-bold text-gray-900">{reviews?.filter(r => r.status === 'pending').length || 0}</div>
                        <div className="text-[#13b6ec] text-xs font-bold mt-1 cursor-pointer hover:underline">
                            View pending reviews
                        </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-500">
                        <span className="material-symbols-outlined text-xl">assignment</span>
                    </div>
                </div>
            </div>

            {/* Review Table */}
            <ReviewsTable initialReviews={reviews || []} />

        </div>
    );
}
