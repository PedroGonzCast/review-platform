'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 z-20">
                <div className="p-6 flex items-center gap-2">
                    <div className="bg-blue-500 rounded-lg p-1">
                        <span className="material-symbols-outlined text-white">reviews</span>
                    </div>
                    <div>
                        <h1 className="font-bold text-gray-900 text-lg leading-tight">Reviewify</h1>
                        <p className="text-[10px] text-gray-400 font-medium">Business Admin</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-1 mt-4">
                    {[
                        { name: 'Dashboard', icon: 'dashboard', href: '/admin/dashboard' },
                        { name: 'Reviews', icon: 'star', href: '/admin/reviews' },
                        { name: 'Campaigns', icon: 'campaign', href: '/admin/campaigns' },
                        { name: 'Products', icon: 'inventory', href: '/admin/products' },
                        { name: 'Settings', icon: 'settings', href: '/admin/settings' },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${(item.href === '/admin/dashboard' && pathname === '/admin/dashboard') ||
                                (item.href !== '/admin/dashboard' && pathname.startsWith(item.href))
                                ? 'bg-blue-50 text-[#13b6ec]'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <span className={`material-symbols-outlined ${(item.href === '/admin/dashboard' && pathname === '/admin/dashboard') || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href)) ? 'fill' : ''}`}
                                style={(item.href === '/admin/dashboard' && pathname === '/admin/dashboard') || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href)) ? { fontVariationSettings: "'FILL' 1" } : {}}>
                                {item.icon}
                            </span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                        <div className="w-10 h-10 bg-orange-100 rounded-full overflow-hidden relative">
                            {/* Avatar Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center text-orange-500 font-bold">JD</div>
                        </div>
                        <div className="flex-1">
                            <div className="text-sm font-bold text-gray-900">Jane Doe</div>
                            <div className="text-xs text-gray-400">Store Manager</div>
                        </div>
                        <span className="material-symbols-outlined text-gray-300">expand_more</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
}
