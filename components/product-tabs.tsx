"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = ["Reviews", "FAQs"];

const REVIEWS = [
  {
    id: 1,
    name: "Alex M.",
    rating: 5,
    date: "2024-01-15",
    comment:
      "Great quality! The material is soft and comfortable. Highly recommend!",
  },
  {
    id: 2,
    name: "Sarah K.",
    rating: 4,
    date: "2024-01-10",
    comment: "Love the design and fit. Shipping was fast too!",
  },
  {
    id: 3,
    name: "Mike T.",
    rating: 5,
    date: "2024-01-05",
    comment: "Perfect product, exactly as described. Will order again!",
  },
];

const FAQS = [
  {
    question: "What is the return policy?",
    answer:
      "We offer a 30-day return policy on all items. Items must be in original condition with tags attached.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 5-7 business days. Express shipping is available for 2-3 business days.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to most countries worldwide. International shipping times vary by location.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, PayPal, and other secure payment methods.",
  },
];

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300",
          )}
        />
      ))}
    </div>
  );
}

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("Reviews");

  return (
    <div className="mt-12">
      <div className="border-b">
        <div className="flex gap-8">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-4 px-1 text-base font-medium border-b-2 transition-colors",
                activeTab === tab
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {activeTab === "Reviews" && (
          <div className="space-y-6">
            {REVIEWS.map((review) => (
              <div key={review.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-semibold">
                      {review.name[0]}
                    </div>
                    <div>
                      <p className="font-medium">{review.name}</p>
                      <RatingStars rating={review.rating} />
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {review.date}
                  </span>
                </div>
                <p className="text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "FAQs" && (
          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div key={index} className="space-y-2">
                <h4 className="font-semibold text-base">{faq.question}</h4>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


