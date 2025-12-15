"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Check } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sarah M.",
    verified: true,
    rating: 5,
    review: "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.\"",
  },
  {
    id: 2,
    name: "Alex K.",
    verified: true,
    rating: 5,
    review: "\"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.\"",
  },
  {
    id: 3,
    name: "James L.",
    verified: true,
    rating: 5,
    review: "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.\"",
  },
  {
    id: 4,
    name: "Mooen",
    verified: true,
    rating: 5,
    review: "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.\"",
  },
];

export default function ReviewsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3; // Show 3 reviews at a time on desktop

  const handlePrevious = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, reviews.length - itemsPerView);
      return prev > 0 ? prev - 1 : maxIndex;
    });
  };

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, reviews.length - itemsPerView);
      return prev < maxIndex ? prev + 1 : 0;
    });
  };

  const visibleReviews = reviews.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="py-12 lg:py-[80px]">
      <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
        <div className="flex items-center justify-between mb-8 lg:mb-10">
          <h2 className="font-display text-[32px] lg:text-[48px] font-bold text-black">
            OUR HAPPY CUSTOMERS
          </h2>
          <div className="flex gap-4">
            <button
              onClick={handlePrevious}
              className="w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-6 h-6 text-black" />
            </button>
            <button
              onClick={handleNext}
              className="w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-6 h-6 text-black" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleReviews.map((review) => (
            <div
              key={review.id}
              className="border border-black/10 rounded-[20px] px-8 py-7 min-h-[240px]"
            >
              <div className="flex mb-[15px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-[22.58px] w-[22.58px] ${
                      i < review.rating
                        ? "fill-[#FFC633] text-[#FFC633]"
                        : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1 mb-3">
                <span className="font-bold text-xl text-black leading-[22px]">{review.name}</span>
                {review.verified && (
                  <div className="w-6 h-6 rounded-full bg-[#01AB31] flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                  </div>
                )}
              </div>
              <p className="text-base text-black/60 leading-[22px]">
                {review.review}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

