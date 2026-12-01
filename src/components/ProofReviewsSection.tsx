import { useEffect, useState } from 'react';
import { Expand, Star, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  CUSTOMER_REVIEWS,
  GOOGLE_REVIEW_SUMMARY,
  type CustomerReview,
} from '../data/signageData';
import { ResilientImage } from './ResilientImage';

export function ProofReviewsSection() {
  const [selectedReview, setSelectedReview] = useState<CustomerReview | null>(null);

  useEffect(() => {
    if (!selectedReview) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedReview(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedReview]);

  const photoReviews = CUSTOMER_REVIEWS.filter((review) => Boolean(review.image));
  const textHighlightReview = CUSTOMER_REVIEWS.find((review) => !review.image);

  return (
    <section id="reviews" className="py-14 sm:py-20 bg-[#F3F1EB] border-b border-[#E5E3DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-medium text-[#6B6B64] mb-2">Customer Installations</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141413] text-balance mb-4">
              5.0 rating from 99 Bengaluru customers
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A44] leading-relaxed mb-6">
              {GOOGLE_REVIEW_SUMMARY}
            </p>

            <div className="bg-white border border-[#E5E3DC] rounded-xl p-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display text-4xl font-bold text-[#141413] tabular-nums">
                  {BUSINESS_INFO.googleRating}
                </span>
                <div className="flex items-center gap-0.5 text-[#D97706]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-sm text-[#5C5C55] tabular-nums">
                  ({BUSINESS_INFO.reviewCount} Google reviews)
                </span>
              </div>

              {textHighlightReview && (
                <div className="pt-4 mt-4 border-t border-[#F0EEE8]">
                  <div className="text-xs text-[#6B6B64] mb-2">
                    {textHighlightReview.reviewer} · {textHighlightReview.projectType} ·{' '}
                    {textHighlightReview.timeframe}
                  </div>
                  <blockquote className="text-sm text-[#141413] leading-relaxed">
                    “{textHighlightReview.quote}”
                  </blockquote>
                  {textHighlightReview.ownerReply && (
                    <p className="mt-3 text-xs text-[#5C5C55] leading-relaxed">
                      Workshop reply: {textHighlightReview.ownerReply}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {photoReviews.map((review, index) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.28, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-white border border-[#E5E3DC] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#C7C3B7] transition-colors ${
                  index === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                {review.image && (
                  <button
                    type="button"
                    onClick={() => setSelectedReview(review)}
                    className={`group relative w-full text-left overflow-hidden bg-[#141413] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B17] ${
                      index === 0 ? 'h-64 sm:h-76' : 'h-56'
                    }`}
                    aria-label={`Inspect ${review.projectType} photo from ${review.reviewer}`}
                  >
                    <ResilientImage
                      src={review.image}
                      alt={review.imageAlt ?? review.projectType}
                      className={`w-full h-full object-cover ${
                        review.imagePosition ?? 'object-center'
                      } group-hover:scale-[1.03] transition-transform duration-200`}
                      fallbackLabel={review.projectType}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 text-xs font-semibold text-white">
                      {review.projectType}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-black/75 text-white text-xs font-medium">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>
                )}

                <div className="p-5">
                  <div className="text-xs text-[#6B6B64] mb-1.5">
                    {review.reviewer} · {review.timeframe}
                  </div>
                  <p className="text-sm text-[#141413] leading-relaxed">“{review.quote}”</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {selectedReview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden border border-[#E5E3DC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E3DC]">
              <div>
                <h3 id="lightbox-title" className="font-display text-lg font-semibold text-[#141413]">
                  {selectedReview.projectType}
                </h3>
                <p className="text-xs text-[#6B6B64]">
                  {selectedReview.reviewer} · {selectedReview.timeframe}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                aria-label="Close photo preview"
                className="p-2 rounded-lg text-[#52524D] hover:text-[#141413] hover:bg-[#F3F1EB] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B47B17]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            {selectedReview.image && (
              <div className="bg-[#121316] max-h-[65vh] overflow-hidden flex items-center justify-center">
                <ResilientImage
                  src={selectedReview.image}
                  alt={selectedReview.imageAlt ?? selectedReview.projectType}
                  className="max-h-[65vh] w-auto object-contain"
                  fallbackLabel={selectedReview.projectType}
                />
              </div>
            )}
            <div className="px-5 py-4">
              <p className="text-sm text-[#141413] leading-relaxed">“{selectedReview.quote}”</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
