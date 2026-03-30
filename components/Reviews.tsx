// components/Reviews.tsx
"use client";

import { useEffect, useState } from "react";

// 1. Define an Interface so TypeScript understands the Review structure
interface Review {
  author_name: string;
  text: string;
  profile_photo_url?: string;
  rating: number;
}

interface ApiResponse {
  reviews: Review[];
  rating: number;
  totalReviews: number;
}

export default function Reviews() {
  // 2. Give your state a proper type
  const [data, setData] = useState<ApiResponse>({ reviews: [], rating: 0, totalReviews: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((fetchedData) => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load reviews:", err);
        setLoading(false);
      });
  }, []);

  const renderStars = (rating: number) => {
    const r = Math.round(rating || 0);
    return "★".repeat(r) + "☆".repeat(5 - r);
  };

  return (
    <div className="w-full min-h-screen bg-black text-white p-6 md:p-10 lg:p-[40px]">
      <div className="mb-4 md:mb-[30px] text-[#D97036] tracking-widest font-semibold">
        WHAT LOCAL SAY
      </div>
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div className="text-4xl md:text-3xl font-bold leading-tight">
          Reviews
        </div>
        
        {!loading && data.rating > 0 && (
          <div className="flex items-center gap-3 px-6 py-3 rounded-full w-fit">
            <span className="text-2xl font-bold">{data.rating.toFixed(1)}</span>
            {/* Added star rendering to the header for extra flair */}
            <span className="text-[#D97036] ml-2">{renderStars(data.rating)}</span>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-gray-400">Loading reviews...</p>
        ) : data.reviews.length === 0 ? (
          <p className="text-gray-400">No reviews found.</p>
        ) : (
          data.reviews.map((review, index) => (
            <div key={index} className="bg-zinc-900 p-6 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                {review.profile_photo_url ? (
                  <img 
                    src={review.profile_photo_url} 
                    alt={review.author_name} 
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0 mr-[10px]"
                    referrerPolicy="no-referrer" 
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex-shrink-0 mr-[10px]"></div>
                )}
                <span className="font-bold text-lg leading-none">{review.author_name}</span>
              </div>
                <p className="text-gray-300 italic leading-relaxed mb-4">
                  "{review.text}"
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}