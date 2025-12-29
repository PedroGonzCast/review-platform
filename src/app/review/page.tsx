'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { submitReview } from '../actions';

const AI_SUGGESTIONS = [
    "This product completely transformed how we handle our analytics. The dashboard is intuitive and the insights are actionable immediately.",
    "Great experience overall! The customer support team was super responsive when I had issues with integration. Highly recommended.",
    "I've tried many tools in this space, but this one stands out for its ease of use and powerful features. A game changer for our team."
];

function ReviewContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialRating = parseInt(searchParams.get('rating') || '0');

    const [rating, setRating] = useState(initialRating);
    const [comment, setComment] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (initialRating === 0) {
            // Redirect back if no rating provided (optional safeguard)
            // router.replace('/rate'); 
        } else {
            setRating(initialRating);
        }
    }, [initialRating]);

    const handleAiGenerate = () => {
        setIsGenerating(true);
        // Simulate API delay
        setTimeout(() => {
            const randomSuggestion = AI_SUGGESTIONS[Math.floor(Math.random() * AI_SUGGESTIONS.length)];
            setComment(randomSuggestion);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-2xl w-full space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#13b6ec] text-2xl">verified</span>
                        <span className="font-bold text-xl text-gray-900">ReviewTrust</span>
                    </div>
                    <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center text-orange-700 font-bold">
                        JD
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-gray-900">Write your review</h1>
                <p className="text-gray-500">Share your honest feedback with the community.</p>

                {/* Product Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    {/* Placeholder for product image from mockup */}
                    <div className="w-16 h-16 bg-gray-900 rounded-lg flex items-center justify-center text-gray-500">
                        <span className="material-symbols-outlined">analytics</span>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">SaaS Analytics Pro</h3>
                        <p className="text-sm text-gray-500">Business Intelligence Category</p>
                        <div className="flex items-center gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    className="focus:outline-none"
                                >
                                    <span
                                        className={`material-symbols-outlined text-xl ${star <= rating ? 'text-[#13b6ec] fill-current' : 'text-gray-200'}`}
                                        style={{ fontVariationSettings: "'FILL' 1" }}
                                    >
                                        star
                                    </span>
                                </button>
                            ))}
                            <span className="text-sm text-gray-900 font-medium ml-2">({rating}/5)</span>
                        </div>
                    </div>
                </div>

                {/* AI Suggestion */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <span className="material-symbols-outlined text-[#13b6ec] text-sm">auto_awesome</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-sm">Stuck? Get a head start.</h4>
                            <p className="text-xs text-gray-500">Let AI draft a review based on your {rating}-star rating.</p>
                        </div>
                    </div>
                    <button
                        onClick={handleAiGenerate}
                        disabled={isGenerating}
                        className="bg-[#13b6ec] hover:bg-[#10a5d6] text-white text-sm font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        {isGenerating ? 'Drafting...' : 'Generate Draft'}
                        {!isGenerating && <span className="material-symbols-outlined text-sm">auto_awesome</span>}
                    </button>
                </div>

                {/* Form */}
                <form action={submitReview} className="space-y-6">
                    <input type="hidden" name="rating" value={rating} />

                    <div className="space-y-2">
                        <h3 className="font-bold text-gray-900">Your Review</h3>
                        <textarea
                            name="comment"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Tell us about your experience. What did you like most? What could be improved?"
                            className="w-full h-40 border border-gray-200 rounded-xl p-4 text-gray-900 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-[#13b6ec] focus:border-transparent outline-none resize-none transition-shadow"
                            required
                        ></textarea>
                        <div className="text-right text-xs text-gray-400">{comment.length} / 2000</div>
                    </div>

                    {/* Email Field (Added for functionality) */}
                    <div className="space-y-2">
                        <h3 className="font-bold text-gray-900 text-sm">Your Email</h3>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@example.com"
                            className="w-full border border-gray-200 rounded-lg p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-[#13b6ec] outline-none"
                            required
                        />
                    </div>

                    {/* Disclosure */}
                    <div className="bg-[#f0f9ff] border border-[#e0f2fe] rounded-lg p-4 flex gap-3">
                        <span className="material-symbols-outlined text-[#13b6ec] mt-0.5">verified_user</span>
                        <div>
                            <h4 className="font-bold text-gray-900 text-sm">Transparency Disclosure</h4>
                            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                                This review was incentivized but must reflect your honest opinion. By submitting, you confirm that this feedback is genuine and based on your actual experience.
                            </p>
                        </div>
                        <div className="ml-auto">
                            {/* Checkbox mocked as checked or controlled */}
                            <input type="checkbox" required className="w-5 h-5 text-[#13b6ec] rounded focus:ring-[#13b6ec] border-gray-300" />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="px-6 py-3 font-semibold text-gray-500 hover:text-gray-700 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-8 py-3 bg-[#111827] hover:bg-black text-white font-semibold rounded-lg shadow-lg flex items-center gap-2 transition-transform active:scale-95"
                        >
                            Submit Review
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}

export default function ReviewPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-gray-200 border-t-[#13b6ec] rounded-full animate-spin"></div></div>}>
            <ReviewContent />
        </Suspense>
    );
}
