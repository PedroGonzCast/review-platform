import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

function MetricCard({ title, value, trend, trendUp, icon, iconColor }: any) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 ${iconColor} rounded-xl flex items-center justify-center`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                </div>
                <div className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-0.5 ${trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    <span className="material-symbols-outlined text-[10px]">{trendUp ? 'trending_up' : 'trending_down'}</span>
                    {trend} vs last month
                </div>
            </div>
            <div className="text-gray-500 text-sm font-medium mb-1">{title}</div>
            <div className="text-3xl font-bold text-gray-900">{value}</div>
        </div>
    )
}

function SectionCard({ title, action, children }: any) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900">{title}</h3>
                <button className="text-[#13b6ec] text-sm font-bold hover:underline">{action}</button>
            </div>
            <div className="space-y-4">
                {children}
            </div>
        </div>
    )
}

function ProductItem({ name, meta, rating, isBad, imageColor }: any) {
    return (
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 ${imageColor} rounded-lg shadow-sm flex items-center justify-center`}>
                <span className="material-symbols-outlined text-white opacity-50">inventory_2</span>
            </div>
            <div className="flex-1">
                <h4 className="font-bold text-gray-900 text-sm leading-tight">{name}</h4>
                <p className="text-[10px] text-gray-500 mt-0.5">{meta}</p>
            </div>
            <div className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 ${isBad ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                {rating}
            </div>
        </div>
    )
}

export default function DashboardPage() {
    const [metrics, setMetrics] = useState({ totalReviews: 0, avgRating: '0.0' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMetrics() {
            try {
                const { count: totalReviews } = await supabase.from('reviews').select('*', { count: 'exact', head: true });
                const { data: ratings } = await supabase.from('reviews').select('rating');
                const avgRating = ratings?.length
                    ? (ratings.reduce((acc, curr) => acc + curr.rating, 0) / ratings.length).toFixed(1)
                    : '0.0';
                setMetrics({ totalReviews: totalReviews || 0, avgRating });
            } catch (error) {
                console.error("Failed to fetch metrics", error);
            } finally {
                setLoading(false);
            }
        }
        fetchMetrics();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-gray-200 border-t-[#13b6ec] rounded-full animate-spin"></div>
            </div>
        );
    }

    const { totalReviews, avgRating } = metrics;

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in-up">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
                    <p className="text-gray-500 text-sm">Here's what's happening with your store today.</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white border border-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm hover:bg-gray-50">
                        <span className="material-symbols-outlined text-base">calendar_today</span>
                        Last 30 Days
                        <span className="material-symbols-outlined text-base text-gray-400">expand_more</span>
                    </button>
                    <button className="bg-[#13b6ec] hover:bg-[#10a5d6] text-white font-medium py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
                        <span className="material-symbols-outlined text-base">download</span>
                        Export Report
                    </button>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Total Reviews"
                    value={totalReviews}
                    trend="+12%"
                    trendUp={true}
                    icon="chat_bubble"
                    iconColor="bg-blue-100 text-blue-600"
                />
                <MetricCard
                    title="Average Rating"
                    value={avgRating}
                    trend="+0.2"
                    trendUp={true}
                    icon="star"
                    iconColor="bg-yellow-100 text-yellow-600"
                />
                <MetricCard
                    title="Reviews per Sale"
                    value="18.5%"
                    trend="+2.4%"
                    trendUp={true}
                    icon="percent"
                    iconColor="bg-purple-100 text-purple-600"
                />
                <MetricCard
                    title="Redemption Rate"
                    value="42%"
                    trend="-5%"
                    trendUp={false}
                    icon="confirmation_number"
                    iconColor="bg-red-100 text-red-600"
                />
            </div>

            {/* Chart Section (Simulated) */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="font-bold text-gray-900">Review Volume Over Time</h3>
                        <p className="text-xs text-gray-500">Daily review acquisition for the selected period</p>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900">145</span>
                        <span className="text-xs text-gray-500">New Reviews</span>
                        <span className="text-green-500 text-xs font-bold bg-green-50 px-1.5 py-0.5 rounded">+8%</span>
                    </div>
                </div>

                {/* Simple SVG Chart */}
                <div className="h-64 w-full relative">
                    <div className="absolute inset-0 flex flex-col justify-between">
                        {[1, 2, 3, 4].map(i => <div key={i} className="w-full h-px bg-gray-50 border-t border-dashed border-gray-100"></div>)}
                    </div>

                    <svg className="absolute inset-0 w-full h-full" overflow="visible" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor="#13b6ec" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#13b6ec" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path
                            d="M0,200 C150,200 250,100 400,150 S600,200 800,50 S1000,100 1200,80"
                            fill="none"
                            stroke="#13b6ec"
                            strokeWidth="3"
                            vectorEffect="non-scaling-stroke"
                        />
                        <path
                            d="M0,200 C150,200 250,100 400,150 S600,200 800,50 S1000,100 1200,80 V256 H0 Z"
                            fill="url(#gradient)"
                            vectorEffect="non-scaling-stroke"
                            opacity="0.5"
                        />
                        <circle cx="80%" cy="17%" r="4" fill="white" stroke="#13b6ec" strokeWidth="2" />
                    </svg>

                    <div className="absolute bottom-0 w-full flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-4">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>
            </div>

            {/* Bottom sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SectionCard title="Top Rated Products" action="View All">
                    <ProductItem
                        name="Wireless Noise Cancelling Headphones"
                        meta="Electronics • 420 Sold"
                        rating="4.9"
                        imageColor="bg-gray-800"
                    />
                </SectionCard>
                <SectionCard title="Products Needing Attention" action="View All">
                    <ProductItem
                        name="Generic USB-C Hub Adapter"
                        meta="Accessories • 54 Sold"
                        rating="2.4"
                        isBad
                        imageColor="bg-gray-300"
                    />
                </SectionCard>
            </div>
        </div>
    );
}
