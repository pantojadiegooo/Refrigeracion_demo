import { useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { GOOGLE_REVIEWS, NOVA_AURA_COMPANY } from '../data/novaAuraData';

function GoogleGEmblem() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E4F4FF] border border-[#C5E6FC] shrink-0"
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M21.35 12.23c0-.72-.06-1.41-.18-2.08H12v3.94h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.25Z"
          fill="#0EA5E9"
        />
        <path
          d="M12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.99.93-3.31.93-2.55 0-4.71-1.72-5.48-4.03H3.28v2.53A9.74 9.74 0 0 0 12 21.75Z"
          fill="#0284C7"
        />
        <path
          d="M6.52 13.84A5.86 5.86 0 0 1 6.21 12c0-.64.11-1.26.31-1.84V7.63H3.28A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.06 1.03 4.37l3.24-2.53Z"
          fill="#38BDF8"
        />
        <path
          d="M12 6.13c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.83 3.24 14.63 2.25 12 2.25a9.74 9.74 0 0 0-8.72 5.38l3.24 2.53c.77-2.31 2.93-4.03 5.48-4.03Z"
          fill="#0369A1"
        />
      </svg>
    </span>
  );
}

function FiveSkyStars({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-0.5" role="img" aria-label={label}>
      {[0, 1, 2, 3, 4].map((index) => (
        <Star
          key={index}
          className="w-4 h-4 fill-[#0EA5E9] text-[#0EA5E9]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? GOOGLE_REVIEWS : GOOGLE_REVIEWS.slice(0, 3);

  return (
    <section
      id="resenas"
      className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-[#F3FAFF] border-t border-[#D8EEFE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Google Summary Banner — Aligned Logo + Title Without Orphan Middot */}
        <div className="rounded-3xl bg-white border border-[#C5E6FC] p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <GoogleGEmblem />
              <div className="min-w-0">
                <h2 className="text-xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0C4A6E] leading-tight">
                  Reseñas de Google
                </h2>
                <p className="text-xs sm:text-sm font-medium text-[#0284C7] mt-0.5">
                  Selección exclusiva de 5 estrellas
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="tabular-nums text-2xl font-bold text-[#0C4A6E]">
                  {NOVA_AURA_COMPANY.googleRating.toFixed(1)}
                </span>
                <FiveSkyStars
                  label={`Calificación promedio de ${NOVA_AURA_COMPANY.googleRating} de 5 estrellas`}
                />
              </div>
              <span className="text-xs sm:text-sm text-[#0369A1]">
                de 5 estrellas en Google Maps
              </span>
            </div>
          </div>

          <a
            href={NOVA_AURA_COMPANY.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-aura-primary btn-aura-icon-mobile w-full sm:w-auto min-h-12 px-2 sm:pl-6 sm:pr-2 py-2 text-sm whitespace-nowrap shrink-0 self-stretch sm:self-start lg:self-center group"
          >
            <span>Ver las {NOVA_AURA_COMPANY.googleReviewCount} reseñas</span>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-white" />
            </span>
          </a>
        </div>

        {/* 5-Star Review Cards — 1 col on tablet for 3 reviews, 2 cols for 6 (zero orphan cards) */}
        <div
          data-testid="google-reviews-grid"
          className={`mt-8 grid grid-cols-1 ${
            showAll ? 'md:grid-cols-2' : 'md:grid-cols-1'
          } lg:grid-cols-3 gap-5 sm:gap-6 items-stretch`}
        >
          {displayedReviews.map((review) => (
            <article
              key={review.id}
              className="h-full flex flex-col justify-between rounded-2xl bg-white border border-[#C5E6FC] p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <FiveSkyStars label="Calificación de 5 de 5 estrellas" />
                  <span className="text-xs font-medium text-[#0369A1]">{review.dateLabel}</span>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#0C4A6E]">
                  “{review.text}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E4F4FF] flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#E4F4FF] text-[#0284C7] font-display text-sm font-bold flex items-center justify-center shrink-0"
                >
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0C4A6E] truncate">{review.author}</p>
                  <p className="text-xs text-[#0369A1] truncate">{review.serviceContext}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Toggle Remaining 5-Star Reviews */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-aura-outline w-full sm:w-auto min-h-12 px-6 py-2.5 text-sm whitespace-nowrap"
          >
            {showAll
              ? 'Mostrar menos reseñas'
              : `Ver más reseñas de 5 estrellas (${GOOGLE_REVIEWS.length})`}
          </button>
        </div>
      </div>
    </section>
  );
}
