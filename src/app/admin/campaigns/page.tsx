import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function CampaignsPage() {
    const { data: campaigns } = await supabase
        .from('campaigns')
        .select('*')
        .order('created_at', { ascending: false });

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
                    <p className="text-gray-500 mt-1">Manage your review generation strategy and track performance metrics.</p>
                </div>
                <Link
                    href="/admin/campaigns/new"
                    className="flex items-center gap-2 px-4 py-2 bg-[#13b6ec] hover:bg-[#10a5d6] text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Create Campaign
                </Link>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Active Campaigns</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-1">{campaigns?.filter(c => c.status === 'active').length || 0}</h3>
                        </div>
                        <div className="w-8 h-8 bg-blue-50 text-[#13b6ec] rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined">rocket_launch</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full w-fit">
                        <span className="material-symbols-outlined text-[14px]">trending_up</span>
                        <span>2 new</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Reviews Generated</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-1">
                                {campaigns?.reduce((acc, curr) => acc + (curr.performance_generated || 0), 0).toLocaleString() || 0}
                            </h3>
                        </div>
                        <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined">reviews</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full w-fit">
                        <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
                        <span>12%</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Avg. Conversion</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-1">85%</h3>
                        </div>
                        <div className="w-8 h-8 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined">percent</span>
                        </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">Code redemption rate</div>
                </div>
            </div>

            {/* Campaigns Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400">search</span>
                        <input
                            type="text"
                            placeholder="Search campaigns..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent text-sm text-gray-900 placeholder:text-gray-400"
                        />
                    </div>
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        <button className="px-4 py-1.5 text-sm font-medium text-gray-900 bg-white rounded shadow-sm">All</button>
                        <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900">Active</button>
                        <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900">Paused</button>
                        <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900">Completed</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold">
                                <th className="px-6 py-4">Campaign Name</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Goal</th>
                                <th className="px-6 py-4">Incentive</th>
                                <th className="px-6 py-4 w-1/4">Performance</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {campaigns?.map((campaign) => (
                                <tr key={campaign.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-gray-900">{campaign.name}</div>
                                        <div className="text-xs text-gray-500">ID: #{campaign.id.slice(0, 8)}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${campaign.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' :
                                            campaign.status === 'completed' ? 'bg-gray-100 text-gray-700 border-gray-200' :
                                                'bg-yellow-50 text-yellow-700 border-yellow-200'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${campaign.status === 'active' ? 'bg-green-500' :
                                                campaign.status === 'completed' ? 'bg-gray-500' :
                                                    'bg-yellow-500'
                                                }`}></span>
                                            {(campaign.status || 'active').charAt(0).toUpperCase() + (campaign.status || 'active').slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <span className="material-symbols-outlined text-[18px] text-gray-400">
                                                {campaign.goal?.includes('Review') ? 'shopping_bag' : 'thumb_up'}
                                            </span>
                                            {campaign.goal || '-'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{campaign.incentive || '-'}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-gray-600">{campaign.performance_generated} / {campaign.performance_total} codes</span>
                                            <span className="font-medium text-gray-900">
                                                {Math.round((campaign.performance_generated / campaign.performance_total) * 100)}%
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-1.5">
                                            <div
                                                className="bg-[#13b6ec] h-1.5 rounded-full"
                                                style={{ width: `${Math.min((campaign.performance_generated / campaign.performance_total) * 100, 100)}%` }}
                                            ></div>
                                        </div>
                                        <div className="text-[10px] text-gray-400 mt-1">{campaign.performance_generated} reviews generated</div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link href={`/admin/campaigns/${campaign.id}`} className="text-gray-400 hover:text-gray-600 transition-colors">
                                            <span className="material-symbols-outlined">more_vert</span>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {(!campaigns || campaigns.length === 0) && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                        No campaigns found. Create your first one!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
