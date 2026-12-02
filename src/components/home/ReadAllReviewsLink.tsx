import React from "react";
import { ExternalLink } from "lucide-react";
import { GOOGLE_REVIEWS_URL } from "@/config/social";

/**
 * External "Read all reviews" CTA link pointing to Google Reviews.
 */
export const ReadAllReviewsLink: React.FC = () => {
  return (
    <div className="mt-10 sm:mt-12 text-center">
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 border border-rose-300 text-rose-600 bg-white/80 hover:bg-tulip-50/70 hover:border-rose-500 font-sans text-sm font-medium tracking-subtle px-6 py-2.5 rounded shadow-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 group"
      >
        <span>Read all reviews</span>
        <ExternalLink
          aria-hidden="true"
          className="w-3.5 h-3.5 text-rose-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </div>
  );
};
