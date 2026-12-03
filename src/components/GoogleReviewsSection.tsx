import React, { useState } from 'react';
import { GOOGLE_REVIEWS, GoogleReview } from '../data/roofingData';
import { 
  Star, CheckCircle2, ThumbsUp, ExternalLink, MessageSquare, 
  Sparkles, Filter, ChevronRight
} from 'lucide-react';

interface GoogleReviewsSectionProps {
  onOpenBooking: () => void;
}

export default function GoogleReviewsSection({ onOpenBooking }: GoogleReviewsSectionProps) {
  const [selectedServiceFilter, setSelectedServiceFilter] = useState('All');
  const [reviewsList, setReviewsList] = useState<GoogleReview[]>(GOOGLE_REVIEWS);

  const filterOptions = ['All', 'Storm Damage & Insurance Claim', 'Full Roof Replacement', 'Class 4 Impact Resistant Shingles'];

  const filteredReviews = selectedServiceFilter === 'All'
    ? reviewsList
    : reviewsList.filter(r => r.serviceType.includes(selectedServiceFilter) || selectedServiceFilter.includes(r.serviceType));

  const handleLike = (id: string) => {
    setReviewsList(prev => prev.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r));
  };

  return (
    <section id="reviews" className="py-24 bg-zinc-950/80 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Header & Google Rating Summary */}
        <div className="grid lg:grid-cols-12 gap-8 items-end justify-between">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>Verified Customer Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Google 5-Star Reviews. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500">
                Collin County Verified.
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Read real, unedited reviews from homeowners across McKinney, Frisco, Prosper, and Plano who trusted Nimbus Roofing with their biggest asset.
            </p>
          </div>

          {/* Google Summary Badge Card */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-zinc-900/90 border border-zinc-800 backdrop-blur-xl flex items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-4xl font-black text-white font-mono">5.0</span>
                <div className="space-y-0.5">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-[11px] text-zinc-400 font-mono">500+ Verified Reviews</div>
                </div>
              </div>
              <div className="text-xs text-zinc-300 font-semibold">Google Business Profile</div>
            </div>

            <a
              href="https://www.google.com/maps/search/nimbus+roofing+mckinney+tx"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 text-blue-300 hover:text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shrink-0"
            >
              <span>View on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-900 pb-4">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider mr-2 flex items-center space-x-1">
            <Filter className="w-3 h-3" />
            <span>Filter:</span>
          </span>
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedServiceFilter(opt)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedServiceFilter === opt
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-5 shadow-lg group"
            >
              <div className="space-y-4">
                {/* Author Info & Star Rating */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-amber-500 flex items-center justify-center font-bold text-white text-sm shadow-md">
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white group-hover:text-amber-400 transition-colors flex items-center space-x-1.5">
                        <span>{rev.author}</span>
                        {rev.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" title="Verified Customer" />
                        )}
                      </div>
                      <div className="text-[11px] text-zinc-400 font-mono">
                        {rev.neighborhood}, {rev.city}
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] text-zinc-500 font-mono">{rev.date}</span>
                </div>

                {/* Stars & Service Tag */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    {rev.serviceType}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed italic">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <button
                  onClick={() => handleLike(rev.id)}
                  className="flex items-center space-x-1.5 text-zinc-400 hover:text-amber-400 transition-colors font-mono"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful ({rev.likes})</span>
                </button>

                <div className="flex items-center space-x-1 text-[11px] text-zinc-500 font-mono">
                  <span>Google Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Review Footer Call to Action */}
        <div className="text-center pt-4 space-y-4">
          <p className="text-xs text-zinc-400 font-mono">
            Every customer gets the same 5-star standard. 100% free inspection with direct founder oversight.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95"
            >
              Book Your 5-Star Inspection
            </button>
            <a
              href="https://www.google.com/maps/search/nimbus+roofing+mckinney+tx"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-amber-400/40 text-zinc-200 hover:text-white rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all"
            >
              <span>Read All 500+ Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
