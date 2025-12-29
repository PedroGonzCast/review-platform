'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RatePage() {
    const [rating, setRating] = useState<number>(0);
    const [hovered, setHovered] = useState<number>(0);
    const router = useRouter();

    const handleStartReview = () => {
        if (rating > 0) {
            router.push(`/review?rating=${rating}`);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 max-w-xl w-full text-center animate-fade-in-up">
                {/* Logo / Brand Area */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-20 h-20 bg-[#162a35] rounded-full flex items-center justify-center mb-4 relative">
                        {/* Creating the logo shape roughly or using text */}
                        <div className="text-white text-xs font-bold tracking-widest text-center leading-tight">ACME <br /> CORP</div>
                        <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full">
                            <span className="material-symbols-outlined text-[#13b6ec] text-xl">verified</span>
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Acme Corp</h2>
                    <p className="text-xs text-gray-500 font-semibold tracking-wide mt-1">ENTERPRISE SOFTWARE SOLUTIONS</p>
                    <div className="mt-2 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">verified</span> Verified Purchase Request
                    </div>
                </div>

                <div className="w-16 h-0.5 bg-gray-100 mx-auto mb-8"></div>

                <h1 className="text-2xl font-bold text-gray-900 mb-8">How would you rate your experience?</h1>

                {/* Stars */}
                <div className="flex justify-center gap-2 mb-8" onMouseLeave={() => setHovered(0)}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            className="focus:outline-none transition-transform hover:scale-110 duration-200"
                            onMouseEnter={() => setHovered(star)}
                            onClick={() => setRating(star)}
                            type="button"
                        >
                            <span
                                className={`material-symbols-outlined text-5xl md:text-6xl ${star <= (hovered || rating) ? 'text-[#ffb400] fill-current' : 'text-gray-200'
                                    }`}
                                style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                                star
                            </span>
                        </button>
                    ))}
                </div>

                <p className="text-gray-500 text-sm mb-8 leading-relaxed max-w-sm mx-auto">
                    We value honest feedback. Please share your thoughts to help us and other customers make better decisions.
                </p>

                <button
                    onClick={handleStartReview}
                    disabled={rating === 0}
                    className={`w-full py-4 px-6 rounded-full font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 ${rating > 0
                            ? 'bg-[#13b6ec] hover:bg-[#10a5d6] shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                            : 'bg-gray-300 cursor-not-allowed'
                        }`}
                >
                    Start Review
                    <span className="material-symbols-outlined">arrow_forward</span>
                </button>

                <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <Link href="#" className="hover:text-gray-600">Terms of Service</Link>
                    <span>•</span>
                    <Link href="#" className="hover:text-gray-600">Privacy Policy</Link>
                </div>
            </div>

            <div className="mt-8 text-gray-400 text-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-base">verified_user</span> Powered by ReviewSaaS
            </div>
        </div>
    );
}
