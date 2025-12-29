import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
            <div className="text-center space-y-6 max-w-lg">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center animate-fade-in-up">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-[#13b6ec] text-3xl">reviews</span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Reviewify</h1>
                    <p className="text-gray-500 mb-8">
                        Share your experience with us and unlock exclusive rewards. Your feedback matters!
                    </p>

                    <Link
                        to="/rate"
                        className="w-full bg-[#13b6ec] hover:bg-[#10a5d6] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                        Leave a Review
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
