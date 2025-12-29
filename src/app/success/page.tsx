'use client';

import { useState } from 'react';
import Link from 'next/link';
// Optional confetti removed to keep deps minimal. Using CSS background instead.

export default function SuccessPage() {
    const [copied, setCopied] = useState(false);
    const code = "SAVE20-XY9Z";

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#f0f9ff] relative overflow-hidden flex flex-col items-center justify-center p-4">
            {/* Background Dots Pattern (Simulated with CSS gradient or radial circles) */}
            <div className="absolute inset-0 z-0 opacity-30"
                style={{ backgroundImage: 'radial-gradient(#13b6ec 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
            </div>

            <div className="relative z-10 flex flex-col items-center max-w-lg w-full text-center animate-fade-in-up">

                {/* Success Icon */}
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 shadow-sm">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined text-white text-4xl font-bold">check</span>
                    </div>
                </div>

                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Review Submitted!</h1>
                <p className="text-gray-500 mb-10 max-w-xs mx-auto">
                    Thanks for your feedback. As promised, here is a reward for your next visit.
                </p>

                {/* Coupon Card */}
                <div className="bg-white rounded-3xl shadow-xl w-full overflow-hidden transform hover:scale-105 transition-transform duration-300 mb-8">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#108dc7] to-[#13b6ec] p-10 text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-black opacity-10"></div>
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold tracking-wider mb-4 border border-white/30">
                                EXCLUSIVE OFFER
                            </div>
                            {/* Decorative circles */}
                            {/* <div className="absolute -top-10 -left-10 w-32 h-32 bg-white opacity-10 rounded-full"></div> */}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 flex flex-col items-center">
                        <div className="text-[#13b6ec] text-xs font-bold tracking-widest uppercase mb-2">Discount Coupon</div>
                        <div className="text-5xl font-black text-gray-900 mb-2">20% OFF</div>
                        <p className="text-gray-400 text-xs mb-6">Entire order • Valid until Oct 24, 2023</p>

                        {/* Code Box */}
                        <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-4 w-full flex items-center justify-between gap-4 group hover:border-[#13b6ec] transition-colors">
                            <span className="text-xl font-mono font-bold text-gray-800 tracking-wider pl-2">{code}</span>
                            <button
                                onClick={handleCopy}
                                className="w-10 h-10 bg-[#13b6ec] hover:bg-[#10a5d6] text-white rounded-lg flex items-center justify-center shadow-md transition-all active:scale-95"
                                title="Copy Code"
                            >
                                <span className="material-symbols-outlined text-xl">
                                    {copied ? 'check' : 'content_copy'}
                                </span>
                            </button>
                        </div>

                        <div className="mt-6 text-[10px] text-gray-400 max-w-xs leading-tight">
                            Minimum purchase $50. Cannot be combined with other offers.
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 w-full">
                    <button className="flex-1 bg-[#25d366] hover:bg-[#20bd5a] text-white py-3 rounded-xl font-bold shadow-lg shadow-green-200 flex items-center justify-center gap-2 transition-transform hover:-translate-y-1">
                        <span className="material-symbols-outlined">chat</span>
                        Send to WhatsApp
                    </button>
                    <button className="flex-1 bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-100 py-3 rounded-xl font-bold shadow-sm flex items-center justify-center gap-2 transition-transform hover:-translate-y-1">
                        <span className="material-symbols-outlined">mail</span>
                        Email to Me
                    </button>
                </div>

                <Link href="/" className="mt-12 flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors text-sm">
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Back to Home
                </Link>

            </div>
        </div>
    );
}
